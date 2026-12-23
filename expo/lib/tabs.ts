import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export const TABS: { name: string; title: string; sf: { default: SFSymbol; selected: SFSymbol }; md: AndroidSymbol }[] = [
  { name: "index", title: "Work", sf: { default: "square.grid.2x2", selected: "square.grid.2x2.fill" }, md: "apps" },
  { name: "services", title: "Services", sf: { default: "briefcase", selected: "briefcase.fill" }, md: "work" },
  { name: "learn", title: "Learn", sf: { default: "book", selected: "book.fill" }, md: "menu_book" },
  { name: "reviews", title: "Reviews", sf: { default: "play.rectangle", selected: "play.rectangle.fill" }, md: "reviews" },
  { name: "contact", title: "Contact", sf: { default: "bubble.left", selected: "bubble.left.fill" }, md: "chat" },
];
