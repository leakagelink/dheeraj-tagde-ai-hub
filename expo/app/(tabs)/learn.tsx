import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, View } from "react-native";

import { Row, ScreenTitle, useTabInsets } from "@/components/app/screen";
import { Text } from "@/components/ui/Text";
import { content, type Article } from "@/lib/content";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

export default function LearnScreen() {
  const pad = useTabInsets();
  const router = useRouter();
  const c = useThemeColors();
  const articles = content.articles;

  return (
    <FlatList<Article>
      className="flex-1 bg-background"
      data={articles}
      keyExtractor={(a) => a.slug}
      contentContainerStyle={{ ...readable, paddingTop: pad.top, paddingBottom: pad.bottom }}
      ListHeaderComponent={
        <View>
          <ScreenTitle>Learn</ScreenTitle>
          <Text className="px-margin pb-inset text-[17px] leading-[22px] text-muted-foreground">
            Short guides on AI tools, app building and automation.
          </Text>
        </View>
      }
      renderItem={({ item, index }) => (
        <Row
          title={item.title}
          detail={item.category}
          label={`Read ${item.title}`}
          last={index === articles.length - 1}
          onPress={() => router.push({ pathname: "/learn/[slug]", params: { slug: item.slug } })}
          trailing={<SymbolView {...symbolProps("chevron.right")} size={16} tintColor={c.mutedForeground} />}
        />
      )}
    />
  );
}
