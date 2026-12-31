package ir.gitarking.app;

import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.Window;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebSettingsCompat;
import androidx.webkit.WebViewFeature;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

/**
 * Online shell: loads https://gitarking.ir (server.url in capacitor.config).
 * No catalogue is bundled. App-mode nav (Home/Search/Tuner/Library/More)
 * is injected natively after each page load; the website itself is unchanged
 * for normal visitors. External links (e.g. Telegram) open in the system
 * browser via Capacitor's launchIntent; offline loads fall back to the
 * bundled error.html retry screen (server.errorPath).
 */
public class MainActivity extends BridgeActivity {

    private String appModeJs;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setupSystemBars();
        // gk-v165: never let Android algorithmic darkening invert the
        // page. With the phone in dark mode + DayNight app theme, the
        // WebView auto-darkened GuitarKing's LIGHT theme (Mohammad
        // 2026-12-31). The site's own chosen theme is the only source.
        try {
            if (WebViewFeature.isFeatureSupported(WebViewFeature.ALGORITHMIC_DARKENING)) {
                WebSettingsCompat.setAlgorithmicDarkeningAllowed(
                    getBridge().getWebView().getSettings(), false);
            }
        } catch (Exception ignored) {}
        // gk-v185: WebView paints brand black (same as splash bg) before
        // first page paint — never a white/black flash gap under splash.
        try { getBridge().getWebView().setBackgroundColor(Color.rgb(10, 10, 10)); } catch (Exception ignored) {}
        appModeJs = readAsset("app-mode.js");

        // Splash stays until the site actually loads (auto-hide at 1.2s left a
        // blank screen); app-mode.js hides it on load, this is the fallback.
        new Handler(Looper.getMainLooper()).postDelayed(() -> {
            try {
                getBridge().getWebView().evaluateJavascript(
                    "window.Capacitor&&Capacitor.Plugins.SplashScreen&&Capacitor.Plugins.SplashScreen.hide({fadeOutDuration:250})", null);
            } catch (Exception ignored) {}
        }, 12000);

        getBridge().addWebViewListener(new WebViewListener() {
            @Override
            public void onPageLoaded(WebView webView) {
                String url = webView.getUrl();
                if (url != null && url.contains("gitarking.ir") && appModeJs != null) {
                    webView.evaluateJavascript(appModeJs, null);
                }
            }
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = getBridge().getWebView();
                webView.evaluateJavascript(
                    "(window.__gkCloseMore && window.__gkCloseMore()) ? 'closed' : 'open'",
                    value -> {
                        if (value != null && value.contains("closed")) return;
                        if (webView.canGoBack()) webView.goBack();
                        else finish();
                    });
            }
        });
    }

    /**
     * Clean native system bars (Mohammad 2026-12-25: the phone status bar
     * overlapped/mixed with the app page). Capacitor overlays the WebView
     * under the status bar by default and Android 15 enforces edge-to-edge,
     * so: draw edge-to-edge, paint both bars brand black with light icons,
     * and pad the content by the system-bar insets so the web page always
     * starts below the status bar and ends above the navigation bar.
     * Light mode recolours the status bar via the StatusBar plugin from
     * app-mode.js; the insets keep the layout overlap-free either way.
     * The keyboard (IME) inset is included in the bottom padding:
     * edge-to-edge windows do not resize for the keyboard by themselves,
     * so without it the keyboard covered the bottom nav and search field.
     */
    private void setupSystemBars() {
        Window window = getWindow();
        int brandBlack = Color.rgb(10, 10, 10); // #0a0a0a
        int heroRed = Color.rgb(98, 10, 11); // #620a0b = page-top hero red (gk-v180)
        window.setBackgroundDrawable(new ColorDrawable(brandBlack));
        window.setStatusBarColor(heroRed);
        window.setNavigationBarColor(brandBlack);
        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(window, window.getDecorView());
        controller.setAppearanceLightStatusBars(false);     // light icons on black
        controller.setAppearanceLightNavigationBars(false);
        WindowCompat.setDecorFitsSystemWindows(window, false);
        View content = findViewById(android.R.id.content);
        ViewCompat.setOnApplyWindowInsetsListener(content, (view, windowInsets) -> {
            Insets bars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
            Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
            view.setPadding(bars.left, bars.top, bars.right,
                Math.max(bars.bottom, ime.bottom));
            return WindowInsetsCompat.CONSUMED;
        });
        ViewCompat.requestApplyInsets(content);
    }

    private String readAsset(String name) {
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(getAssets().open(name), StandardCharsets.UTF_8))) {
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) sb.append(line).append('\n');
            return sb.toString();
        } catch (Exception e) {
            return null;
        }
    }
}
