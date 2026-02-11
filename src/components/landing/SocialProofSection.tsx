import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCountUp } from "@/hooks/useCountUp";

const testimonials = [
  {
    quote: "F-GTM cut our lead qualification time by 70%. Our reps now focus on deals that actually close.",
    name: "Marcus Rodriguez",
    title: "VP Sales",
    company: "ScaleFlow",
  },
  {
    quote: "We finally have product usage data in our CRM. The lead scores are incredibly accurate.",
    name: "Emily Park",
    title: "Head of Growth",
    company: "DataBridge",
  },
  {
    quote: "Setup took 10 minutes. Within a day, our team was prioritizing leads we'd have missed entirely.",
    name: "James Chen",
    title: "Founder & CEO",
    company: "Meridian AI",
  },
];

const metrics = [
  { value: 500, suffix: "+", label: "Teams" },
  { value: 10, suffix: "M+", label: "Events / Day" },
  { value: 98, suffix: "%", label: "Satisfaction" },
];

function MetricCounter({ value, suffix, label, trigger }: { value: number; suffix: string; label: string; trigger: boolean }) {
  const count = useCountUp(value, 2000, 0, trigger);
  return (
    <div className="text-center">
      <p className="text-3xl font-extrabold text-primary md:text-4xl">{count}{suffix}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export default function SocialProofSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3 mb-16">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`hover-lift rounded-xl bg-card border border-border p-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground italic">"{t.quote}"</p>
              <div>
                <p className="text-sm font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.title}, {t.company}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`mx-auto flex max-w-2xl items-center justify-around rounded-xl gradient-primary p-8 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          {metrics.map((m) => (
            <MetricCounter key={m.label} {...m} trigger={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
