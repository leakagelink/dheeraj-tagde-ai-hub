import { createFileRoute } from "@tanstack/react-router";
import { TESTIMONIALS, VIDEO_REVIEWS } from "@/lib/data";
import { Section } from "@/components/section";
import { PlayCircle, Quote } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Client Reviews — Dheeraj Tagde" },
      {
        name: "description",
        content: "Written reviews and video testimonials from Socilet clients in India, USA, UK, Canada and Australia.",
      },
      { property: "og:title", content: "Client Reviews — Dheeraj Tagde" },
      { property: "og:description", content: "Reviews and video testimonials from Socilet clients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Reviews,
});

function Reviews() {
  return (
    <div>
      <Section eyebrow="Client Reviews" title="What clients say">
        <div className="mb-6">
          <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Video testimonials
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEO_REVIEWS.map((v) => (
              <a
                key={v.id}
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noreferrer"
                className="surface lift block overflow-hidden tap-highlight-none"
              >
                <div className="relative aspect-video bg-secondary">
                  <img
                    src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                    alt={`Client review: ${v.title}`}
                    loading="lazy"
                    width={480}
                    height={360}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 grid place-items-center bg-black/25">
                    <PlayCircle className="h-14 w-14 text-white" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="p-3.5 text-sm font-semibold">{v.title}</div>
              </a>
            ))}
          </div>
        </div>

        <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Written reviews
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="surface p-4 sm:p-5">
              <Quote className="h-5 w-5 text-primary/40" />
              <p className="mt-2 text-sm leading-relaxed">"{t.quote}"</p>
              <div className="mt-3 min-w-0">
                <div className="truncate text-sm font-semibold">{t.name}</div>
                <div className="truncate text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
