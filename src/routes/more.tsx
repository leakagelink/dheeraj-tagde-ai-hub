import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { tile } from "@/lib/tints";
import { Briefcase, Building2, FileText, Folder, MessageCircle, Sparkles, Star, Mail, ShieldCheck, ScrollText } from "lucide-react";

const ITEMS = [
  { to: "/socilet", label: "About Socilet", desc: "My agency · ₹0 advance", icon: Building2 },
  { to: "/portfolio", label: "Portfolio", desc: "Selected work", icon: Folder },
  { to: "/reviews", label: "Client Reviews", desc: "What clients say", icon: Star },
  { to: "/services", label: "Services", desc: "Hire me", icon: Briefcase },
  { to: "/resources", label: "Resources", desc: "Guides from Socilet", icon: FileText },
  { to: "/tools", label: "AI Tools Hub", desc: "8 generators", icon: Sparkles },
  { to: "/chat", label: "AI Consultant", desc: "Ask me anything", icon: MessageCircle },
  { to: "/contact", label: "Contact", desc: "WhatsApp · Email", icon: Mail },
  { to: "/privacy", label: "Privacy Policy", desc: "Your data", icon: ShieldCheck },
  { to: "/terms", label: "Terms of Use", desc: "Rules & AI notice", icon: ScrollText },
] as const;

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "More — Dheeraj Tagde" },
      { name: "description", content: "All sections of the Dheeraj Tagde app." },
      { property: "og:title", content: "More" },
      { property: "og:description", content: "Browse every section." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: More,
});

function More() {
  return (
    <div>
      <Section eyebrow="Browse" title="Everything in one place">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <Link
                key={it.to}
                to={it.to}
                className="surface lift flex h-full flex-col gap-3 p-4 tap-highlight-none"
              >
                <div className={`grid h-12 w-12 place-items-center rounded-2xl ${tile(i)}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold leading-tight">{it.label}</div>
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
