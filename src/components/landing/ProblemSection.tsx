import { AlertTriangle, Eye, Database } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCountUp } from "@/hooks/useCountUp";

const problems = [
  {
    icon: Eye,
    title: "The HubSpot-Only Trap",
    stat: "60%",
    statLabel: "of rep time wasted",
    description: "Your CRM captures less than half the buyer signals. Reps chase leads based on incomplete data, wasting hours on prospects who'll never buy.",
  },
  {
    icon: Database,
    title: "The Product Data Black Hole",
    stat: "4.3X",
    statLabel: "more likely to close",
    description: "Product-qualified leads convert at 4.3X the rate — but your sales team can't see product usage data without engineering help.",
  },
  {
    icon: AlertTriangle,
    title: "The Enrichment Gap",
    stat: "23%",
    statLabel: "more deals closed",
    description: "Companies using enriched data close 23% more deals. Without automatic enrichment, you're leaving revenue on the table.",
  },
];

export default function ProblemSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="problem" className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Your Sales Team is{" "}
            <span className="gradient-text">Flying Blind</span>
          </h2>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className={`hover-lift rounded-xl border-l-4 border-l-cyan bg-card p-6 shadow-sm transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <p.icon className="mb-4 h-8 w-8 text-cyan" />
              <h3 className="mb-2 text-lg font-bold text-foreground">{p.title}</h3>
              <p className="mb-3 text-3xl font-extrabold text-primary">{p.stat}</p>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-cyan">{p.statLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
            </div>
          ))}
        </div>

        <p className={`mt-12 text-center text-lg font-medium text-muted-foreground transition-all duration-700 delay-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          Sound familiar?{" "}
          <a href="#solution" className="font-semibold text-cyan hover:underline">There's a better way →</a>
        </p>
      </div>
    </section>
  );
}
