export declare class SaturationProtector {
    private readonly sampleRate;
    private readonly initialHeadroomDb;
    private readonly adjacentSpeechMs;
    private adjacentSpeechBlocksNeeded;
    private headroomDb;
    private preliminary;
    private reliable;
    private adjacentSpeechBlocks;
    private recentPeakDb;
    private coeffLen;
    private attack;
    private decay;
    private blockMs;
    constructor(sampleRate: number, adjacentSpeechMs?: number, initialHeadroomDb?: number);
    private makeState;
    private updateBlockCoefficients;
    /**
     * @param speechActive   whether the block was classified as speech
     * @param peak           peak level of the block (linear)
     * @param speechLevelDbfs current speech level estimate
     * @param len            block length in samples
     */
    analyze(speechActive: boolean, peak: number, speechLevelDbfs: number, len: number): void;
    private updateState;
    private recentPeakOf;
    private copyState;
    getHeadroomDb(): number;
    /**
     * The highest speech peak over the super-frames in the ring plus the one
     * being filled, i.e. over the last 1.6-2 s of speech. This is what the AGC
     * caps its gain against.
     *
     * It used to be the oldest super-frame alone. That is right for the headroom
     * smoother above, but as a gain cap it has two faults: a loud onset is not
     * seen for 1.6 s, so nothing stops the gain while the first loud word goes
     * through, and each 400 ms the cap jumps to a different frame's maximum, so
     * the gain wanders. A running maximum attacks at once, holds, and still
     * cannot be dragged down by a syllable gap.
     */
    getRecentPeakDb(): number;
    reset(): void;
}
