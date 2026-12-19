import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { LegalPage, LegalSection } from "@/components/legal";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Dheeraj Tagde" },
      {
        name: "description",
        content:
          "What the Dheeraj Tagde app collects, what stays on your device, and which services receive data.",
      },
      { property: "og:title", content: "Privacy Policy — Dheeraj Tagde" },
      {
        property: "og:description",
        content: "What this app collects, what stays on your device, and who receives data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function ext(href: string, label: string) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}

function Privacy() {
  function clearSaved() {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && (key.startsWith("dt.") || key === "theme")) keys.push(key);
    }
    for (const key of keys) window.localStorage.removeItem(key);
    toast.success("Saved data deleted from this device");
  }

  return (
    <LegalPage title="Privacy Policy" updated="19 December 2026">
      <LegalSection heading="Who we are">
        <p>
          This app is run by {BRAND.name}, Founder &amp; CEO of Socilet, {BRAND.contact.location}.
          For any privacy question, write to{" "}
          <a href={`mailto:${BRAND.contact.email}`}>{BRAND.contact.email}</a> or message{" "}
          {ext(BRAND.contact.whatsappUrl, `WhatsApp ${BRAND.contact.whatsapp}`)}.
        </p>
      </LegalSection>

      <LegalSection heading="No account needed">
        <p>
          You can use every part of this app without signing up. We don't ask for your location,
          camera, microphone, contacts or files.
        </p>
      </LegalSection>

      <LegalSection heading="Inquiry and contact forms">
        <p>
          The forms on Services and Contact ask for your name, email and message. This app does
          not store them. When you press send, WhatsApp opens with your message already written,
          and it reaches us only if you send it there. WhatsApp then handles it under{" "}
          {ext("https://www.whatsapp.com/legal/privacy-policy", "WhatsApp's privacy policy")}.
          Email and phone links open your own email or phone app.
        </p>
      </LegalSection>

      <LegalSection heading="AI tools and AI Consultant">
        <p>
          What you type into an AI tool or the AI Consultant is sent to our server and passed to
          our AI provider (Lovable AI, using a Google Gemini model) to write the answer. We don't
          keep a copy of it on our server. Please don't type personal, financial or confidential
          information there.
        </p>
        <p>
          Every AI answer has a Report button. It opens an email to us with that answer attached,
          and it is sent only if you send the email.
        </p>
      </LegalSection>

      <LegalSection heading="What is saved on your device">
        <p>
          Your chats, saved AI results, bookmarked articles and light or dark mode choice are
          saved only in this app's storage on your device. They are not sent to us.
        </p>
        <Button variant="outline" onClick={clearSaved} className="mt-1 h-11 rounded-xl">
          Delete my saved data
        </Button>
      </LegalSection>

      <LegalSection heading="Visit statistics">
        <p>
          Our hosting provider, Lovable, measures how the app is used. This uses no cookies,
          stores nothing on your device, doesn't keep IP addresses and doesn't identify you.
          Lovable collects this data for us.{" "}
          {ext("https://lovable.dev/privacy", "Lovable's privacy policy")} explains how it
          handles it.
        </p>
        <p>
          It records the pages visited, where visitors came from, their country, browser,
          operating system and device type, how long they stay, how fast pages load, errors, and
          which buttons and links are tapped. Detailed data is kept for 90 days and daily
          summaries for a year.
        </p>
        <p>
          We record clicks and other actions for every visitor, unless your browser sends a Global
          Privacy Control signal. We count basic visit statistics for every visitor: pages
          visited, time on page, page speed and errors. This uses no cookies and doesn't identify
          you.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          Our hosting provider sets one strictly necessary cookie. It makes sure every page you
          load comes from the same version of the site. It holds no information about you and
          expires within 7 days.
        </p>
      </LegalSection>

      <LegalSection heading="Other services this app loads">
        <ul>
          <li>
            YouTube: client review thumbnails load from YouTube, and a review plays in YouTube's
            player inside the app. Google receives your device's request when they load. See{" "}
            {ext("https://policies.google.com/privacy", "Google's privacy policy")}.
          </li>
          <li>
            Google Fonts: the app's fonts load from Google, which receives your device's request.
          </li>
          <li>
            Links to Google Play, socilet.in, socilet.com, Instagram, LinkedIn and Google Maps open
            those services, which follow their own privacy policies.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="Sharing and selling">
        <p>
          We don't sell personal information, and this app shows no ads. Data goes only to the
          services named on this page.
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>This app is made for business owners and builders. It is not meant for children.</p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>
          When this policy changes, the new version appears on this page with a new date. See
          also our <Link to="/terms">Terms of Use</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
