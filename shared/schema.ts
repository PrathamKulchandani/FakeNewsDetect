import { z } from "zod";

// Prediction Request Schema
export const predictionRequestSchema = z.object({
  text: z.string().min(50, "News text must be at least 50 characters"),
  model: z.enum(["LOGISTIC", "DECISION_TREE", "RANDOM_FOREST"]).optional(),
});

export type PredictionRequest = z.infer<typeof predictionRequestSchema>;

// Prediction Response Schema
export const predictionResponseSchema = z.object({
  prediction: z.enum(["FAKE", "REAL"]),
  confidence: z.number().min(0).max(1),
  confidencePercentage: z.number().min(0).max(100),
});

export type PredictionResponse = z.infer<typeof predictionResponseSchema>;

// Model Metrics Schema
export const modelMetricsSchema = z.object({
  accuracy: z.number().min(0).max(1),
  precision: z.number().min(0).max(1),
  recall: z.number().min(0).max(1),
  f1Score: z.number().min(0).max(1),
  trainingSize: z.number(),
  testSize: z.number(),
});

export type ModelMetrics = z.infer<typeof modelMetricsSchema>;
