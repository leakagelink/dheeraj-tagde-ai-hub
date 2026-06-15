import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SERVICES } from "@/lib/data";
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
      { name: "description", content: "AI automation, custom AI tools, websites, mobile apps and more." },
      { property: "og:title", content: "Services" },
      { property: "og:description", content: "What I build for clients." },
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
        <div className="grid gap-3">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              onClick={() => setServiceId(s.id)}
              className={`surface w-full p-4 text-left transition tap-highlight-none ${
                serviceId === s.id ? "ring-2 ring-primary" : "hover:shadow-elevated"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold leading-snug">{s.title}</div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.description}</p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    From
                  </div>
                  <div className="font-bold text-primary">{s.startingAt}</div>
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

      <Section title="Send an inquiry">
        <form onSubmit={submit} className="surface space-y-3 p-4">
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
          <Button type="submit" className="h-11 w-full rounded-xl">
            Send via WhatsApp
          </Button>
        </form>
      </Section>
    </div>
  );
}
