import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { FlatList, Pressable, ScrollView, View } from "react-native";

import { ScreenTitle, SectionTitle, useTabInsets } from "@/components/app/screen";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { content } from "@/lib/content";
import { openInApp } from "@/lib/open";
import { useThemeColors } from "@/lib/theme";

type Review = (typeof content.testimonials)[number];

export default function ReviewsScreen() {
  const pad = useTabInsets();
  const c = useThemeColors();
  const toast = useToast();

  async function play(id: string) {
    if (!(await openInApp(`https://www.youtube.com/watch?v=${id}`))) {
      toast.show({ message: "This video could not be opened on this phone." });
    }
  }

  return (
    <FlatList<Review>
      className="flex-1 bg-background"
      data={content.testimonials}
      keyExtractor={(t) => t.id}
      contentContainerStyle={{ paddingTop: pad.top, paddingBottom: pad.bottom }}
      ListHeaderComponent={
        <View>
          <ScreenTitle>Client reviews</ScreenTitle>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
            {content.videoReviews.map((v) => (
              <Pressable
                key={v.id}
                accessibilityRole="button"
                accessibilityLabel={`Play client review: ${v.title}`}
                onPress={() => play(v.id)}
                className="w-[180px] active:opacity-80"
              >
                <View className="overflow-hidden rounded-card bg-secondary" style={{ width: 180, height: 320 }}>
                  <Image
                    source={{ uri: `https://img.youtube.com/vi/${v.id}/hqdefault.jpg` }}
                    contentFit="cover"
                    transition={200}
                    style={{ width: 180, height: 320 }}
                  />
                  <View className="absolute inset-0 items-center justify-center">
                    <SymbolView name={{ ios: "play.circle.fill", android: "play_circle", web: "play_circle" }} tintColor="white" size={56} />
                  </View>
                </View>
                <Text className="mt-stack text-[15px] font-semibold leading-[20px] text-foreground">{v.title}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <SectionTitle className="pt-group">Written reviews</SectionTitle>
        </View>
      }
      renderItem={({ item }) => (
        <View className="mx-margin mb-item rounded-card bg-card p-inset">
          <Text className="text-[17px] leading-[24px] text-foreground">“{item.quote}”</Text>
          <Text className="mt-item text-[15px] font-semibold text-foreground">{item.name}</Text>
          <Text className="text-[13px] leading-[18px] text-muted-foreground">{item.role}</Text>
        </View>
      )}
      ListFooterComponent={<View style={{ height: 1, backgroundColor: c.background }} />}
    />
  );
}
