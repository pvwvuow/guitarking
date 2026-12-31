package ir.gitarking.app;

import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Rect;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.LayerDrawable;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.PixelCopy;
import android.view.View;
import android.view.Window;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.splashscreen.SplashScreen;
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

    private static final int BRAND_BLACK = Color.rgb(10, 10, 10);   // #0a0a0a
    private static final int HERO_RED = Color.rgb(98, 10, 11);      // #620a0b
    private static final long SPLASH_MAX_MS = 8000;
    private static final long TOP_COLOR_EVERY_MS = 120;

    /* True once the page can be drawn: the one splash leaves then. */
    private static final String PAGE_READY_JS =
        "(function(){if(document.readyState==='loading'||!document.body"
        + "||!document.body.firstElementChild)return false;"
        + "return [].every.call(document.querySelectorAll('link[rel=stylesheet]'),"
        + "function(l){return !!l.sheet||l.href.indexOf(location.origin)!==0})})()";

    private String appModeJs;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private volatile boolean pageReady = false;
    private long startedAt;
    private int topInset = 0;
    private int topColor = HERO_RED;
    private View content;
    private boolean sampling = false;

    private final Runnable readyPoll = new Runnable() {
        @Override
        public void run() {
            if (pageReady) return;
            if (SystemClock.uptimeMillis() - startedAt >= SPLASH_MAX_MS) {
                pageReady = true;   // never trap the user on the splash
                return;
            }
            getBridge().getWebView().evaluateJavascript(PAGE_READY_JS, value -> {
                if ("true".equals(value)) ui.postDelayed(() -> pageReady = true, 100);
                else ui.postDelayed(this, 80);
            });
        }
    };

    private final Runnable topColorLoop = new Runnable() {
        @Override
        public void run() {
            sampleTopColor();
            ui.postDelayed(this, TOP_COLOR_EVERY_MS);
        }
    };

    @Override
    public void onCreate(Bundle savedInstanceState) {
        /* ONE splash (Mohammad 2026-12-31): the system splash itself stays
           until the page is drawable, so there is no black screen and no
           second splash; the site's skeleton is the next thing seen. */
        startedAt = SystemClock.uptimeMillis();
        SplashScreen splash = SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);
        splash.setKeepOnScreenCondition(() -> !pageReady);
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
        try { getBridge().getWebView().setBackgroundColor(BRAND_BLACK); } catch (Exception ignored) {}
        appModeJs = readAsset("app-mode.js");

        ui.post(readyPoll);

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
     * The area behind the phone's status bar takes the colour of whatever
     * the page shows right under it, so the two read as one surface in
     * every theme and on every page (Mohammad 2026-12-31). Android 15
     * ignores setStatusBarColor, so the colour is painted as the top layer
     * of the content background, exactly as tall as the status-bar inset.
     * The content stays padded by the system bars (and the keyboard).
     */
    private void setupSystemBars() {
        Window window = getWindow();
        window.setBackgroundDrawable(new ColorDrawable(BRAND_BLACK));
        window.setNavigationBarColor(BRAND_BLACK);
        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(window, window.getDecorView());
        controller.setAppearanceLightNavigationBars(false);
        WindowCompat.setDecorFitsSystemWindows(window, false);
        content = findViewById(android.R.id.content);
        ViewCompat.setOnApplyWindowInsetsListener(content, (view, windowInsets) -> {
            Insets bars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
            Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
            view.setPadding(bars.left, bars.top, bars.right,
                Math.max(bars.bottom, ime.bottom));
            topInset = bars.top;
            paintTop(topColor);
            return WindowInsetsCompat.CONSUMED;
        });
        ViewCompat.requestApplyInsets(content);
    }

    private void paintTop(int color) {
        topColor = color;
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= 23 && content != null) {
            LayerDrawable bg = new LayerDrawable(new android.graphics.drawable.Drawable[] {
                new ColorDrawable(BRAND_BLACK), new ColorDrawable(color)
            });
            bg.setLayerGravity(1, Gravity.TOP | Gravity.FILL_HORIZONTAL);
            bg.setLayerHeight(1, topInset);
            content.setBackground(bg);
        }
        window.setStatusBarColor(Color.TRANSPARENT);
        double light = (0.299 * Color.red(color) + 0.587 * Color.green(color)
            + 0.114 * Color.blue(color)) / 255.0;
        WindowCompat.getInsetsController(window, window.getDecorView())
            .setAppearanceLightStatusBars(light > 0.6);
    }

    /* Reads the composited pixels of the first row below the status bar
       (works for gradients, wallpapers and dialog scrims alike). The
       per-channel median ignores the few pixels an icon or glyph covers.
       Below Android 8 there is no PixelCopy: the bar keeps the hero red. */
    private void sampleTopColor() {
        if (Build.VERSION.SDK_INT < 26 || !pageReady || sampling || topInset <= 0) return;
        View decor = getWindow().getDecorView();
        int width = decor.getWidth();
        int y = topInset + 1;
        if (width <= 0 || y >= decor.getHeight()) return;
        final Bitmap row = Bitmap.createBitmap(48, 1, Bitmap.Config.ARGB_8888);
        sampling = true;
        try {
            PixelCopy.request(getWindow(), new Rect(0, y, width, y + 1), row, result -> {
                sampling = false;
                if (result != PixelCopy.SUCCESS) return;
                int color = median(row);
                if (color != topColor) paintTop(color);
            }, ui);
        } catch (IllegalArgumentException e) {
            sampling = false;   // window has no surface yet
        }
    }

    private static int median(Bitmap row) {
        int n = row.getWidth();
        int[] r = new int[n], g = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            int p = row.getPixel(i, 0);
            r[i] = Color.red(p);
            g[i] = Color.green(p);
            b[i] = Color.blue(p);
        }
        java.util.Arrays.sort(r);
        java.util.Arrays.sort(g);
        java.util.Arrays.sort(b);
        return Color.rgb(r[n / 2], g[n / 2], b[n / 2]);
    }

    @Override
    public void onResume() {
        super.onResume();
        ui.removeCallbacks(topColorLoop);
        ui.post(topColorLoop);
    }

    @Override
    public void onPause() {
        ui.removeCallbacks(topColorLoop);
        sampling = false;
        super.onPause();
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
