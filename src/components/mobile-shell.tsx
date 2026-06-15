import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Sparkles, BookOpen, MessageSquare, LayoutGrid, Moon, Sun } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const TABS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/tools", label: "Tools", icon: Sparkles },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/chat", label: "Chat", icon: MessageSquare },
  { to: "/more", label: "More", icon: LayoutGrid },
] as const;

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("theme");
    const isDark = stored
      ? stored === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", isDark);
    setDark(isDark);
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", next ? "dark" : "light");
    }
  };
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="grid h-10 w-10 place-items-center rounded-full border bg-card text-foreground transition hover:bg-accent tap-highlight-none"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function MobileShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isChatThread = /^\/chat\/[^/]+/.test(pathname);

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col bg-background">
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b bg-background/85 px-4 py-3 backdrop-blur">
        <Link to="/" className="flex min-w-0 items-center gap-2.5 tap-highlight-none">
          <Logo size={36} />
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold leading-tight">Dheeraj Tagde</div>
            <div className="truncate text-[11px] text-muted-foreground leading-tight">
              AI · Apps · Automation
            </div>
          </div>
        </Link>
        <ThemeToggle />
      </header>

      <main className={cn("flex-1", isChatThread ? "pb-2" : "pb-24")}>{children}</main>

      {!isChatThread && (
        <nav
          className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-xl border-t bg-background/95 px-2 py-1.5 backdrop-blur"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 6px)" }}
        >
          <ul className="grid grid-cols-5">
            {TABS.map((tab) => {
              const active =
                tab.to === "/"
                  ? pathname === "/"
                  : pathname === tab.to || pathname.startsWith(tab.to + "/");
              const Icon = tab.icon;
              return (
                <li key={tab.to}>
                  <Link
                    to={tab.to}
                    className={cn(
                      "flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[11px] font-medium transition tap-highlight-none",
                      active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className={cn("h-5 w-5", active && "stroke-[2.4]")} />
                    <span>{tab.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
      <Toaster position="top-center" />
    </div>
  );
}
