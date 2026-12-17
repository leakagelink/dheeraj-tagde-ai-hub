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
    <section className={cn("px-4 py-6 sm:px-6 lg:px-8 lg:py-8", className)}>
      {(title || action) && (
        <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 lg:mb-5">
          <div className="min-w-0">
            {eyebrow && (
              <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-[1.75rem]">
                {title}
              </h2>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
