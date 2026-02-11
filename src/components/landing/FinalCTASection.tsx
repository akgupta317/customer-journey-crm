import { Shield, Zap, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const trustSignals = [
  { icon: Shield, text: "SOC 2 Compliant" },
  { icon: Zap, text: "99.9% Uptime SLA" },
  { icon: Clock, text: "Cancel Anytime" },
];

export default function FinalCTASection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className={`mx-auto max-w-3xl rounded-2xl gradient-primary p-12 md:p-16 text-center transition-all duration-700 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          <h2 className="mb-4 text-3xl font-extrabold text-primary-foreground md:text-4xl lg:text-5xl">
            Stop Guessing.<br />Start Growing.
          </h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Join 500+ teams already using F-GTM to close more deals with less effort.
          </p>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="bg-white text-primary font-semibold px-8 hover:bg-white/90 hover:scale-105 transition-transform">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-primary-foreground px-8 hover:bg-white/10">
              Book a Demo
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {trustSignals.map((s) => (
              <div key={s.text} className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <s.icon className="h-4 w-4" />
                {s.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
