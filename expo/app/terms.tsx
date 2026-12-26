import { Platform } from "react-native";

import { Doc, DocSection, P } from "@/components/app/doc";
import { brand } from "@/lib/content";

// The app store links exist only off iOS (Apple guideline 2.3.10), so iOS does not list that store.
const STORE = Platform.OS === "ios" ? "" : "Google Play, ";

export default function TermsScreen() {
  return (
    <Doc>
      <P>Last updated: 20 December 2026</P>
      <DocSection heading="About this app">
        <P>
          This is the personal brand app of {brand.name}, Founder & CEO of Socilet. It shows his work, services and client
          reviews. By using the app you agree to these terms.
        </P>
      </DocSection>
      <DocSection heading="Services, prices and quotes">
        <P>
          Prices in this app are starting prices taken from socilet.in and socilet.com. The final price and timeline for
          your project are the ones Socilet confirms to you in writing, for example on WhatsApp or email. Sending a
          message does not create an order.
        </P>
      </DocSection>
      <DocSection heading="Portfolio and reviews">
        <P>
          Projects, client reviews and figures come from Socilet's own work and websites. App names, logos and YouTube
          are trademarks of their owners.
        </P>
      </DocSection>
      <DocSection heading="Links to other services">
        <P>
          The app links to WhatsApp, {STORE}YouTube, Instagram, LinkedIn, Google Maps and Socilet's websites. Those
          services have their own terms.
        </P>
      </DocSection>
      <DocSection heading="Contact">
        <P>
          Questions about these terms: {brand.contact.email} or WhatsApp {brand.contact.whatsapp}.
        </P>
      </DocSection>
    </Doc>
  );
}
