import { Plug, Cpu, Target } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const steps = [
  {
    icon: Plug,
    step: "01",
    title: "Connect Data Sources",
    time: "5 min",
    description: "Plug in HubSpot, Segment, Stripe, and more with one-click integrations. No engineering required.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Unifies Everything",
    time: "Automatic",
    description: "Our AI resolves entities across systems, deduplicates contacts, and builds a unified customer profile.",
  },
  {
    icon: Target,
    step: "03",
    title: "Focus on Hot Leads",
    time: "Ongoing",
    description: "Your team gets prioritized lead lists, real-time alerts, and actionable scores — every single day.",
  },
];

export default function HowItWorksSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            From Chaos to Clarity in{" "}
            <span className="gradient-text">3 Steps</span>
          </h2>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.step}
              className={`hover-lift relative rounded-xl bg-card border border-border p-8 text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary">
                <s.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-cyan">{s.time}</span>
              <h3 className="mb-3 text-xl font-bold text-foreground">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              {i < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-border md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
