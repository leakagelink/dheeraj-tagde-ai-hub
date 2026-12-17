import { cn } from "@/lib/utils";

export function Logo({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center rounded-xl bg-brand-gradient font-display font-bold tracking-tight text-on-brand shadow-glow",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      aria-label="Dheeraj Tagde"
    >
      DT
    </div>
  );
}
