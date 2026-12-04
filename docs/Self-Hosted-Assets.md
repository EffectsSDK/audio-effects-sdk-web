# Self Hosted Assets
To use our SDK in production, we suggest moving all the required assets under your own domain and distribute them from there.

# List of assets
For Audio Effects SDK 3.0.0, deploy `atsvb-web.js` and the three WASM model files under `models/`. For npm integrations, install the SDK from npm and host the same model files.

| Preset | Model rate (Hz) | Path relative to `sdk_url` |
|---|---:|---|
| `speed` | 16000 | `models/audio-model-4.2.0.wasm` |
| `balanced` | 32000 | `models/audio-model-3.4.0.wasm` |
| `quality` | 48000 | `models/audio-model-2.6.0.wasm` |

All three models require WebAssembly SIMD. Call `sdk.getRequiredModels()` to confirm the files and URLs for your installed version. Pin the SDK version and deploy its corresponding model files together.

# Assets Hosting

 * Put the assets in a subfolder of your site, for example: https://mysite.com/esdk/
 * Load the SDK from https://mysite.com/esdk/atsvb-web.js
 * Configure the SDK to work with the right assets:
 ```
  const sdk = new window.atsvb('{CUSTOMER_ID}');
  sdk.config({sdk_url: 'https://mysite.com/esdk/'});
 ```

 # Recommendations

 * If the application will load the SDK from subdomains (or from other domains), you need to ensure that the files have the right Access-Control settings. For example:
 ```
  add_header 'Access-Control-Allow-Origin' '*';
 ```

 * To get rid of WASM MIME type warning add next line to /etc/nginx/mime.types
 ```
 application/wasm    wasm;
 ```

 * To speed up the assets loading, use an appropriate Cache-Control policy. Additionally, we recommend using CDN services like CloudFlare or CloudFront.