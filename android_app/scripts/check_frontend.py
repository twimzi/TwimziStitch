#!/usr/bin/env python3
"""Validate packaged Twimzi frontend routes, assets, IDs and inline JavaScript."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "app" / "src" / "main" / "assets"
JAVA = ROOT / "app" / "src" / "main" / "java" / "com" / "twimzi" / "app" / "MainActivity.java"

class ScreenParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []
        self.scripts = []
        self.current_script = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "script":
            self.current_script = {"src": attrs.get("src"), "type": attrs.get("type", ""), "text": []}

    def handle_data(self, data):
        if self.current_script is not None:
            self.current_script["text"].append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.current_script is not None:
            self.scripts.append(self.current_script)
            self.current_script = None

def fail(message):
    print("FAIL:", message)
    return 1

if not ASSETS.is_dir() or not JAVA.is_file():
    sys.exit(fail("Expected Android assets or MainActivity.java are missing."))

source = JAVA.read_text(encoding="utf-8")
routes = dict(re.findall(r'LINK_ROUTES\.put\("([^"]+)",\s*"([^"]+)"\)', source))
screens = dict(re.findall(r'SCREEN_ASSETS\.put\("([^"]+)",\s*"([^"]+)"\)', source))
errors = []
warnings = []
pages = sorted(ASSETS.glob("*.html"))

if not pages:
    errors.append("No packaged HTML screens found.")

for screen, filename in screens.items():
    if not (ASSETS / filename).is_file():
        errors.append(f"Screen mapping '{screen}' points to missing file '{filename}'.")

checked_scripts = 0
for page in pages:
    content = page.read_text(encoding="utf-8", errors="replace")
    parser = ScreenParser()
    parser.feed(content)

    duplicates = [key for key, count in Counter(parser.ids).items() if count > 1]
    if duplicates:
        errors.append(f"{page.name}: duplicate HTML id(s): {', '.join(duplicates)}")

    for href in parser.links:
        if href.startswith(("http://", "https://", "mailto:", "tel:", "#", "javascript:")):
            continue
        if not re.search(r"\.html?(?:[?#].*)?$", href, re.I):
            continue
        basename = href.split("?", 1)[0].split("#", 1)[0].rsplit("/", 1)[-1]
        key = re.sub(r"[^A-Za-z0-9]", "", basename.rsplit(".", 1)[0]).lower()
        if key not in routes:
            errors.append(f"{page.name}: internal link has no route mapping: {href}")
        elif routes[key] not in screens:
            errors.append(f"{page.name}: route '{key}' points to unknown screen '{routes[key]}'")

    for image in re.findall(r'''(?:src|href)\s*=\s*["']images/image_(\d+)\.png["']''', content, re.I):
        number = int(image)
        if number < 1 or number > 15:
            errors.append(f"{page.name}: unsupported local image reference image_{number}.png.")

    if "chrome-extension://" in content:
        errors.append(f"{page.name}: browser-extension resource was accidentally packaged.")

    for script in parser.scripts:
        if script["src"]:
            if script["src"].startswith("chrome-extension://"):
                errors.append(f"{page.name}: browser-extension script was packaged: {script['src']}")
            elif script["src"].startswith(("http://", "https://")):
                warnings.append(f"{page.name}: external script dependency: {script['src']}")
            continue
        if script["type"] and "javascript" not in script["type"].lower() and "ecmascript" not in script["type"].lower():
            continue
        code = "".join(script["text"]).strip()
        if not code:
            continue
        checked_scripts += 1
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as handle:
            handle.write(code)
            temp_path = handle.name
        result = subprocess.run(["node", "--check", temp_path], capture_output=True, text=True)
        Path(temp_path).unlink(missing_ok=True)
        if result.returncode:
            errors.append(f"{page.name}: inline JavaScript syntax error: {(result.stderr or result.stdout).strip()}")

local_js = ASSETS / "twimzi-local.js"
if not local_js.is_file():
    errors.append("twimzi-local.js is missing.")
else:
    local_source = local_js.read_text(encoding="utf-8", errors="replace")
    result = subprocess.run(["node", "--check", str(local_js)], capture_output=True, text=True)
    if result.returncode:
        errors.append("twimzi-local.js syntax error: " + (result.stderr or result.stdout).strip())

    # The local-mode router builds filenames dynamically, so validate those
    # destinations separately from ordinary HTML href links.
    local_targets = set(re.findall(r"navigateTo\(['\"]([^'\"]+)['\"]\)", local_source))
    for target in sorted(local_targets):
        destination = ASSETS / ("twimzi_" + target + ".html")
        if not destination.is_file():
            errors.append(f"twimzi-local.js: navigation target '{target}' has no packaged screen.")

if errors:
    print("Twimzi frontend audit FAILED:")
    for item in errors:
        print(" -", item)
    sys.exit(1)

print(f"Twimzi frontend audit passed: {len(pages)} HTML screens, {len(routes)} routes, {len(screens)} screen mappings, {checked_scripts} inline JavaScript blocks syntax-checked.")
if warnings:
    print(f"External frontend dependencies: {len(warnings)} (expected internet access for CDN styling/fonts).")
    for item in warnings[:12]:
        print(" -", item)
