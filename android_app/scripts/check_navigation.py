#!/usr/bin/env python3
"""Static consistency checks for packaged Twimzi HTML navigation and assets."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "app" / "src" / "main" / "assets"
JAVA = ROOT / "app" / "src" / "main" / "java" / "com" / "twimzi" / "app" / "MainActivity.java"

source = JAVA.read_text(encoding="utf-8")
route_pairs = re.findall(r'LINK_ROUTES\.put\("([^"]+)",\s*"([^"]+)"\)', source)
screen_pairs = re.findall(r'SCREEN_ASSETS\.put\("([^"]+)",\s*"([^"]+)"\)', source)
routes = dict(route_pairs)
screens = dict(screen_pairs)
errors = []

for screen, filename in screens.items():
    if not (ASSETS / filename).is_file():
        errors.append(f"Screen '{screen}' points to missing asset '{filename}'")

pages = sorted(ASSETS.glob("*.html"))
if not pages:
    errors.append("No HTML screen assets found")

for page in pages:
    html = page.read_text(encoding="utf-8", errors="replace")
    for target in re.findall(r'''(?:href|src)\s*=\s*["']([^"']+\.html(?:[?#][^"']*)?)["']''', html, re.I):
        if target.startswith(("http://", "https://", "mailto:", "tel:")):
            continue
        basename = target.split("?", 1)[0].split("#", 1)[0].rsplit("/", 1)[-1]
        key = re.sub(r"[^A-Za-z0-9]", "", basename[:-5]).lower()
        if key not in routes:
            errors.append(f"{page.name}: no route for internal HTML link '{target}' (key '{key}')")
        elif routes[key] not in screens:
            errors.append(f"{page.name}: route '{key}' targets unknown screen '{routes[key]}'")

    for image in re.findall(r'''(?:src|href)\s*=\s*["']images/image_(\d+)\.png["']''', html, re.I):
        number = int(image)
        if number < 1 or number > 15:
            errors.append(f"{page.name}: image_{number}.png is outside the supported local fallback range 1-15")

if errors:
    print("Twimzi navigation/asset audit FAILED:")
    for error in errors:
        print(" - " + error)
    sys.exit(1)

print(f"Twimzi navigation/asset audit passed: {len(pages)} HTML screens, {len(routes)} routes, {len(screens)} screen mappings.")
