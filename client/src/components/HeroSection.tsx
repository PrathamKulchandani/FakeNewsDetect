import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Sparkles } from "lucide-react";
import heroBackground from "@assets/generated_images/AI_neural_network_hero_background_ad03c5b1.png";

interface HeroSectionProps {
  onScrollToDetector: () => void;
}

export function HeroSection({ onScrollToDetector }: HeroSectionProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      </div>
      
      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-3 mb-8 flex-wrap">
            <Badge 
              variant="secondary" 
              className="bg-primary/20 text-primary-foreground border-primary/30 backdrop-blur-sm px-4 py-2 text-sm font-medium"
              data-testid="badge-training-size"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Trained on 44,000+ Articles
            </Badge>
            <Badge 
              variant="secondary" 
              className="bg-primary/20 text-primary-foreground border-primary/30 backdrop-blur-sm px-4 py-2 text-sm font-medium"
              data-testid="badge-accuracy"
            >
              <ShieldCheck className="w-4 h-4 mr-2" />
              90%+ Accuracy
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            Detect Fake News with AI
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Our advanced machine learning model analyzes news articles to determine their authenticity. 
            Get instant predictions with confidence scores powered by AI.
          </p>

          <Button 
            size="lg"
            onClick={onScrollToDetector}
            className="text-lg px-8 py-6 h-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl"
            data-testid="button-analyze-cta"
          >
            Analyze News Article
          </Button>
        </div>
      </div>
    </section>
  );
}
