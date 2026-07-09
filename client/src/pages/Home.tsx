import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/HeroSection";
import { ModelMetrics } from "@/components/ModelMetrics";
import { NewsDetector } from "@/components/NewsDetector";
import { HowItWorks } from "@/components/HowItWorks";
import { TrustSection } from "@/components/TrustSection";
import { Footer } from "@/components/Footer";
import { type ModelMetrics as ModelMetricsType } from "@shared/schema";

export default function Home() {
  const detectorRef = useRef<HTMLDivElement>(null);

  // The server returns an object keyed by model keys (LOGISTIC, DECISION_TREE, RANDOM_FOREST).
  // For the homepage metrics card we show the LOGISTIC model metrics by default.
  const { data: allMetrics, isLoading } = useQuery<Record<string, ModelMetricsType>>({
    queryKey: ["/api/metrics"],
  });

  const scrollToDetector = () => {
    detectorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen">
      <HeroSection onScrollToDetector={scrollToDetector} />
  <ModelMetrics allMetrics={allMetrics || null} isLoading={isLoading} />
      <NewsDetector ref={detectorRef} />
      <HowItWorks />
      <TrustSection />
      <Footer />
    </div>
  );
}
