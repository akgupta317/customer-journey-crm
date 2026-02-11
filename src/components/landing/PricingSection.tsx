import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const tiers = [
  {
    name: "Starter",
    price: "$299",
    period: "/mo",
    description: "For small teams getting started with unified lead scoring.",
    features: ["Up to 5 data sources", "1,000 leads/month", "Basic lead scoring", "Email support", "1 user seat"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$799",
    period: "/mo",
    description: "For growing teams that need advanced scoring and automation.",
    features: ["Unlimited data sources", "10,000 leads/month", "AI-powered scoring", "Real-time alerts", "Custom dashboards", "Slack & CRM integrations", "5 user seats", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with complex data and compliance needs.",
    features: ["Everything in Pro", "Unlimited leads", "Custom AI models", "SSO & SAML", "Dedicated CSM", "SLA guarantee", "Unlimited seats", "On-prem option"],
    highlighted: false,
  },
];

export default function PricingSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="pricing" className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-4 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Simple, Transparent{" "}
            <span className="gradient-text">Pricing</span>
          </h2>
        </div>
        <p className={`mx-auto mb-14 max-w-md text-center text-muted-foreground transition-all duration-700 delay-100 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          Start free for 14 days. No credit card required.
        </p>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {tiers.map((t, i) => (
            <div
              key={t.name}
              className={`hover-lift relative rounded-xl border p-8 transition-all duration-700 ${
                t.highlighted
                  ? "border-cyan bg-card shadow-lg glow-cyan scale-[1.02]"
                  : "border-border bg-card"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {t.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-primary px-4 py-1 text-xs font-bold text-primary-foreground">Most Popular</span>
              )}
              <h3 className="mb-2 text-xl font-bold text-foreground">{t.name}</h3>
              <div className="mb-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-primary">{t.price}</span>
                <span className="text-sm text-muted-foreground">{t.period}</span>
              </div>
              <p className="mb-6 text-sm text-muted-foreground">{t.description}</p>
              <Button
                className={`mb-6 w-full ${t.highlighted ? "gradient-primary text-primary-foreground border-0 hover:opacity-90" : ""}`}
                variant={t.highlighted ? "default" : "outline"}
              >
                {t.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
              </Button>
              <ul className="space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 shrink-0 text-cyan" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
