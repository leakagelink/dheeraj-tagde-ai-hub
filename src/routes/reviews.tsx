import { createFileRoute } from "@tanstack/react-router";
import { TESTIMONIALS } from "@/lib/data";
import { Section } from "@/components/section";
import { PlayCircle, Quote, Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Client Reviews — Dheeraj Tagde" },
      { name: "description", content: "Real reviews and video testimonials from past clients." },
      { property: "og:title", content: "Client Reviews" },
      { property: "og:description", content: "Reviews and testimonials." },
    ],
  }),
  component: Reviews,
});

function Reviews() {
  const videos = TESTIMONIALS.filter((t) => t.type === "video");
  const texts = TESTIMONIALS.filter((t) => t.type === "text");
  const avg = (
    TESTIMONIALS.reduce((a, t) => a + t.rating, 0) / TESTIMONIALS.length
  ).toFixed(1);

  return (
    <div>
      <Section eyebrow="Client Reviews" title="What people say about working with me">
        <div className="surface mb-5 flex items-center justify-between p-4">
          <div>
            <div className="text-2xl font-bold">{avg}<span className="text-base text-muted-foreground">/5</span></div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Average rating · {TESTIMONIALS.length} reviews
            </div>
          </div>
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-primary text-primary" />
            ))}
          </div>
        </div>

        {videos.length > 0 && (
          <div className="mb-6">
            <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Video testimonials
            </h3>
            <div className="grid gap-3">
              {videos.map((v) => (
                <div key={v.id} className="surface overflow-hidden">
                  <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary">
                    <div className="absolute inset-0 grid place-items-center">
                      <PlayCircle className="h-14 w-14 text-primary" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm leading-relaxed">"{v.quote}"</p>
                    <div className="mt-3 text-xs font-semibold">
                      {v.name} <span className="text-muted-foreground font-normal">· {v.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Written reviews
        </h3>
        <div className="grid gap-3">
          {texts.map((t) => (
            <div key={t.id} className="surface p-4">
              <Quote className="h-5 w-5 text-primary/40" />
              <p className="mt-2 text-sm leading-relaxed">"{t.quote}"</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{t.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{t.role}</div>
                </div>
                <div className="flex">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
