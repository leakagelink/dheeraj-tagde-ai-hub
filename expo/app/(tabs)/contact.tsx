import { router } from "expo-router";
import { SymbolView, type AndroidSymbol, type SFSymbol } from "expo-symbols";
import { ScrollView, View } from "react-native";

import { Row, ScreenTitle, SectionTitle, useTabInsets } from "@/components/app/screen";
import { useToast } from "@/components/ui/Toast";
import { brand, whatsappUrl } from "@/lib/content";
import { openLink } from "@/lib/open";
import { useThemeColors } from "@/lib/theme";

export default function ContactScreen() {
  const pad = useTabInsets();
  const c = useThemeColors();
  const toast = useToast();

  const icon = (ios: SFSymbol, md: AndroidSymbol) => (
    <SymbolView name={{ ios, android: md, web: md }} tintColor={c.primary} size={24} />
  );
  const chevron = (
    <SymbolView name={{ ios: "chevron.right", android: "chevron_right", web: "chevron_right" }} tintColor={c.mutedForeground} size={16} />
  );
  async function open(url: string) {
    if (!(await openLink(url))) toast.show({ message: "This could not be opened on this phone." });
  }

  const links = [
    { title: "WhatsApp", detail: brand.contact.whatsapp, url: whatsappUrl(`Hi ${brand.name}, I have a project to discuss.`), icon: icon("bubble.left.fill", "chat") },
    { title: "Call", detail: brand.contact.phone, url: brand.contact.phoneUrl, icon: icon("phone.fill", "call") },
    { title: "Email", detail: brand.contact.email, url: `mailto:${brand.contact.email}`, icon: icon("envelope.fill", "mail") },
    ...brand.contact.websites.map((w) => ({ title: "Website", detail: w.label, url: w.url, icon: icon("globe", "language") })),
    { title: "Office", detail: brand.contact.location, url: brand.contact.mapUrl, icon: icon("mappin.circle.fill", "location_on") },
    ...brand.socials.map((s) => ({ title: s.name, detail: "", url: s.url, icon: icon("person.crop.circle", "account_circle") })),
  ];

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingTop: pad.top, paddingBottom: pad.bottom }}>
      <ScreenTitle>Contact</ScreenTitle>
      {links.map((l, i) => (
        <Row
          key={`${l.title}-${l.url}`}
          leading={l.icon}
          title={l.title}
          {...(l.detail ? { detail: l.detail } : {})}
          onPress={() => open(l.url)}
          label={`${l.title} ${l.detail}`}
          last={i === links.length - 1}
        />
      ))}
      <View className="h-group" />
      <SectionTitle>More</SectionTitle>
      <Row title="About Socilet" trailing={chevron} onPress={() => router.push("/socilet")} />
      <Row title="Privacy Policy" trailing={chevron} onPress={() => router.push("/privacy")} />
      <Row title="Terms of Use" trailing={chevron} onPress={() => router.push("/terms")} last />
    </ScrollView>
  );
}
