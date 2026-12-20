import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { readable } from "@/lib/layout";

export function Doc({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, paddingHorizontal: 20, paddingTop: 16, paddingBottom: insets.bottom + 32 }}
    >
      {children}
    </ScrollView>
  );
}

export function DocSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <View className="mb-group">
      <Text accessibilityRole="header" className="mb-stack text-[22px] font-bold leading-[28px] text-foreground">
        {heading}
      </Text>
      <View className="gap-stack">{children}</View>
    </View>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <Text className="text-[17px] leading-[24px] text-muted-foreground">{children}</Text>;
}
