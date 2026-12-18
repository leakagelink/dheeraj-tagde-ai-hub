import { useState } from "react";
import { Play } from "lucide-react";
import type { VideoReview } from "@/lib/data";

// Home uses swipeable cards; the full reviews page uses a grid. A review plays inside the app:
// tapping a card swaps its thumbnail for the player, one video at a time.
export function VideoReviews({ videos, carousel = false }: { videos: VideoReview[]; carousel?: boolean }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <ul className={carousel
      ? "-mx-4 flex snap-x scroll-px-4 items-start gap-3 overflow-x-auto px-4 pb-4 pt-1 no-scrollbar sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 xl:grid-cols-5"
      : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
      {videos.map((v) => {
        const active = activeId === v.id;
        return (
          <li key={v.id} data-testid={`video-review-${v.id}`} className={carousel ? "surface w-64 shrink-0 snap-start overflow-hidden lg:w-auto" : "surface overflow-hidden"}>
            {active ? (
              <div className="bg-foreground">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0`}
                  title={`Client review: ${v.title}`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className={
                    v.portrait
                      ? "mx-auto block aspect-[9/16] max-h-[70vh] w-full max-w-sm"
                      : "block aspect-video w-full"
                  }
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setActiveId(v.id)}
                aria-label={`Play client review: ${v.title}`}
                className="group relative block aspect-video w-full bg-secondary tap-highlight-none"
              >
                <img
                  src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 grid place-items-center bg-foreground/25">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-gradient text-on-brand shadow-glow transition group-hover:scale-110 group-active:scale-95">
                    <Play className="h-6 w-6 translate-x-0.5 fill-current" />
                  </span>
                </span>
              </button>
            )}
            <div className="p-3.5 text-sm font-bold leading-snug">{v.title}</div>
          </li>
        );
      })}
    </ul>
  );
}
