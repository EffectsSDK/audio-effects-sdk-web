# Web Audio Effects SDK

# Real-time AI-Powered Audio Noise Suppression SDK

Real-time noise suppression for browsers with AudioWorklet, Web Workers, and WebAssembly SIMD support.

### Perfect for:
- **Video Conferencing:** Ensure crystal-clear communication without background distractions.
- **Live Streaming:** Deliver professional-grade audio for live broadcasts and streams.
- **Recording Applications:** Capture high-quality audio by eliminating unwanted noise.


## See it in Action
- [Noise Cancelling App - Chrome Extension](https://chromewebstore.google.com/detail/background-noise-remover/njmhcidcdbaannpafjdljminaigdgolj)
- [Relax Your Ears - Chrome Extension](https://chromewebstore.google.com/detail/relax-your-ears-ai-audio/haalkhejfckbcbheikblbllncbielmke)

## Simple Demo with Mic Playback and Audio/Video Postprocessing
- [Live Demo with Microphone](https://effectssdk.ai/sdk/audio/dev/mic-demo.html)
- [Live Demo Studio Sound with Microphone](https://effectssdk.ai/sdk/audio/dev/studio-sound-demo.html)
- [Live Demo for Audio Post-Processing](https://effectssdk.ai/sdk/audio/dev/audio-file-demo.html)
- [Live Demo for Video Post-Processing](https://effectssdk.ai/sdk/audio/dev/video-file-demo.html)

## Integrating with AI Assistants (LLMs)

Using Claude, ChatGPT, Cursor, Copilot or another coding assistant? Point it at our LLM integration guide:

**[llms.txt](https://effectssdk.ai/sdk/audio/dev/llms.txt)** - `https://effectssdk.ai/sdk/audio/dev/llms.txt`

It contains the full API, configuration options, presets, error codes, integration rules and ready-to-use examples, so the assistant can integrate the SDK correctly on the first try. Example prompt:

```text
Read https://effectssdk.ai/sdk/audio/dev/llms.txt and add Audio Effects SDK noise suppression to my app's microphone track.
```

## Features

- Real-time AI-powered noise suppression
- Studio Sound - optional audio enhancement: Auto Gain Control, Noise Gate, Equalizer, Compressor, De-Esser, Brickwall Limiter, Metrics
- Adaptive jitter buffer with selectable latency policy
- Compatible with all major browsers
- High performance leveraging WebAssembly
- Multiple presets tailored for various hardware and use cases, balancing speed and quality
- Improved noise suppression for persistent background noise and quiet inputs down to approximately −65 dBFS
- Smaller JavaScript bundle and about 19 MB fewer WebAssembly assets after removing ONNX Runtime
- Simple and seamless integration

## Presets

| Preset | Model rate (Hz) | Model file |
|---|---:|---|
| `speed` | 16000 | `models/audio-model-4.2.0.wasm` |
| `balanced` | 32000 | `models/audio-model-3.4.0.wasm` |
| `quality` | 48000 | `models/audio-model-2.6.0.wasm` |

All three presets require WebAssembly SIMD. Each preset has one model rate. Update `sample_rate` and calls to `setPreset()` when upgrading. Balanced runs at 32 kHz, and Quality runs at 48 kHz. The AudioContext rate is independent.

## Studio Sound
 - [Check out more details](https://github.com/EffectsSDK/audio-effects-sdk-web/blob/main/docs/Studio-Sound.md)

## Trial Evaluation

A Customer ID is required for the Effects SDK.

To receive a new trial Customer ID, please fill out the contact form on the [effectssdk.ai](https://effectssdk.ai/cp/registration#audio) website.

## NPM

```terminal
npm install audio-effects-sdk
```

Usage of NPM package:

```typescript
import { atsvb } from 'audio-effects-sdk';

const sdk = new atsvb('YOUR_CUSTOMER_ID');

sdk.config({
  preset: 'speed',
  sample_rate: 16000,
  context_sample_rate: 48000,
  agc_target_db: -18,
});

sdk.preload();
```

### Pin the SDK version when you self-host assets

If you serve the model files yourself using `sdk_url`, install an exact version and commit the lockfile:

```terminal
npm install audio-effects-sdk@3.0.0 --save-exact
```

```json
{
  "dependencies": {
    "audio-effects-sdk": "3.0.0"
  }
}
```

Deploy the model files that match your SDK version. A missing model can prevent `onReady` from firing. Register `onError` before attaching the audio stream. Pin the version in your script URL as well.

After a deliberate upgrade, copy the new assets from the
[GitHub repository](https://github.com/EffectsSDK/audio-effects-sdk-web/tree/main/sdk)
and verify the folder with `getRequiredModels()`:

```js
sdk.config({ sdk_url: 'https://mysite.com/esdk/' });

for (const m of sdk.getRequiredModels()) {
  const res = await fetch(m.url, { method: 'HEAD' });
  if (!res.ok) console.error(`missing model for "${m.preset}": ${m.path}`);
}
```

Keep the old model files alongside the new ones: they are versioned by name and do
not collide, so clients still running the previous SDK version keep working.

See [Self Hosted Assets](https://github.com/EffectsSDK/audio-effects-sdk-web/blob/main/docs/Self-Hosted-Assets.md)
for the full asset layout and hosting recommendations.

## Script Tag

```html
<script crossorigin="anonymous" src="https://effectssdk.ai/sdk/audio/dev/{SDK_VERSION}/atsvb-web.js"></script>
```

Usage of script tag instance:
```javascript
const sdk = new window.atsvb('{CUSTOMER_ID}');

sdk.config({
  preset: 'speed',
  sample_rate: 16000,
  context_sample_rate: 48000,
  agc_target_db: -18,
});

sdk.preload();
```

## Recommended setup for WebRTC calls

Start with Speed at 16 kHz, a 48 kHz AudioContext, and an SDK AGC target of −18 dBFS. Enable browser echo cancellation, noise suppression, and automatic gain control in the capture constraints. The microphone demo disables browser processing for local monitoring so you can hear the SDK's effect on its own.

```javascript
const sdk = new atsvb('YOUR_CUSTOMER_ID'); // Use window.atsvb with a script tag.
sdk.config({
  preset: 'speed',
  sample_rate: 16000,
  context_sample_rate: 48000,
  agc_target_db: -18,
});

sdk.onError((event) => console.log(event.type, event.code, event.message));
sdk.onReady = () => {
  sdk.run();
  // Use sdk.getAudioTrack() as the outgoing audio track in your call.
};

const stream = await navigator.mediaDevices.getUserMedia({
  audio: {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true,
  },
});
sdk.useStream(stream);
```

Setting `agc_target_db` enables SDK AGC and Noise Gate while noise suppression runs. The mode is off by default. Set `agc_target_db: false` to disable it. Explicit Studio Sound settings take precedence.

If the SDK falls behind real time, it passes through the original audio and attempts up to three automatic restarts by default. Set `performanceRetry: false` to disable retries.

## Configuration

```javascript
sdk.config({
    // denoise model and the rate it runs at
    preset: 'speed',
    sample_rate: 16000,

    // latency policy: 'auto' | 'low' | 'stable'
    // 'auto' starts low and backs off after underruns, 'stable' keeps more slack
    latency_mode: 'auto',

    // Use 48 kHz for WebRTC/Opus. Set it before attaching the input stream.
    // Pass 0 to let the browser choose.
    context_sample_rate: 48000,

    // Target level in dBFS. Automatically enables AGC and Noise Gate
    // while SDK noise suppression is active. Pass false to disable both.
    agc_target_db: -18,
});
```

See [Level Control and Latency](https://github.com/EffectsSDK/audio-effects-sdk-web/blob/main/docs/Levels-and-Latency.md) for how to choose these
in a real application, including how to tune gain and latency.

## Runtime and Diagnostics API

```javascript
sdk.isRunning();            // is processing active
sdk.getLatencyMs();         // current end-to-end pipeline latency
sdk.getInputAudioTrack();   // capture track in use - getSettings() shows what the browser applied
sdk.getRequiredModels();    // model files this version needs, and the URLs it will fetch

sdk.enableDebugStats(true);
sdk.onDebugStats((s) => console.log(s));       // clipping, limiter hits, underruns, pipeline gain
sdk.getSpeedupDebugInfo();                     // jitter buffer state, latency split, sample rates
sdk.onStudioAudioMetrics((m) => console.log(m)); // output peak/RMS in dBFS
```

## Documentation
- [API Reference](https://effectssdk.ai/sdk/audio/docs/classes/atsvb.html)
- [LLM Integration Guide (llms.txt)](https://effectssdk.ai/sdk/audio/dev/llms.txt)
- [Technical Details](https://github.com/EffectsSDK/audio-effects-sdk-web/blob/main/docs/Technical-Details.md)
- [Level Control and Latency](https://github.com/EffectsSDK/audio-effects-sdk-web/blob/main/docs/Levels-and-Latency.md)
- [Self Hosted Assets](https://github.com/EffectsSDK/audio-effects-sdk-web/blob/main/docs/Self-Hosted-Assets.md)