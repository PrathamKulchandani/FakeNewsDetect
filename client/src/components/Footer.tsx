import { Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border py-12">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">About This Project</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              An AI-powered fake news detection system built with machine learning. 
              This project demonstrates the application of NLP and classification algorithms 
              to combat misinformation.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Technical Details</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Logistic Regression Classifier</li>
              <li>• TF-IDF Vectorization</li>
              <li>• 44,910 Training Articles</li>
              <li>• React + TypeScript Frontend</li>
              <li>• Python + scikit-learn Backend</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <div className="space-y-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-github"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
              <a 
                href="mailto:contact@example.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-contact"
              >
                <Mail className="w-4 h-4" />
                Contact Us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            <strong className="text-destructive">Disclaimer:</strong> This is an educational tool. 
            Always verify important information from multiple trusted sources. 
            AI predictions should not be the sole basis for determining news authenticity.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            © {new Date().getFullYear()} AI Fake News Detection. Built with Machine Learning.
          </p>
        </div>
      </div>
    </footer>
  );
}
