import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function ROICalculator() {
  const { ref, isVisible } = useScrollAnimation();
  const [reps, setReps] = useState(10);
  const [dealSize, setDealSize] = useState(25000);
  const [closeRate, setCloseRate] = useState(20);
  const [leadsPerMonth, setLeadsPerMonth] = useState(500);

  const currentRevenue = reps * leadsPerMonth * (closeRate / 100) * dealSize / 12;
  const improvedRevenue = reps * leadsPerMonth * ((closeRate * 1.3) / 100) * dealSize / 12;
  const uplift = improvedRevenue - currentRevenue;
  const roi = Math.round((uplift * 12) / (799 * 12) * 100);

  return (
    <section className="py-20 md:py-28">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Calculate Your{" "}
            <span className="gradient-text">ROI</span>
          </h2>
        </div>

        <div className={`mx-auto max-w-4xl grid gap-8 lg:grid-cols-2 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {/* Sliders */}
          <div className="space-y-8 rounded-xl bg-card border border-border p-8">
            {[
              { label: "Sales Reps", value: reps, set: setReps, min: 1, max: 50, format: (v: number) => v },
              { label: "Avg Deal Size", value: dealSize, set: setDealSize, min: 1000, max: 100000, step: 1000, format: (v: number) => `$${v.toLocaleString()}` },
              { label: "Current Close Rate", value: closeRate, set: setCloseRate, min: 5, max: 50, format: (v: number) => `${v}%` },
              { label: "Leads / Month", value: leadsPerMonth, set: setLeadsPerMonth, min: 50, max: 5000, step: 50, format: (v: number) => v.toLocaleString() },
            ].map((s) => (
              <div key={s.label}>
                <div className="mb-3 flex justify-between text-sm">
                  <span className="font-medium text-foreground">{s.label}</span>
                  <span className="font-bold text-primary">{s.format(s.value)}</span>
                </div>
                <Slider
                  value={[s.value]}
                  onValueChange={([v]) => s.set(v)}
                  min={s.min}
                  max={s.max}
                  step={s.step || 1}
                  className="[&_[role=slider]]:border-cyan [&_[role=slider]]:bg-card [&_.bg-primary]:gradient-primary"
                />
              </div>
            ))}
          </div>

          {/* Results */}
          <div className="flex flex-col justify-center rounded-xl gradient-primary p-8 text-primary-foreground">
            <p className="mb-1 text-sm font-medium opacity-80">Projected Monthly Revenue Uplift</p>
            <p className="mb-6 text-4xl font-extrabold">${Math.round(uplift).toLocaleString()}</p>
            <p className="mb-1 text-sm font-medium opacity-80">Annual Additional Revenue</p>
            <p className="mb-6 text-3xl font-bold">${Math.round(uplift * 12).toLocaleString()}</p>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-sm font-medium opacity-80">Estimated ROI</p>
              <p className="text-3xl font-extrabold">{roi.toLocaleString()}%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
