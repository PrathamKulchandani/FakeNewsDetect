import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Shield, Activity } from "lucide-react";

export function TrustSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Trust & Transparency
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We believe in being transparent about our methodology and limitations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Dataset Information</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our model is trained on <strong>44,910 total articles</strong> - 23,491 labeled as fake news 
                    and 21,419 labeled as authentic news. The dataset covers diverse topics and sources to ensure 
                    robust pattern recognition.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Model Methodology</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We use <strong>Logistic Regression</strong> with <strong>TF-IDF (Term Frequency-Inverse Document Frequency)</strong> vectorization. 
                    This approach analyzes the importance of words and phrases in the text to identify patterns 
                    characteristic of fake or authentic news.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-destructive">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Important Limitations</h3>
                  <ul className="text-muted-foreground leading-relaxed space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>This tool is for <strong>educational purposes</strong> and should not be the sole basis for determining news authenticity.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>AI models can make mistakes. Always <strong>verify information from multiple trusted sources</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>The model's performance depends on the similarity of input text to the training data.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>New misinformation tactics may not be detected if they weren't present in the training data.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
