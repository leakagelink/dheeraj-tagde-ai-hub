import { Platform } from "react-native";

import { Doc, DocSection, P } from "@/components/app/doc";
import { brand } from "@/lib/content";

// The app store links exist only off iOS (Apple guideline 2.3.10), so iOS does not list that store.
const STORE = Platform.OS === "ios" ? "" : "Google Play, ";

export default function PrivacyScreen() {
  return (
    <Doc>
      <P>Last updated: 20 December 2026</P>
      <DocSection heading="Who we are">
        <P>
          This app is run by {brand.name}, Founder & CEO of Socilet, {brand.contact.location}. For any privacy question,
          write to {brand.contact.email} or message WhatsApp {brand.contact.whatsapp}.
        </P>
      </DocSection>
      <DocSection heading="No account, no permissions">
        <P>
          You use this app without signing up. It does not ask for your location, camera, microphone, contacts, photos
          or files, and it shows no ads.
        </P>
      </DocSection>
      <DocSection heading="What the app collects">
        <P>The app itself does not collect or store personal information about you, and nothing is saved to an account.</P>
      </DocSection>
      <DocSection heading="When you contact us">
        <P>
          The WhatsApp, call and email buttons open your own WhatsApp, phone or email app. Your message reaches us only
          if you send it there, and WhatsApp handles it under its own privacy policy.
        </P>
      </DocSection>
      <DocSection heading="Other services the app opens or loads">
        <P>
          Client review pictures load from YouTube, and a review plays on YouTube. Links open {STORE}Google Maps,
          Instagram, LinkedIn, socilet.in and socilet.com. Those services receive your device's request and follow their
          own privacy policies.
        </P>
      </DocSection>
      <DocSection heading="Children">
        <P>This app is made for business owners and builders. It is not meant for children.</P>
      </DocSection>
      <DocSection heading="Changes">
        <P>When this policy changes, the new version appears on this screen with a new date.</P>
      </DocSection>
    </Doc>
  );
}
