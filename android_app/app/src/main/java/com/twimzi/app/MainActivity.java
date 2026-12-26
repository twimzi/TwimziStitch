package com.twimzi.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.ValueCallback;
import android.widget.Toast;

import androidx.appcompat.app.ActionBarDrawerToggle;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;
import androidx.drawerlayout.widget.DrawerLayout;

import com.google.android.material.navigation.NavigationView;

import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class MainActivity extends AppCompatActivity {

    private WebView webView;
    private DrawerLayout drawerLayout;
    private NavigationView navigationView;
    private ActionBarDrawerToggle drawerToggle;
    private ValueCallback<Uri[]> filePathCallback;
    private static final int FILE_CHOOSER_REQUEST_CODE = 4107;

    private static final Map<String, String> SCREEN_ASSETS = new HashMap<>();
    private static final Map<String, String> LINK_ROUTES = new HashMap<>();

    static {
        SCREEN_ASSETS.put("home", "twimzi_home.html");
        SCREEN_ASSETS.put("businesses", "twimzi_businesses.html");
        SCREEN_ASSETS.put("business_profile", "twimzi_business_profile.html");
        SCREEN_ASSETS.put("create_post", "twimzi_create_post.html");
        SCREEN_ASSETS.put("create_product", "twimzi_create_product.html");
        SCREEN_ASSETS.put("create_service", "twimzi_create_service.html");
        SCREEN_ASSETS.put("create_story", "twimzi_create_story.html");
        SCREEN_ASSETS.put("help_support", "twimzi_help_support.html");
        SCREEN_ASSETS.put("my_offers", "twimzi_my_offers.html");
        SCREEN_ASSETS.put("my_posts", "twimzi_my_posts.html");
        SCREEN_ASSETS.put("my_products", "twimzi_my_products.html");
        SCREEN_ASSETS.put("my_profile", "twimzi_my_profile.html");
        SCREEN_ASSETS.put("my_services", "twimzi_my_services.html");
        SCREEN_ASSETS.put("account_security", "twimzi_account_security.html");
        SCREEN_ASSETS.put("business_dashboard", "twimzi_business_dashboard.html");
        SCREEN_ASSETS.put("community", "twimzi_community.html");
        SCREEN_ASSETS.put("settings", "twimzi_settings.html");
        SCREEN_ASSETS.put("my_stories", "twimzi_my_stories.html");
        SCREEN_ASSETS.put("notifications", "twimzi_notifications.html");
        SCREEN_ASSETS.put("offer_detail", "twimzi_offer_detail.html");
        SCREEN_ASSETS.put("offers_deals", "twimzi_offers_deals.html");
        SCREEN_ASSETS.put("post_detail", "twimzi_post_detail.html");
        SCREEN_ASSETS.put("products", "twimzi_products.html");
        SCREEN_ASSETS.put("publish_offer", "twimzi_publish_offer.html");
        SCREEN_ASSETS.put("saved_hub", "twimzi_saved_hub.html");
        SCREEN_ASSETS.put("services", "twimzi_services.html");

        LINK_ROUTES.put("twimzihome", "home");
        LINK_ROUTES.put("twimzibusinesses", "businesses");
        LINK_ROUTES.put("twimzisupplierprofile", "business_profile");
        LINK_ROUTES.put("twimzibusinessprofile", "business_profile");
        LINK_ROUTES.put("twimzisuppliers", "businesses");
        LINK_ROUTES.put("twimzibusinessdashboard", "business_dashboard");
        LINK_ROUTES.put("twimzimyprofile", "my_profile");
        LINK_ROUTES.put("twimzimyproducts", "my_products");
        LINK_ROUTES.put("twimzimyservices", "my_services");
        LINK_ROUTES.put("twimzimyoffers", "my_offers");
        LINK_ROUTES.put("twimzimyposts", "my_posts");
        LINK_ROUTES.put("twimzicreatepost", "create_post");
        LINK_ROUTES.put("twimzicreateproduct", "create_product");
        LINK_ROUTES.put("twimzicreateservice", "create_service");
        LINK_ROUTES.put("twimzicreatestory", "create_story");
        LINK_ROUTES.put("twimziaccountsecurity", "account_security");
        LINK_ROUTES.put("twimzihelpsupport", "help_support");
        LINK_ROUTES.put("twimzisettings", "settings");
        LINK_ROUTES.put("twimzicommunity", "community");
        LINK_ROUTES.put("twimziproducts", "products");
        LINK_ROUTES.put("twimziservices", "services");
        LINK_ROUTES.put("twimzioffers", "offers_deals");
        LINK_ROUTES.put("twimzioffersdeals", "offers_deals");
        LINK_ROUTES.put("twimzipublishoffer", "publish_offer");
        LINK_ROUTES.put("twimziofferdetail", "offer_detail");
        LINK_ROUTES.put("twimzipostdetail", "post_detail");
        LINK_ROUTES.put("twimzisavedhub", "saved_hub");
        LINK_ROUTES.put("twimzinotifications", "notifications");
        LINK_ROUTES.put("twimzimystories", "my_stories");
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        drawerLayout = findViewById(R.id.drawer_layout);
        navigationView = findViewById(R.id.nav_view);
        webView = findViewById(R.id.webview);

        Toolbar toolbar = findViewById(R.id.toolbar);
        setSupportActionBar(toolbar);

        drawerToggle = new ActionBarDrawerToggle(
                this,
                drawerLayout,
                toolbar,
                R.string.navigation_drawer_open,
                R.string.navigation_drawer_close
        );

        drawerLayout.addDrawerListener(drawerToggle);
        drawerToggle.syncState();

        if (BuildConfig.DEBUG) {
            WebView.setWebContentsDebuggingEnabled(true);
        }

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                Intent chooserIntent = params.createIntent();
                try {
                    startActivityForResult(chooserIntent, FILE_CHOOSER_REQUEST_CODE);
                    return true;
                } catch (Exception exception) {
                    callback.onReceiveValue(null);
                    filePathCallback = null;
                    Toast.makeText(MainActivity.this, "Unable to open file picker", Toast.LENGTH_SHORT).show();
                    return true;
                }
            }
        });
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handleInternalNavigation(view, request.getUrl().toString());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleInternalNavigation(view, url);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                injectLocalModeScript(view);
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String path = uri.getPath();
                if (path != null && path.matches(".*/images/image_(?:[1-9]|1[0-5])\\.png")) {
                    String fileName = path.substring(path.lastIndexOf('/') + 1);
                    String resourceName = fileName.substring(0, fileName.lastIndexOf('.'));
                    int resourceId = getResources().getIdentifier(resourceName, "drawable", getPackageName());
                    if (resourceId == 0) {
                        int imageNumber = Integer.parseInt(resourceName.substring("image_".length()));
                        int fallbackNumber = ((imageNumber - 1) % 9) + 1;
                        resourceId = getResources().getIdentifier("image_" + fallbackNumber, "drawable", getPackageName());
                    }
                    if (resourceId != 0) {
                        InputStream stream = getResources().openRawResource(resourceId);
                        return new WebResourceResponse("image/png", null, stream);
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }
        });

        navigationView.setNavigationItemSelectedListener(item -> {
            int id = item.getItemId();

            if (id == R.id.nav_home) {
                loadScreen("home");
            } else if (id == R.id.nav_businesses) {
                loadScreen("businesses");
            } else if (id == R.id.nav_my_profile) {
                loadScreen("my_profile");
            } else if (id == R.id.nav_my_services) {
                loadScreen("my_services");
            } else if (id == R.id.nav_my_offers) {
                loadScreen("my_offers");
            } else if (id == R.id.nav_my_posts) {
                loadScreen("my_posts");
            } else if (id == R.id.nav_my_products) {
                loadScreen("my_products");
            } else if (id == R.id.nav_create_post) {
                loadScreen("create_post");
            } else if (id == R.id.nav_create_product) {
                loadScreen("create_product");
            } else if (id == R.id.nav_create_service) {
                loadScreen("create_service");
            } else if (id == R.id.nav_create_story) {
                loadScreen("create_story");
            } else if (id == R.id.nav_account_security) {
                loadScreen("account_security");
            } else if (id == R.id.nav_business_dashboard) {
                loadScreen("business_dashboard");
            } else if (id == R.id.nav_community) {
                loadScreen("community");
            } else if (id == R.id.nav_help_support) {
                loadScreen("help_support");
            } else if (id == R.id.nav_settings) {
                loadScreen("settings");
            }

            drawerLayout.closeDrawers();
            return true;
        });

        loadScreen("home");
    }

    private boolean handleInternalNavigation(WebView view, String url) {
        Uri uri = Uri.parse(url);
        String scheme = uri.getScheme();

        if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)
                || "mailto".equalsIgnoreCase(scheme) || "tel".equalsIgnoreCase(scheme)) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (Exception exception) {
                Toast.makeText(this, "No app is available to open this link", Toast.LENGTH_SHORT).show();
            }
            return true;
        }

        if (!"file".equalsIgnoreCase(scheme)) {
            return false;
        }

        Uri currentUri = Uri.parse(view.getUrl() == null ? "" : view.getUrl());
        if (uri.getPath() != null && uri.getPath().equals(currentUri.getPath()) && uri.getFragment() != null) {
            return false;
        }

        String lastSegment = uri.getLastPathSegment();
        if (lastSegment == null || !lastSegment.toLowerCase(Locale.ROOT).endsWith(".html")) {
            return false;
        }

        String routeKey = lastSegment.substring(0, lastSegment.length() - 5)
                .replaceAll("[^A-Za-z0-9]", "")
                .toLowerCase(Locale.ROOT);
        String screenName = LINK_ROUTES.get(routeKey);
        if (screenName != null) {
            loadScreen(screenName);
            return true;
        }

        return false;
    }

    private void injectLocalModeScript(WebView view) {
        try (InputStream input = getAssets().open("twimzi-local.js");
             ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[4096];
            int count;
            while ((count = input.read(buffer)) != -1) {
                output.write(buffer, 0, count);
            }
            view.evaluateJavascript(output.toString("UTF-8"), null);
        } catch (IOException exception) {
            Toast.makeText(this, "Local mode could not be initialized", Toast.LENGTH_SHORT).show();
        }
    }

    private void loadScreen(String screenName) {
        String asset = SCREEN_ASSETS.get(screenName);
        if (asset == null) {
            Toast.makeText(this, "Screen not found: " + screenName, Toast.LENGTH_SHORT).show();
            return;
        }
        webView.loadUrl("file:///android_asset/" + asset);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQUEST_CODE) {
            if (filePathCallback != null) {
                Uri[] results = WebChromeClient.FileChooserParams.parseResult(resultCode, data);
                filePathCallback.onReceiveValue(results);
                filePathCallback = null;
            }
        }
    }

    @Override
    public void onBackPressed() {
        if (drawerLayout.isDrawerOpen(navigationView)) {
            drawerLayout.closeDrawers();
        } else if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
