import { createFileRoute } from "@tanstack/react-router";
import { TESTIMONIALS, VIDEO_REVIEWS } from "@/lib/data";
import { Section } from "@/components/section";
import { VideoReviews } from "@/components/video-reviews";
import { Quote } from "lucide-react";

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
          <VideoReviews videos={VIDEO_REVIEWS} />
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
