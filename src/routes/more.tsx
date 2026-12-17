import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { Briefcase, Building2, FileText, Folder, MessageCircle, Sparkles, Star, Wrench } from "lucide-react";

const ITEMS = [
  { to: "/socilet", label: "About Socilet", desc: "My agency · ₹0 advance", icon: Building2 },
  { to: "/portfolio", label: "Portfolio", desc: "Selected work", icon: Folder },
  { to: "/reviews", label: "Client Reviews", desc: "What clients say", icon: Star },
  { to: "/services", label: "Services", desc: "Hire me", icon: Briefcase },
  { to: "/resources", label: "Resources", desc: "Free downloads", icon: FileText },
  { to: "/tools", label: "AI Tools Hub", desc: "8 generators", icon: Sparkles },
  { to: "/chat", label: "AI Consultant", desc: "Ask me anything", icon: MessageCircle },
  { to: "/contact", label: "Contact", desc: "WhatsApp · Email", icon: Wrench },
] as const;

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "More — Dheeraj Tagde" },
      { name: "description", content: "All sections of the Dheeraj Tagde app." },
      { property: "og:title", content: "More" },
      { property: "og:description", content: "Browse every section." },
    ],
  }),
  component: More,
});

function More() {
  return (
    <div>
      <Section eyebrow="Browse" title="Everything in one place">
        <div className="grid grid-cols-2 gap-3">
          {ITEMS.map((it) => {
            const Icon = it.icon;
            return (
              <Link
                key={it.to}
                to={it.to}
                className="surface flex flex-col gap-2 p-4 transition hover:shadow-elevated tap-highlight-none"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold leading-tight">{it.label}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{it.desc}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
