import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { BRAND } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const Schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  message: z.string().trim().min(5).max(1000),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Dheeraj Tagde" },
      { name: "description", content: "Reach Dheeraj Tagde and Socilet on WhatsApp, phone or email. Office in Bhopal, India." },
      { property: "og:title", content: "Contact" },
      { property: "og:description", content: "Get in touch with Dheeraj Tagde." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = Schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0].message);
      return;
    }
    const text = `Hi Dheeraj, I'm ${form.name} (${form.email}).\n\n${form.message}`;
    window.open(
      `${BRAND.contact.whatsappUrl}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
    toast.success("Opening WhatsApp…");
  }

  return (
    <div>
      <Section eyebrow="Contact" title="Let's talk">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <ContactRow
            icon={MessageCircle}
            label="WhatsApp"
            value={BRAND.contact.whatsapp}
            href={BRAND.contact.whatsappUrl}
          />
          <ContactRow
            icon={Mail}
            label="Email"
            value={BRAND.contact.email}
            href={`mailto:${BRAND.contact.email}`}
          />
          <ContactRow
            icon={Phone}
            label="Call"
            value={BRAND.contact.phone}
            href={BRAND.contact.phoneUrl}
          />
          {BRAND.contact.websites.map((w) => (
            <ContactRow key={w.url} icon={Globe} label="Website" value={w.label} href={w.url} />
          ))}
          <ContactRow
            icon={MapPin}
            label="Office"
            value={BRAND.contact.location}
            href={BRAND.contact.mapUrl}
          />
        </div>

        {BRAND.socials.length > 0 && <div className="mt-5 grid grid-cols-2 gap-2.5 sm:max-w-md">
          {BRAND.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="surface lift grid place-items-center px-2 py-3.5 text-sm font-bold tap-highlight-none"
            >
              {s.name}
            </a>
          ))}
        </div>}
      </Section>

      <Section title="Direct inquiry">
        <form onSubmit={submit} className="surface max-w-xl space-y-3 p-4 sm:p-6">
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
          <Textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="What's on your mind?"
            rows={4}
            className="resize-none"
          />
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

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="surface lift flex min-w-0 items-center gap-3 p-4 tap-highlight-none"
    >
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-on-brand shadow-glow">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm font-semibold break-words">{value}</div>
      </div>
    </a>
  );
}
