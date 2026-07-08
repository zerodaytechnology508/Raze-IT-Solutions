import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/8 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-wider text-sage",
        className
      )}
    >
      {children}
    </span>
  );
}
