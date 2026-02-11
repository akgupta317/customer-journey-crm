import { Puzzle, Brain, BarChart3, MessageSquare, Bell, Star, Workflow, GitBranch } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  { icon: Puzzle, title: "Universal Integration", description: "Connect any tool with pre-built connectors or custom webhooks." },
  { icon: Brain, title: "AI Entity Resolution", description: "Automatically match and merge contacts across all your systems." },
  { icon: BarChart3, title: "Custom Dashboards", description: "Build the views you need without writing SQL or code." },
  { icon: MessageSquare, title: "Natural Language Queries", description: 'Ask questions like "Show me hot leads from Segment this week."' },
  { icon: Bell, title: "Real-Time Alerts", description: "Get notified instantly when a lead hits your scoring threshold." },
  { icon: Star, title: "Lead Scoring", description: "Multi-signal scoring that combines product, marketing, and sales data." },
  { icon: Workflow, title: "Automated Workflows", description: "Trigger actions in your CRM, Slack, or email based on lead scores." },
  { icon: GitBranch, title: "Attribution Tracking", description: "See which channels and touchpoints actually drive conversions." },
];

export default function FeaturesGrid() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="features" className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Everything You Need to{" "}
            <span className="gradient-text">Scale Smarter</span>
          </h2>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`hover-lift group rounded-xl bg-card border border-border p-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:gradient-primary group-hover:text-primary-foreground transition-all">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-sm font-bold text-foreground">{f.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
