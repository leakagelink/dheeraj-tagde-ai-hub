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
          "Rules for using the Dheeraj Tagde app, its AI tools and AI Consultant, and how service prices and quotes work.",
      },
      { property: "og:title", content: "Terms of Use — Dheeraj Tagde" },
      {
        property: "og:description",
        content: "Rules for using this app, its AI tools and how quotes work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="19 December 2026">
      <LegalSection heading="About this app">
        <p>
          This is the personal brand app of {BRAND.name}, Founder &amp; CEO of Socilet. It shows
          his work and services and offers free AI tools and guides. By using the app you agree
          to these terms.
        </p>
      </LegalSection>

      <LegalSection heading="AI tools and AI Consultant">
        <ul>
          <li>
            Answers are written by an AI model, not by {BRAND.name} personally. They can be
            wrong, incomplete or out of date.
          </li>
          <li>
            They are general information, not legal, financial, medical or other professional
            advice. Check important details before you act on them.
          </li>
          <li>
            Business names and domain names suggested by the tools are not checked for
            availability or trademarks. Check them yourself before you use one.
          </li>
          <li>
            Cost and timeline figures from the AI are rough estimates, not a quote from Socilet.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="Fair use">
        <p>
          Don't use the AI tools to create content that is illegal, hateful, sexual, violent,
          harassing or meant to deceive people, and don't try to break or overload the app.
        </p>
      </LegalSection>

      <LegalSection heading="Reporting a bad answer">
        <p>
          Every AI answer has a Report button. Use it, or write to{" "}
          <a href={`mailto:${BRAND.contact.email}`}>{BRAND.contact.email}</a>, when an answer is
          offensive, harmful or misleading. We review reports and fix the tool where needed.
        </p>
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
