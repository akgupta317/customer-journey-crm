import { Check, X } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const rows = [
  { feature: "Unified Lead Scoring", fgtm: true, diy: false, bi: false },
  { feature: "Product Data Integration", fgtm: true, diy: false, bi: false },
  { feature: "AI Entity Resolution", fgtm: true, diy: false, bi: false },
  { feature: "5-Minute Setup", fgtm: true, diy: false, bi: false },
  { feature: "Real-Time Alerts", fgtm: true, diy: false, bi: true },
  { feature: "No Engineering Required", fgtm: true, diy: false, bi: false },
  { feature: "Natural Language Queries", fgtm: true, diy: false, bi: true },
  { feature: "Custom Dashboards", fgtm: true, diy: true, bi: true },
];

function Checkmark() { return <Check className="mx-auto h-5 w-5 text-success" />; }
function Cross() { return <X className="mx-auto h-5 w-5 text-muted-foreground/40" />; }

export default function ComparisonTable() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className={`text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Why Teams Choose{" "}
            <span className="gradient-text">F-GTM</span>
          </h2>
        </div>

        <div className={`mx-auto max-w-3xl rounded-xl bg-card border border-border overflow-hidden transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="w-[40%]">Feature</TableHead>
                <TableHead className="text-center font-bold text-primary">F-GTM</TableHead>
                <TableHead className="text-center">DIY Dashboards</TableHead>
                <TableHead className="text-center">Traditional BI</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.feature} className="border-border">
                  <TableCell className="font-medium text-foreground text-sm">{r.feature}</TableCell>
                  <TableCell>{r.fgtm ? <Checkmark /> : <Cross />}</TableCell>
                  <TableCell>{r.diy ? <Checkmark /> : <Cross />}</TableCell>
                  <TableCell>{r.bi ? <Checkmark /> : <Cross />}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
