import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import { Card, CardContent } from "@/components/ui/card";

const items = [
  { src: p1, title: "Black & Gold Identity", category: "Branding" },
  { src: p2, title: "Monogram Exploration", category: "Logos" },
  { src: p3, title: "Campaign Poster", category: "Marketing" },
];

export default function PortfolioGrid() {
  return (
    <section className="container mx-auto py-12">
      <div className="mb-8">
        <h2 className="font-display text-3xl md:text-4xl">Selected Work</h2>
        <p className="mt-2 text-muted-foreground">Branding, logos, and design systems built to lead.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <Card key={it.title} className="group overflow-hidden border bg-card">
            <CardContent className="p-0">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={it.src} alt={`${it.title} – ${it.category} by KING`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <div className="text-sm text-muted-foreground">{it.category}</div>
                <div className="mt-1 font-medium">{it.title}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
