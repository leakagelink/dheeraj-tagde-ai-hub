import { cn } from "@/lib/utils";
import portrait from "@/assets/founder-dheeraj.jpg.asset.json";

export function Logo({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <div
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-full bg-brand-gradient ring-2 ring-primary/25 shadow-glow",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <img
        src={portrait.url}
        alt="Dheeraj Tagde"
        width={size}
        height={size}
        className="absolute left-1/2 top-0 h-[170%] w-[170%] max-w-none -translate-x-1/2 object-cover"
      />
    </div>
  );
}
