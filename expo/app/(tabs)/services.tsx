import { FlatList, Pressable, View } from "react-native";

import { ScreenTitle, SectionTitle, useTabInsets } from "@/components/app/screen";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { brand, content, whatsappUrl, type Service } from "@/lib/content";
import { openLink } from "@/lib/open";

export default function ServicesScreen() {
  const pad = useTabInsets();
  const toast = useToast();

  async function ask(what: string) {
    const ok = await openLink(whatsappUrl(`Hi ${brand.name}, I'm interested in: ${what}`));
    if (!ok) toast.show({ message: "WhatsApp could not be opened on this phone." });
  }

  return (
    <FlatList<Service>
      className="flex-1 bg-background"
      data={content.services}
      keyExtractor={(s) => s.id}
      contentContainerStyle={{ paddingTop: pad.top, paddingBottom: pad.bottom }}
      ListHeaderComponent={
        <View>
          <ScreenTitle>Services</ScreenTitle>
          <Text className="px-margin pb-inset text-[17px] leading-[22px] text-muted-foreground">
            ₹0 advance on every project. Prices are starting prices; your quote is confirmed on WhatsApp.
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View className="mx-margin mb-item rounded-card bg-card p-inset">
          <View className="flex-row items-baseline gap-item">
            <Text className="flex-1 text-[17px] font-bold leading-[22px] text-foreground">{item.title}</Text>
            <Text className="text-[15px] font-semibold text-primary">
              {"startingAt" in item && item.startingAt ? `from ${item.startingAt}` : "On quote"}
            </Text>
          </View>
          <Text className="mt-stack text-[15px] leading-[20px] text-muted-foreground">{item.description}</Text>
          <Text className="mt-stack text-[15px] leading-[20px] text-foreground">{item.deliverables.join(" · ")}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Ask about ${item.title} on WhatsApp`}
            onPress={() => ask(item.title)}
            className="mt-item min-h-[44px] items-center justify-center rounded-control bg-primary/15 active:bg-primary/20"
          >
            <Text className="text-[15px] font-semibold text-primary">Ask on WhatsApp</Text>
          </Pressable>
        </View>
      )}
      ListFooterComponent={
        <View className="pt-group">
          <SectionTitle>SEO backlink packages</SectionTitle>
          {content.seoPackages.map((p) => (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              accessibilityLabel={`Ask about ${p.name} on WhatsApp`}
              onPress={() => ask(`${p.name} SEO package`)}
              className="mx-margin mb-item rounded-card bg-card p-inset active:opacity-80"
            >
              <View className="flex-row items-baseline gap-item">
                <Text className="flex-1 text-[17px] font-bold leading-[22px] text-foreground">{p.name}</Text>
                <Text className="text-[15px] font-semibold text-primary">{p.price}</Text>
              </View>
              <Text className="mt-inline text-[15px] leading-[20px] text-muted-foreground">
                {p.links}, delivered in {p.delivery}
              </Text>
            </Pressable>
          ))}
        </View>
      }
    />
  );
}
