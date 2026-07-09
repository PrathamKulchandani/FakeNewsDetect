import type { Express } from "express";
import { createServer, type Server } from "http";
import { spawn } from "child_process";
import { z } from "zod";
import { predictionRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Prediction endpoint
  app.post("/api/predict", async (req, res) => {
    try {
      // Validate request body
      const validationResult = predictionRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid request",
          details: validationResult.error.issues
        });
      }
      
      const { text, model } = validationResult.data;
      
      // Call Python prediction script with optional model selection
      const prediction = await runPythonPrediction(text, model);
      
      res.json(prediction);
      
    } catch (error: any) {
      console.error("Prediction error:", error);
      res.status(500).json({
        error: "Prediction failed",
        message: error.message
      });
    }
  });

  // Model metrics endpoint
  app.get("/api/metrics", async (req, res) => {
    try {
      const metrics = await getModelMetrics();
      res.json(metrics);
    } catch (error: any) {
      console.error("Metrics error:", error);
      res.status(500).json({
        error: "Failed to load metrics",
        message: error.message
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

/**
 * Run Python prediction script and return result
 */
function runPythonPrediction(text: string, model?: string): Promise<any> {
  return new Promise((resolve, reject) => {
    // Escape text for shell
    const escapedText = text.replace(/"/g, '\\"');
    
    // Determine which python command to use. On many Windows systems the
    // launcher is `py` or `python`, while on Unix systems `python3` is
    // commonly available. Allow overriding with the PYTHON_CMD env var.
    const pythonCmd = process.env.PYTHON_CMD || (process.platform === 'win32' ? 'py' : 'python3');

    // Build args: the Windows launcher `py` needs the `-3` flag to select
    // Python 3. For other commands, just pass the script path and text.
  // include model argument as second CLI arg if provided (use simple model keys)
  const modelArg = model ? model : undefined;
  const pythonArgsBase = pythonCmd === 'py' ? ['-3', 'ml/predict.py'] : ['ml/predict.py'];
  const pythonArgs = modelArg ? [...pythonArgsBase, text, modelArg] : [...pythonArgsBase, text];

  const python = spawn(pythonCmd, pythonArgs);

    let output = '';
    let errorOutput = '';

    python.stdout.on('data', (data) => {
      output += data.toString();
    });

    python.stderr.on('data', (data) => {
      errorOutput += data.toString();
      console.error('Python stderr:', data.toString());
    });

    python.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Python script failed: ${errorOutput}`));
        return;
      }

      try {
        const result = JSON.parse(output);
        resolve(result);
      } catch (error) {
        reject(new Error(`Failed to parse prediction result: ${output}`));
      }
    });

    python.on('error', (error) => {
      reject(new Error(`Failed to spawn Python process: ${error.message}`));
    });
  });
}

/**
 * Load model metrics from JSON file
 */
async function getModelMetrics(): Promise<any> {
  const { readFile } = await import('fs/promises');
  const { join } = await import('path');
  
  try {
    const metricsPath = join(process.cwd(), 'ml', 'metrics.json');
    const metricsData = await readFile(metricsPath, 'utf-8');
    return JSON.parse(metricsData);
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      // Model not trained yet
      return {
        accuracy: 0,
        precision: 0,
        recall: 0,
        f1Score: 0,
        trainingSize: 0,
        testSize: 0
      };
    }
    throw error;
  }
}
