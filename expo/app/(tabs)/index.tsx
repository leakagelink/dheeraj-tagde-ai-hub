import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { useMemo, useState } from "react";
import { FlatList, Platform, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Row, SectionTitle, useTabInsets } from "@/components/app/screen";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { brand, content, whatsappUrl, type Project } from "@/lib/content";
import { APP_ICONS } from "@/lib/icons.gen";
import { openLink } from "@/lib/open";
import { useThemeColors } from "@/lib/theme";

const KINDS = ["All", "Mobile App", "Website", "Software", "AI Project", "Automation"] as const;
const STORE_APPS = content.projects.filter((p) => p.hasIcon && p.url);
// Apple rejects apps that name or link to another mobile platform (guideline 2.3.10): on iOS the shelf only shows the apps.
const LINK_TO_STORE = Platform.OS !== "ios";
const FACTS = [
  { value: `${brand.projectsDelivered}+`, label: "projects" },
  { value: `${brand.happyClients}+`, label: "clients" },
  { value: `${brand.countriesServed}+`, label: "countries" },
  { value: `${brand.yearsExperience}+`, label: "years" },
];

export default function WorkScreen() {
  const c = useThemeColors();
  const pad = useTabInsets();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const rows = useMemo(
    () => content.projects.filter((p) => !p.hasIcon && (kind === "All" || p.category === kind)),
    [kind],
  );

  async function open(url: string) {
    if (!(await openLink(url))) toast.show({ message: "This link could not be opened on this phone." });
  }

  const header = (
    <View>
      <View className="bg-primary px-margin pb-group" style={{ paddingTop: insets.top + 16 }}>
        <View className="flex-row items-center gap-item">
          <Image
            source={require("../../assets/founder.jpg")}
            accessibilityLabel={`Photo of ${brand.name}`}
            contentFit="cover"
            style={{ width: 52, height: 52, borderRadius: 26 }}
          />
          <View className="flex-1">
            <Text className="text-[17px] font-bold leading-[22px] text-primary-foreground">{brand.name}</Text>
            <Text className="text-[13px] leading-[18px] text-primary-foreground/80">Founder & CEO, Socilet</Text>
          </View>
        </View>
        <Text className="mt-group text-[56px] font-extrabold leading-[64px] text-primary-foreground">₹0 advance</Text>
        <Text className="mt-stack text-[17px] leading-[22px] text-primary-foreground/90">
          Socilet builds first. You pay after you approve the finished work.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => open(whatsappUrl(`Hi ${brand.name}, I have a project to discuss.`))}
          className="mt-group min-h-[52px] flex-row items-center justify-center gap-stack rounded-control bg-background active:opacity-80"
        >
          <SymbolView name={{ ios: "bubble.left.fill", android: "chat", web: "chat" }} tintColor={c.primary} size={20} />
          <Text className="text-[17px] font-semibold text-primary">Message on WhatsApp</Text>
        </Pressable>
        <View className="mt-group flex-row">
          {FACTS.map((f) => (
            <View key={f.label} className="flex-1">
              <Text className="text-[22px] font-bold leading-[28px] text-primary-foreground">{f.value}</Text>
              <Text className="text-[13px] leading-[18px] text-primary-foreground/80">{f.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <SectionTitle className="pt-group">Apps we built</SectionTitle>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}>
        {STORE_APPS.map((p) => (
          <Pressable
            key={p.id}
            disabled={!LINK_TO_STORE}
            accessibilityRole={LINK_TO_STORE ? "link" : "image"}
            accessibilityLabel={LINK_TO_STORE ? `Open ${p.title}` : p.title}
            onPress={() => p.url && open(p.url)}
            className="w-[84px] active:opacity-70"
          >
            <Image
              source={APP_ICONS[p.id]}
              contentFit="cover"
              transition={200}
              style={{ width: 84, height: 84, borderRadius: 20, borderWidth: 1, borderColor: c.border }}
            />
            <Text numberOfLines={2} className="mt-stack text-[13px] leading-[18px] text-foreground">
              {p.title}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <SectionTitle className="pt-group">Client projects</SectionTitle>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {KINDS.map((k) => {
          const on = k === kind;
          return (
            <Pressable
              key={k}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => setKind(k)}
              className={`min-h-[44px] justify-center rounded-full px-4 ${on ? "bg-primary" : "bg-secondary active:opacity-70"}`}
            >
              <Text className={`text-[15px] font-semibold ${on ? "text-primary-foreground" : "text-foreground"}`}>
                {k === "All" ? "All" : `${k}s`}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <View className="h-stack" />
    </View>
  );

  return (
    <FlatList<Project>
      className="flex-1 bg-background"
      data={rows}
      keyExtractor={(p) => p.id}
      ListHeaderComponent={header}
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingBottom: pad.bottom }}
      renderItem={({ item, index }) => (
        <Row
          title={item.title}
          detail={item.summary}
          last={index === rows.length - 1}
          {...(item.url
            ? {
                onPress: () => open(item.url as string),
                label: `Open ${item.title}`,
                trailing: (
                  <SymbolView name={{ ios: "arrow.up.right", android: "open_in_new", web: "open_in_new" }} tintColor={c.mutedForeground} size={18} />
                ),
              }
            : {})}
        />
      )}
    />
  );
}
