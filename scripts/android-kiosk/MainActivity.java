package com.wellspect.healthbuddy;

import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

/**
 * SOTI MobiControl kiosk / tablet shell.
 *
 * Hardware Back walks the WebView history and stays in the app on the root
 * screen. External http(s), tel, mailto and intent URLs are swallowed so the
 * clinic tablet cannot leave the WebView for Chrome or another app.
 */
public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        enableImmersiveKioskMode();
        configureKioskWebView();
        getOnBackPressedDispatcher()
            .addCallback(
                this,
                new OnBackPressedCallback(true) {
                    @Override
                    public void handleOnBackPressed() {
                        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                        if (webView != null && webView.canGoBack()) {
                            webView.goBack();
                        }
                    }
                }
            );
    }

    @Override
    public void onResume() {
        super.onResume();
        enableImmersiveKioskMode();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enableImmersiveKioskMode();
        }
    }

    private void enableImmersiveKioskMode() {
        Window window = getWindow();
        WindowCompat.setDecorFitsSystemWindows(window, false);
        View decor = window.getDecorView();
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, decor);
        controller.hide(WindowInsetsCompat.Type.systemBars());
        controller.setSystemBarsBehavior(
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        );
    }

    private void configureKioskWebView() {
        if (getBridge() == null) {
            return;
        }
        WebView webView = getBridge().getWebView();
        if (webView == null) {
            return;
        }

        WebSettings settings = webView.getSettings();
        settings.setSupportMultipleWindows(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.setWebViewClient(
            new BridgeWebViewClient(getBridge()) {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    Uri url = request.getUrl();
                    if (isInAppUrl(url)) {
                        return super.shouldOverrideUrlLoading(view, request);
                    }
                    return true;
                }
            }
        );
    }

    private boolean isInAppUrl(Uri url) {
        if (url == null || url.getScheme() == null) {
            return false;
        }
        String scheme = url.getScheme();
        if ("data".equals(scheme) || "blob".equals(scheme) || "about".equals(scheme)) {
            return true;
        }
        String host = url.getHost();
        return (
            ("https".equals(scheme) || "http".equals(scheme)) &&
            host != null &&
            (host.equals("localhost") || host.equals("127.0.0.1"))
        );
    }
}
