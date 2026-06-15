import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  title,
  action,
  children,
  className,
  eyebrow,
}: {
  title?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("px-4 py-6", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {eyebrow && (
              <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="truncate text-lg font-semibold tracking-tight">{title}</h2>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
