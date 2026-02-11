const links = {
  Product: ["Features", "Integrations", "Pricing", "Changelog", "Documentation"],
  Company: ["About", "Blog", "Careers", "Press"],
  Resources: ["Help Center", "API Docs", "Community", "Status"],
  Legal: ["Privacy", "Terms", "Security", "GDPR"],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card py-14">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-1">
            <a href="#" className="text-xl font-extrabold tracking-tight">
              <span className="text-primary">F-</span>
              <span className="gradient-text">GTM</span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Unified lead scoring for modern GTM teams.</p>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="mb-3 text-sm font-bold text-foreground">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">© 2025 F-GTM. All rights reserved.</p>
          <div className="flex gap-4">
            {["Twitter", "LinkedIn", "GitHub"].map((s) => (
              <a key={s} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
