import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import { Section } from "@/components/section";
import { ExternalLink, Globe2, Smartphone } from "lucide-react";
import dsaVideo from "@/assets/demos/dsa-loan.mp4.asset.json";
import dsaPoster from "@/assets/demos/dsa-loan.jpg.asset.json";
import dsaProVideo from "@/assets/demos/dsa-loan-pro.mp4.asset.json";
import dsaProPoster from "@/assets/demos/dsa-loan-pro.jpg.asset.json";
import groceryVideo from "@/assets/demos/grocery-delivery.mp4.asset.json";
import groceryPoster from "@/assets/demos/grocery-delivery.jpg.asset.json";
import stockVideo from "@/assets/demos/stock-market-learning.mp4.asset.json";
import stockPoster from "@/assets/demos/stock-market-learning.jpg.asset.json";

const DEMOS = [
  { id: "dsa-loan", title: "DSA Loan App", detail: "Mobile app walkthrough", duration: "4:38", video: dsaVideo.url, poster: dsaPoster.url },
  { id: "dsa-loan-pro", title: "DSA Loan App Pro", detail: "Pro version walkthrough", duration: "2:24", video: dsaProVideo.url, poster: dsaProPoster.url },
  { id: "grocery-delivery", title: "Grocery Delivery App", detail: "Customer · Rider · Vendor", duration: "6:42", video: groceryVideo.url, poster: groceryPoster.url },
  { id: "stock-market-learning", title: "Stock Market Learning App", detail: "Courses · Live Classes · Webinars", duration: "2:34", video: stockVideo.url, poster: stockPoster.url },
];

const FILTERS = ["All", "Mobile App", "Software", "Website", "AI Project", "Automation"] as const;

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Dheeraj Tagde" },
      { name: "description", content: "Watch mobile app demos and explore apps, business software, websites and AI projects by Dheeraj Tagde and Socilet." },
      { property: "og:title", content: "Portfolio & Mobile App Demos — Dheeraj Tagde" },
      { property: "og:description", content: "Watch DSA Loan, Grocery Delivery and Stock Market Learning app demos, and explore selected work by Dheeraj Tagde." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const items: Project[] = f === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === f);

  return (
    <div>
      <Section eyebrow="Watch the apps in action" title="Mobile App Demos">
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          Explore four app walkthroughs. Tap play to watch a demo right here.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEMOS.map((demo) => (
            <article key={demo.id} className="surface min-w-0 overflow-hidden shadow-soft">
              <video
                data-testid={`demo-${demo.id}`}
                aria-label={`${demo.title} demo video`}
                controls
                playsInline
                preload="none"
                poster={demo.poster}
                src={demo.video}
                width={540}
                height={1200}
                className="h-[360px] w-full bg-secondary object-contain sm:h-[400px]"
              >
                Your browser does not support video playback. <a href={demo.video}>Open demo video</a>.
              </video>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="break-words text-sm font-semibold">{demo.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{demo.detail}</p>
                </div>
                <span className="rounded-full bg-secondary px-2 py-1 text-xs font-medium tabular-nums text-secondary-foreground">{demo.duration}</span>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Portfolio" title="Selected work">
        <div className="-mx-4 mb-4 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:px-0">
          <div className="flex gap-2 sm:flex-wrap">
            {FILTERS.map((c) => (
              <button
                key={c}
                onClick={() => setF(c)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition tap-highlight-none ${
                  f === c
                    ? "border-transparent bg-brand-gradient text-on-brand shadow-glow"
                    : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((p) => (
            <article key={p.id} className="surface lift flex min-w-0 flex-col p-4 sm:p-5">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                {p.icon ? (
                  <img
                    src={p.icon}
                    alt={`${p.title} app icon`}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-2xl bg-secondary object-cover ring-1 ring-border sm:h-16 sm:w-16"
                  />
                ) : (
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary sm:h-16 sm:w-16">
                    {p.category === "Mobile App" ? <Smartphone className="h-6 w-6" /> : <Globe2 className="h-6 w-6" />}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {p.category}
                  </div>
                  <h3 className="mt-1 break-words text-[15px] font-semibold leading-snug">{p.title}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
              {p.tech.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>}
              {p.result && (
                <div className="mt-3 rounded-lg bg-primary/5 px-3 py-2 text-xs font-medium text-primary">
                  {p.result}
                </div>
              )}
              {p.url && (
                <div className="mt-auto pt-4">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-brand-gradient px-3.5 py-2 text-xs font-bold text-on-brand shadow-glow transition hover:brightness-110 tap-highlight-none"
                  >
                    {p.url.includes("play.google.com") ? "Get it on Google Play" : p.url.includes("socilet.in") ? "Read case study" : "Visit website"}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
