import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SERVICES } from "@/lib/data";
import { SEO_PACKAGES } from "@/lib/socilet";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BRAND } from "@/lib/brand";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const InquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().email("Valid email required").max(160),
  message: z.string().trim().min(10, "Tell me a bit more").max(1000),
});

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Dheeraj Tagde" },
      { name: "description", content: "Websites, mobile apps, AI solutions, Laravel & PHP, SEO and digital marketing — all with zero advance payment." },
      { property: "og:title", content: "Services" },
      { property: "og:description", content: "What I build for clients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Services,
});

function Services() {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = InquirySchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    const service = SERVICES.find((s) => s.id === serviceId);
    const text = `Hi Dheeraj, I'm ${form.name} (${form.email}).\nInterested in: ${service?.title}\n\n${form.message}`;
    const url = `${BRAND.contact.whatsappUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    toast.success("Opening WhatsApp…");
  }

  return (
    <div>
      <Section eyebrow="Services" title="Pick what you need">
        <div className="mb-4 rounded-[1.25rem] bg-brand-gradient p-4 text-sm text-on-brand shadow-glow sm:p-5">
          <div className="font-display text-base font-bold">₹0 advance on every project</div>
          <p className="mt-1 text-xs text-on-brand/85 sm:text-sm">
            Socilet builds first. You review the finished work and pay only after you approve it.
          </p>
        </div>
        <div className="grid items-stretch gap-3 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              onClick={() => setServiceId(s.id)}
              className={`surface flex h-full w-full flex-col p-4 text-left transition sm:p-5 tap-highlight-none ${
                serviceId === s.id ? "ring-2 ring-primary shadow-elevated" : "lift"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold leading-snug">{s.title}</div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.description}</p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {s.startingAt ? "From" : "Price"}
                  </div>
                  <div className="font-bold text-primary">{s.startingAt ?? "On quote"}</div>
                </div>
              </div>
              <ul className="mt-3 grid gap-1.5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs text-foreground/80">
                    <Check className="h-3.5 w-3.5 text-primary" /> {d}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </Section>

      <Section title="SEO backlink packages">
        <div className="grid items-stretch gap-3 md:grid-cols-3">
          {SEO_PACKAGES.map((p) => (
            <div key={p.id} className={`surface p-4 ${p.popular ? "ring-2 ring-primary" : ""}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold leading-snug">
                    {p.name}
                    {p.popular && (
                      <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {p.links} · {p.delivery} delivery
                  </p>
                </div>
                <div className="shrink-0 font-bold text-primary">{p.price}</div>
              </div>
              <ul className="mt-3 grid gap-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-foreground/80">
                    <Check className="h-3.5 w-3.5 text-primary" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Send an inquiry">
        <form onSubmit={submit} className="surface max-w-xl space-y-3 p-4 sm:p-6">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Name</label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Email</label>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Project details</label>
            <Textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              placeholder="What are you trying to build?"
              className="mt-1 resize-none"
            />
          </div>
          <Button type="submit" className="h-12 w-full rounded-2xl font-bold">
            Send via WhatsApp
          </Button>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Sending opens WhatsApp with your message. Nothing is stored in this app. See the{" "}
            <Link to="/privacy" className="font-semibold text-primary underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </Section>
    </div>
  );
}
