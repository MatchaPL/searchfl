declare module 'ml-xgboost' {
    interface XGBoostOptions {
        booster?: 'gbtree' | 'gblinear' | 'dart';
        objective?: string;
        maxDepth?: number;
        eta?: number;
        nEstimators?: number;
        minChildWeight?: number;
        gamma?: number;
        subsample?: number;
        colsampleBytree?: number;
    }

    class XGBoost {
        constructor(options?: XGBoostOptions);
        fit(features: number[][], labels: number[]): Promise<void>;
        predict(features: number[][]): Promise<number[]>;
    }

    export default XGBoost;
}
