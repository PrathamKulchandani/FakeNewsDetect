import { useState, forwardRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, CheckCircle2, XCircle, Loader2, FileText } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { type PredictionResponse } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

const SAMPLE_FAKE_NEWS = `Donald Trump just couldn't wish all Americans a Happy New Year and leave it at that. Instead, he had to give a shout out to his enemies, haters and the very dishonest fake news media. The former reality show star had just one job to do and he couldn't do it.`;

const SAMPLE_REAL_NEWS = `WASHINGTON (Reuters) - The head of a conservative Republican faction in the U.S. Congress, who voted this month for a huge expansion of the national debt to pay for tax cuts, called himself a fiscal conservative on Sunday and urged budget restraint in 2018.`;

export const NewsDetector = forwardRef<HTMLDivElement>((_, ref) => {
  const [newsText, setNewsText] = useState("");
  const [selectedModel, setSelectedModel] = useState<'LOGISTIC' | 'DECISION_TREE' | 'RANDOM_FOREST'>('LOGISTIC');
  const { toast } = useToast();

  const prediction = useMutation<PredictionResponse, Error, { text: string; model?: string }>({
    mutationFn: async (data) => {
      return apiRequest("POST", "/api/predict", data);
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: error.message || "Failed to analyze the news article. Please try again.",
      });
    },
  });

  const handleAnalyze = () => {
    if (newsText.trim().length < 50) {
      toast({
        variant: "destructive",
        title: "Text Too Short",
        description: "Please enter at least 50 characters of news text.",
      });
      return;
    }
    prediction.mutate({ text: newsText, model: selectedModel });
  };

  const handleSampleFake = () => {
    setNewsText(SAMPLE_FAKE_NEWS);
    prediction.reset();
  };

  const handleSampleReal = () => {
    setNewsText(SAMPLE_REAL_NEWS);
    prediction.reset();
  };

  const handleReset = () => {
    setNewsText("");
    prediction.reset();
  };

  const isFake = prediction.data?.prediction === "FAKE";
  const charCount = newsText.length;

  return (
    <section ref={ref} className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Analyze News Article
          </h2>
          <p className="text-lg text-muted-foreground">
            Paste any news article below to check if it's authentic or potentially fake.
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="text-xl">Enter News Text</span>
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSampleFake}
                  data-testid="button-sample-fake"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Sample Fake
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSampleReal}
                  data-testid="button-sample-real"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Sample Real
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Textarea
                placeholder="Paste the news article text here... (minimum 50 characters)"
                value={newsText}
                onChange={(e) => setNewsText(e.target.value)}
                className="min-h-[300px] font-mono text-base resize-none"
                data-testid="input-news-text"
              />
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span data-testid="text-char-count">{charCount} characters</span>
                {charCount > 0 && charCount < 50 && (
                  <span className="text-destructive">Need at least 50 characters</span>
                )}
              </div>
            </div>

            <div className="flex gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="text-sm text-muted-foreground">Model:</div>
                <div className="inline-flex rounded-md shadow-sm bg-white border">
                  <button
                    onClick={() => setSelectedModel('LOGISTIC')}
                    aria-pressed={selectedModel === 'LOGISTIC'}
                    className={`px-3 py-1 text-sm ${selectedModel === 'LOGISTIC' ? 'bg-indigo-600 text-white' : 'text-muted-foreground hover:bg-muted/30'}`}
                    data-testid="button-model-logistic"
                  >
                    Logistic
                  </button>
                  <button
                    onClick={() => setSelectedModel('DECISION_TREE')}
                    aria-pressed={selectedModel === 'DECISION_TREE'}
                    className={`px-3 py-1 text-sm ${selectedModel === 'DECISION_TREE' ? 'bg-indigo-600 text-white' : 'text-muted-foreground hover:bg-muted/30'}`}
                    data-testid="button-model-dt"
                  >
                    Decision Tree
                  </button>
                  <button
                    onClick={() => setSelectedModel('RANDOM_FOREST')}
                    aria-pressed={selectedModel === 'RANDOM_FOREST'}
                    className={`px-3 py-1 text-sm ${selectedModel === 'RANDOM_FOREST' ? 'bg-indigo-600 text-white' : 'text-muted-foreground hover:bg-muted/30'}`}
                    data-testid="button-model-rf"
                  >
                    Random Forest
                  </button>
                </div>
              </div>
              <Button
                onClick={handleAnalyze}
                disabled={prediction.isPending || charCount < 50}
                size="lg"
                className="flex-1 min-w-[200px]"
                data-testid="button-analyze"
              >
                {prediction.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 mr-2" />
                    Analyze Article
                  </>
                )}
              </Button>
              {(newsText || prediction.data) && (
                <Button
                  variant="outline"
                  onClick={handleReset}
                  size="lg"
                  data-testid="button-reset"
                >
                  Reset
                </Button>
              )}
            </div>

            {prediction.data && (
              <Card 
                className={`border-l-4 ${
                  isFake 
                    ? 'border-l-destructive bg-destructive/5' 
                    : 'border-l-green-600 bg-green-600/5'
                } animate-in slide-in-from-bottom-4 duration-500`}
                data-testid="card-result"
              >
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-3">
                        {isFake ? (
                          <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center">
                            <XCircle className="w-7 h-7 text-destructive" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-green-600/20 flex items-center justify-center">
                            <CheckCircle2 className="w-7 h-7 text-green-600" />
                          </div>
                        )}
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Verdict</div>
                          <Badge
                            variant={isFake ? "destructive" : "default"}
                            className={`text-lg px-4 py-1 ${!isFake ? 'bg-green-600 hover:bg-green-700' : ''}`}
                            data-testid="badge-verdict"
                          >
                            {prediction.data.prediction}
                          </Badge>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-sm text-muted-foreground mb-1">Confidence</div>
                        <div 
                          className="text-3xl font-mono font-bold"
                          data-testid="text-confidence"
                        >
                          {(prediction.data.confidencePercentage ?? prediction.data.confidence * 100)?.toFixed(1)}%
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Confidence Level</span>
                        <span>{(prediction.data.confidencePercentage ?? prediction.data.confidence * 100)?.toFixed(1)}%</span>
                      </div>
                      <Progress 
                        value={prediction.data.confidencePercentage ?? prediction.data.confidence * 100} 
                        className={`h-3 ${
                          isFake 
                            ? '[&>div]:bg-destructive' 
                            : '[&>div]:bg-green-600'
                        }`}
                        data-testid="progress-confidence"
                      />
                    </div>

                    <div className={`p-4 rounded-lg ${
                      isFake 
                        ? 'bg-destructive/10 border border-destructive/20' 
                        : 'bg-green-600/10 border border-green-600/20'
                    }`}>
                      <p className="text-sm leading-relaxed">
                        {isFake 
                          ? "⚠️ This article has been classified as potentially fake news. The AI model detected patterns commonly found in misinformation. Please verify this information from reliable sources before sharing."
                          : "✓ This article appears to be authentic news. The AI model detected patterns consistent with legitimate journalism. However, always cross-reference important information with multiple trusted sources."
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
});

NewsDetector.displayName = "NewsDetector";
