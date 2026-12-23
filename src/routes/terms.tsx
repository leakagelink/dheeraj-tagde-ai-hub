import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/legal";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — Dheeraj Tagde" },
      {
        name: "description",
        content:
          "Rules for using the Dheeraj Tagde app, and how service prices and quotes work.",
      },
      { property: "og:title", content: "Terms of Use — Dheeraj Tagde" },
      {
        property: "og:description",
        content: "Rules for using this app and how quotes work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="23 December 2026">
      <LegalSection heading="About this app">
        <p>
          This is the personal brand app of {BRAND.name}, Founder &amp; CEO of Socilet. It shows
          his work and services and offers free guides. By using the app you agree
          to these terms.
        </p>
      </LegalSection>

      <LegalSection heading="Fair use">
        <p>Don't try to break or overload the app, and don't copy its content to mislead people.</p>
      </LegalSection>

      <LegalSection heading="Services, prices and quotes">
        <p>
          Prices in this app are starting prices taken from socilet.in and socilet.com. The final
          price and timeline for your project are the ones Socilet confirms to you in writing,
          for example on WhatsApp or email. Sending an inquiry does not create an order.
        </p>
      </LegalSection>

      <LegalSection heading="Portfolio, reviews and videos">
        <p>
          Projects, client reviews, figures and demo videos come from Socilet's own work and
          websites. App names, logos, Google Play and YouTube are trademarks of their owners.
        </p>
      </LegalSection>

      <LegalSection heading="Links to other services">
        <p>
          The app links to WhatsApp, Google Play, YouTube, Instagram, LinkedIn, Google Maps and
          Socilet's websites. Those services have their own terms.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these terms: <a href={`mailto:${BRAND.contact.email}`}>{BRAND.contact.email}</a>{" "}
          or WhatsApp {BRAND.contact.whatsapp}. See also the{" "}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
