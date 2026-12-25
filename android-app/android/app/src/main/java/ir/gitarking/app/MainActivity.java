package ir.gitarking.app;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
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
        appModeJs = readAsset("app-mode.js");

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
