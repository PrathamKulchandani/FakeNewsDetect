import { Card, CardContent } from "@/components/ui/card";
import { Database, Brain, FileSearch, Gauge } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Database,
      title: "Data Collection",
      description: "We collected and labeled 44,910 news articles - 23,491 fake news articles and 21,419 authentic news articles from reliable sources.",
      step: "01"
    },
    {
      icon: Brain,
      title: "AI Training",
      description: "Our machine learning model uses advanced natural language processing to learn patterns that distinguish fake news from real news.",
      step: "02"
    },
    {
      icon: FileSearch,
      title: "Text Analysis",
      description: "When you submit an article, our AI analyzes the text using TF-IDF vectorization to extract meaningful features and patterns.",
      step: "03"
    },
    {
      icon: Gauge,
      title: "Prediction",
      description: "The model generates a prediction with a confidence score, indicating whether the article is likely fake or authentic news.",
      step: "04"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered system uses state-of-the-art machine learning to detect fake news with high accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card 
                key={step.step} 
                className="hover-elevate relative overflow-hidden"
                data-testid={`card-step-${step.step}`}
              >
                <CardContent className="p-8">
                  <div className="absolute top-4 right-4 text-6xl font-bold text-muted/10">
                    {step.step}
                  </div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
