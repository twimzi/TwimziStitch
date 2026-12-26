package com.twimzi.app;

import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.appcompat.app.ActionBarDrawerToggle;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;
import androidx.drawerlayout.widget.DrawerLayout;

import com.google.android.material.navigation.NavigationView;

import java.util.HashMap;
import java.util.Map;

public class MainActivity extends AppCompatActivity {

    private WebView webView;
    private DrawerLayout drawerLayout;
    private NavigationView navigationView;
    private ActionBarDrawerToggle drawerToggle;

    private static final Map<String, String> SCREEN_ASSETS = new HashMap<>();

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

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);

        webView.setWebChromeClient(new WebChromeClient());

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
                Toast.makeText(this, "Settings clicked", Toast.LENGTH_SHORT).show();
            }

            drawerLayout.closeDrawers();
            return true;
        });

        loadScreen("home");
    }

    private void loadScreen(String screenName) {
        String asset = SCREEN_ASSETS.get(screenName);

        if (asset == null) {
            Toast.makeText(this, "Screen not found: " + screenName,
                    Toast.LENGTH_SHORT).show();
            return;
        }

        webView.loadUrl("file:///android_asset/" + asset);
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
