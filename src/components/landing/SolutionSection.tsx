import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const dataSources = [
  { name: "HubSpot", category: "Marketing", angle: 0 },
  { name: "Segment", category: "Product", angle: 45 },
  { name: "Stripe", category: "Sales", angle: 90 },
  { name: "Clearbit", category: "Enrichment", angle: 135 },
  { name: "Mixpanel", category: "Product", angle: 180 },
  { name: "Salesforce", category: "Sales", angle: 225 },
  { name: "GA4", category: "Marketing", angle: 270 },
  { name: "Product DB", category: "Product", angle: 315 },
];

const categories = [
  { title: "Marketing", items: ["HubSpot", "Google Analytics", "Mailchimp"], color: "bg-cyan" },
  { title: "Product", items: ["Segment", "Mixpanel", "Product DB"], color: "bg-success" },
  { title: "Sales", items: ["Salesforce", "Stripe", "Gong"], color: "bg-primary" },
  { title: "Enrichment", items: ["Clearbit", "ZoomInfo", "Apollo"], color: "bg-cyan-light" },
];

function HubAndSpoke({ isVisible }: { isVisible: boolean }) {
  const radius = 140;
  const cx = 200;
  const cy = 200;

  return (
    <div className="relative mx-auto w-full max-w-[420px] aspect-square">
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
        {dataSources.map((s, i) => {
          const rad = (s.angle * Math.PI) / 180;
          const x = cx + radius * Math.cos(rad);
          const y = cy + radius * Math.sin(rad);
          return (
            <line
              key={s.name}
              x1={cx} y1={cy} x2={x} y2={y}
              stroke="hsl(189 100% 50%)"
              strokeWidth="1.5"
              strokeDasharray="6 4"
              className={`transition-all duration-1000 ${isVisible ? "opacity-60" : "opacity-0"}`}
              style={{ transitionDelay: `${i * 100}ms`, animation: isVisible ? "dash-flow 1.5s linear infinite" : "none" }}
            />
          );
        })}
      </svg>

      {/* Center */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 items-center justify-center rounded-full gradient-primary shadow-lg glow-cyan z-10">
        <span className="text-sm font-extrabold text-primary-foreground">F-GTM</span>
      </div>

      {/* Nodes */}
      {dataSources.map((s, i) => {
        const rad = (s.angle * Math.PI) / 180;
        const x = 50 + (radius / 200) * 50 * Math.cos(rad);
        const y = 50 + (radius / 200) * 50 * Math.sin(rad);
        return (
          <div
            key={s.name}
            className={`absolute flex h-12 w-12 items-center justify-center rounded-lg bg-card border border-border shadow-md text-[10px] font-bold text-foreground transition-all duration-700 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
            style={{
              left: `${x}%`, top: `${y}%`,
              transform: `translate(-50%, -50%)${isVisible ? "" : " scale(0.5)"}`,
              transitionDelay: `${i * 80}ms`,
            }}
          >
            {s.name}
          </div>
        );
      })}
    </div>
  );
}

export default function SolutionSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="solution" className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            One Score. Complete Context.{" "}
            <span className="gradient-text">Every Lead.</span>
          </h2>
          <p className={`mt-4 text-lg text-muted-foreground transition-all duration-700 delay-200 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            F-GTM connects all your data sources into a single, unified view — so you always know which leads deserve attention.
          </p>
        </div>

        {/* Hub and spoke */}
        <div className={`mb-16 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <HubAndSpoke isVisible={isVisible} />
        </div>

        {/* Category grid */}
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <div
              key={c.title}
              className={`hover-lift rounded-xl bg-card border border-border p-5 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${400 + i * 100}ms` }}
            >
              <div className={`mb-3 h-1.5 w-10 rounded-full ${c.color}`} />
              <h4 className="mb-2 text-sm font-bold text-foreground">{c.title}</h4>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {c.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
