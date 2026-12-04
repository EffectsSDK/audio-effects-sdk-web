/**
 * One-pole DC blocker, applied in place to the audio fed to the denoise model.
 *
 * Some capture devices deliver a constant offset (a USB webcam measured at
 * -42 dBFS). The models pass it through untouched and read it as signal, so
 * they stop suppressing the noise around it, and every level detector after
 * them (gate, AGC) sees a floor that never drops. Browsers remove it only when
 * their own audio processing is enabled.
 *
 * Corner frequency is about 5 Hz at 16 kHz and 15 Hz at 48 kHz, far below
 * anything in speech. Cost is one multiply and two adds per sample at the
 * model rate.
 */
export declare class DcBlocker {
    private x1;
    private y1;
    process(frames: Float32Array): void;
    reset(): void;
}
