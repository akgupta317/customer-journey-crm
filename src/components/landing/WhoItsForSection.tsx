import { Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const personas = [
  {
    id: "founders",
    label: "Founders",
    benefits: [
      "See your entire pipeline in one dashboard",
      "Know which channels actually drive revenue",
      "Make data-driven decisions without an analyst",
      "Scale your GTM motion with confidence",
    ],
    description: "Stop guessing which leads matter. F-GTM gives you founder-level visibility into your pipeline — from first touch to closed deal.",
  },
  {
    id: "sales",
    label: "Sales Teams",
    benefits: [
      "Prioritize leads based on actual buying signals",
      "See product usage data alongside CRM info",
      "Get real-time alerts when leads are hot",
      "Close 30% more deals with enriched context",
    ],
    description: "Your reps stop wasting time on cold leads. Every morning, they see exactly who to call and why — backed by product and engagement data.",
  },
  {
    id: "cs",
    label: "Customer Success",
    benefits: [
      "Predict churn before it happens",
      "Identify upsell opportunities automatically",
      "Track product adoption across accounts",
      "Align with sales on expansion revenue",
    ],
    description: "Spot at-risk accounts early and surface expansion opportunities — all from the same unified data platform your sales team uses.",
  },
  {
    id: "gtm",
    label: "GTM Leaders",
    benefits: [
      "Unify marketing, sales, and product data",
      "Build custom scoring models without code",
      "Measure attribution across the full funnel",
      "Align your entire go-to-market team",
    ],
    description: "Finally, one platform that gives your entire GTM org a shared source of truth — no more silos, spreadsheets, or broken dashboards.",
  },
];

export default function WhoItsForSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Built for <span className="gradient-text">Your Role</span>
          </h2>
        </div>

        <Tabs defaultValue="founders" className={`mx-auto max-w-3xl transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <TabsList className="mb-8 flex w-full justify-center bg-card border border-border">
            {personas.map((p) => (
              <TabsTrigger key={p.id} value={p.id} className="flex-1 data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground">{p.label}</TabsTrigger>
            ))}
          </TabsList>

          {personas.map((p) => (
            <TabsContent key={p.id} value={p.id}>
              <div className="rounded-xl bg-card border border-border p-8">
                <p className="mb-6 text-muted-foreground leading-relaxed">{p.description}</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {p.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                      <span className="text-sm font-medium text-foreground">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
