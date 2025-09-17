import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full py-32 md:py-48 lg:py-56 text-center">
      <div className="absolute inset-0 bg-grid-pattern"></div>
      <div className="container relative">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Custom AI Imagery, <span className="text-primary">On-Brand</span> & On-Demand
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
            We generate stunning, brand-consistent images with a custom-trained AI. Stop searching for stock photos and start creating.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button size="lg" asChild>
              <a href="#order">
                Start Your Brief
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#gallery">See Our Work</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
