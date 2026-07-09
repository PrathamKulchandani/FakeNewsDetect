import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, TrendingUp, CheckCircle2, BarChart3 } from "lucide-react";
import { type ModelMetrics as ModelMetricsType } from "@shared/schema";

interface ModelMetricsProps {
  allMetrics: Record<string, ModelMetricsType> | null;
  isLoading: boolean;
}

const MODEL_DISPLAY: { key: string; name: string; color: string }[] = [
  { key: 'LOGISTIC', name: 'Logistic Regression', color: 'text-green-600' },
  { key: 'DECISION_TREE', name: 'Decision Tree', color: 'text-blue-600' },
  { key: 'RANDOM_FOREST', name: 'Random Forest', color: 'text-purple-600' },
];

export function ModelMetrics({ allMetrics, isLoading }: ModelMetricsProps) {
  // Determine the best model by accuracy for a small highlight
  let bestKey: string | null = null;
  if (allMetrics) {
    let best = -1;
    for (const k of Object.keys(allMetrics)) {
      const a = allMetrics[k]?.accuracy ?? -1;
      if (a > best) {
        best = a;
        bestKey = k;
      }
    }
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Model Performance</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Compare how each model performs — pick the model that best fits your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODEL_DISPLAY.map((m) => {
            const metrics = allMetrics ? allMetrics[m.key] : undefined;
            const isBest = bestKey === m.key;
            return (
              <Card key={m.key} className={`hover-elevate ${isBest ? 'ring-2 ring-offset-2 ring-indigo-300' : ''}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-semibold">{m.name}</CardTitle>
                      <div className="text-sm text-muted-foreground">{m.key}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Accuracy</div>
                      <div className="text-2xl font-bold font-mono">
                        {isLoading ? '—' : metrics?.accuracy != null ? `${(metrics.accuracy * 100).toFixed(1)}%` : 'N/A'}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-2">
                    {['precision','recall','f1Score'].map((k) => {
                      const label = k === 'f1Score' ? 'F1 Score' : k.charAt(0).toUpperCase() + k.slice(1);
                      const val = metrics ? (metrics[k as keyof ModelMetricsType] as number | undefined) : undefined;
                      const pct = val != null ? Math.round(val * 100) : 0;
                      return (
                        <div key={k}>
                          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                            <div>{label}</div>
                            <div className="font-mono text-sm">{isLoading ? '—' : val != null ? `${(val*100).toFixed(1)}%` : 'N/A'}</div>
                          </div>
                          <div className="w-full h-2 bg-muted/20 rounded overflow-hidden">
                            <div
                              className={`h-2 rounded ${m.color === 'text-purple-600' ? 'bg-purple-600' : m.color === 'text-blue-600' ? 'bg-blue-600' : 'bg-green-600'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mt-2">
                    <div>Trained: {metrics?.trainingSize ? metrics.trainingSize.toLocaleString() : '0'}</div>
                    <div>Tested: {metrics?.testSize ? metrics.testSize.toLocaleString() : '0'}</div>
                  </div>

                  {isBest && (
                    <div className="mt-4 text-sm text-indigo-700 font-medium">Top performing model by accuracy</div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
