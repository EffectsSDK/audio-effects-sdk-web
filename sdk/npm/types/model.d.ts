import { ModelType, DenoiseStagesOptions } from "./settings";
export { DenoiseStagesOptions } from "./settings";
export interface EnhancerModelInterface {
    init(customer_id: string): Promise<void>;
    run(modelData: Float32Array, preallocOutput?: Float32Array): Promise<Float32Array>;
    getType(): ModelType;
    getChunkSize(): number;
    setPower(power: number): void;
    setStages(options: DenoiseStagesOptions): void;
    getSupportedSampleRates(): number[];
    isSampleRateSupported(sampleRate: number): boolean;
    clear(): void;
    isReady(): boolean;
    dispose(): Promise<void>;
}
export declare class ModelFactory {
    static getModel(preset: ModelType): EnhancerModelInterface;
}
