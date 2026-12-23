import { useLocalSearchParams, useRouter } from "expo-router";
import { View } from "react-native";

import { Doc, P } from "@/components/app/doc";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { content } from "@/lib/content";

export default function ArticleScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const article = content.articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <Doc>
        <Text className="mb-inset text-[17px] leading-[22px] text-foreground">This guide is no longer available.</Text>
        <Button onPress={() => router.back()}>Back to Learn</Button>
      </Doc>
    );
  }

  return (
    <Doc>
      <Text className="text-[15px] leading-[20px] text-primary">{article.category}</Text>
      <Text accessibilityRole="header" className="mt-stack text-[28px] font-bold leading-[34px] text-foreground">
        {article.title}
      </Text>
      <Text className="mt-stack text-[15px] leading-[20px] text-muted-foreground">{article.readTime} read</Text>
      <View className="mt-group gap-inset">
        {article.body.map((para) => (
          <P key={para}>{para}</P>
        ))}
      </View>
    </Doc>
  );
}
