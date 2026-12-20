import type { ReactNode } from "react";
import { Platform, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

/** Top and bottom padding for a tab screen's scroll content on each platform. */
export function useTabInsets() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  return {
    top: Platform.OS === "ios" ? 0 : insets.top,
    bottom: Platform.OS === "web" ? clearance : 24,
  };
}

export function ScreenTitle({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" className="px-margin pb-item pt-inset text-[34px] font-bold leading-[41px] text-foreground">
      {children}
    </Text>
  );
}

export function SectionTitle({ children, className }: { children: string; className?: string }) {
  return (
    <Text accessibilityRole="header" className={cn("px-margin pb-item text-[22px] font-bold leading-[28px] text-foreground", className)}>
      {children}
    </Text>
  );
}

/** One tappable list row: leading mark, a title, an optional second line and a trailing mark. */
export function Row({
  leading,
  title,
  detail,
  trailing,
  onPress,
  label,
  last,
}: {
  leading?: ReactNode;
  title: string;
  detail?: string;
  trailing?: ReactNode;
  onPress?: () => void;
  label?: string;
  last?: boolean;
}) {
  const body = (
    <View className="min-h-[56px] flex-row items-center gap-item px-margin py-item">
      {leading}
      <View className="flex-1">
        <Text className="text-[17px] font-semibold leading-[22px] text-foreground">{title}</Text>
        {detail ? <Text className="mt-inline text-[15px] leading-[20px] text-muted-foreground">{detail}</Text> : null}
      </View>
      {trailing}
    </View>
  );
  return (
    <View>
      {onPress ? (
        <Pressable accessibilityRole="button" accessibilityLabel={label ?? title} onPress={onPress} className="active:bg-secondary">
          {body}
        </Pressable>
      ) : (
        body
      )}
      {last ? null : <View className="ml-margin h-hairline bg-border" />}
    </View>
  );
}
