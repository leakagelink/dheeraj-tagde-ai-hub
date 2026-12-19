import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  Briefcase,
  Building2,
  FileText,
  Folder,
  Home,
  LayoutGrid,
  Mail,
  MessageCircle,
  MessageSquare,
  Moon,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { BRAND } from "@/lib/brand";

const TABS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/tools", label: "Tools", icon: Sparkles },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/chat", label: "Chat", icon: MessageSquare },
  { to: "/more", label: "More", icon: LayoutGrid },
] as const;

const SIDE_LINKS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/tools", label: "AI Tools", icon: Sparkles },
  { to: "/chat", label: "AI Consultant", icon: MessageSquare },
  { to: "/learn", label: "Learning Center", icon: BookOpen },
  { to: "/portfolio", label: "Portfolio", icon: Folder },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/reviews", label: "Client Reviews", icon: Star },
  { to: "/resources", label: "Resources", icon: FileText },
  { to: "/socilet", label: "About Socilet", icon: Building2 },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");
}

function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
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
    window.localStorage.setItem("theme", next ? "dark" : "light");
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-full border bg-card text-foreground shadow-soft transition hover:bg-accent tap-highlight-none",
        className,
      )}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function MobileShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isChatThread = /^\/chat\/[^/]+/.test(pathname);

  return (
    <div className="min-h-screen lg:pl-72">
      {/* Large screens: side navigation */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r bg-sidebar/80 px-4 py-5 backdrop-blur-xl lg:flex">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-1">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <Logo size={42} />
            <div className="min-w-0">
              <div className="truncate font-display text-[15px] font-bold leading-tight">
                Dheeraj Tagde
              </div>
              <div className="truncate text-xs leading-tight text-muted-foreground">
                AI · Apps · Automation
              </div>
            </div>
          </Link>
          <ThemeToggle />
        </div>

        <nav aria-label="Main" className="mt-6 flex-1 overflow-y-auto no-scrollbar">
          <ul className="grid gap-1">
            {SIDE_LINKS.map((item) => {
              const active = isActive(pathname, item.to);
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                      active
                        ? "bg-brand-gradient text-on-brand shadow-glow"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-4 rounded-2xl bg-hero p-4 text-on-brand">
          <div className="font-display text-sm font-bold">Have a project in mind?</div>
          <p className="mt-1 text-xs text-on-brand/80">₹0 advance — pay after you approve.</p>
          <a
            href={BRAND.contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex h-10 items-center justify-center gap-2 rounded-xl bg-on-brand text-sm font-bold text-brand-from transition hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp me
          </a>
        </div>
        <div className="mt-3 flex gap-4 px-1 text-xs font-medium text-muted-foreground">
          <Link to="/privacy" className="hover:text-foreground">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-foreground">
            Terms of Use
          </Link>
        </div>
      </aside>

        {/* Phones and tablets: top bar */}
        <header className="sticky top-0 z-20 border-b bg-background/75 backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid h-16 max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 tap-highlight-none">
            <Logo size={38} />
            <div className="min-w-0">
              <div className="truncate font-display text-[15px] font-bold leading-tight">
                Dheeraj Tagde
              </div>
              <div className="truncate text-[11px] leading-tight text-muted-foreground">
                AI · Apps · Automation
              </div>
            </div>
          </Link>
          <ThemeToggle />
        </div>
        </header>

      <div className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-3xl flex-col lg:min-h-screen lg:max-w-6xl">

        <main className={cn("flex-1", isChatThread ? "" : "pb-28 lg:pb-12 lg:pt-2")}>
          {children}
        </main>
      </div>

      {/* Phones and tablets: floating tab bar */}
      {!isChatThread && (
        <nav
          aria-label="Tabs"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 lg:hidden"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 10px)" }}
        >
          <ul className="pointer-events-auto mx-auto grid max-w-md grid-cols-5 gap-1 rounded-[1.75rem] border bg-card/90 p-1.5 shadow-elevated backdrop-blur-xl">
            {TABS.map((tab) => {
              const active = isActive(pathname, tab.to);
              const Icon = tab.icon;
              return (
                <li key={tab.to}>
                  <Link
                    to={tab.to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex flex-col items-center gap-0.5 rounded-[1.25rem] px-1 py-2 text-[11px] font-semibold transition tap-highlight-none",
                      active
                        ? "bg-brand-gradient text-on-brand shadow-glow"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="h-5 w-5" />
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
