import { Check, Clock, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const trustBullets = [
  { icon: Clock, text: "5-minute setup" },
  { icon: Zap, text: "Results in 1 hour" },
  { icon: TrendingUp, text: "30% higher close rates" },
];

function LeadScoreCard() {
  return (
    <div className="relative rounded-2xl border border-border bg-card p-6 shadow-xl animate-float">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Lead Score</p>
          <h4 className="text-lg font-bold text-foreground">Sarah Chen</h4>
          <p className="text-sm text-muted-foreground">VP Engineering, Acme Corp</p>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-primary">
          <span className="text-2xl font-extrabold text-primary-foreground">92</span>
        </div>
      </div>
      <div className="space-y-3">
        {[
          { label: "Product Activity", value: 88, color: "bg-cyan" },
          { label: "Engagement", value: 75, color: "bg-success" },
          { label: "ICP Fit", value: 95, color: "bg-primary" },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">{bar.label}</span>
              <span className="text-foreground">{bar.value}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className={`h-full rounded-full ${bar.color} transition-all duration-1000`} style={{ width: `${bar.value}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2">
        <Check className="h-4 w-4 text-success" />
        <span className="text-xs font-medium text-success">Hot Lead — Ready for outreach</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      {/* BG decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-cyan/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left */}
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            Now in Public Beta
          </div>
          <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            Stop Chasing Cold Leads.{" "}
            <span className="gradient-text">Start Closing Hot Ones.</span>
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
            F-GTM unifies your product, marketing, and sales data into a single lead score — so your team focuses on deals that actually close.
          </p>
          <div className="mb-8 flex flex-wrap gap-3">
            <Button size="lg" className="gradient-primary text-primary-foreground border-0 px-8 text-base font-semibold hover:opacity-90 hover:scale-105 transition-transform">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="px-8 text-base font-semibold">
              See Live Demo
            </Button>
          </div>
          <div className="flex flex-wrap gap-6">
            {trustBullets.map((b) => (
              <div key={b.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                <b.icon className="h-4 w-4 text-cyan" />
                {b.text}
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center lg:justify-end">
          <LeadScoreCard />
        </div>
      </div>

      {/* Logo wall */}
      <div className="container mt-16 border-t border-border pt-10">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">Trusted by fast-growing teams</p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-40">
          {["Vercel", "Linear", "Notion", "Stripe", "Segment", "Datadog"].map((name) => (
            <span key={name} className="text-lg font-bold tracking-tight text-foreground">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
