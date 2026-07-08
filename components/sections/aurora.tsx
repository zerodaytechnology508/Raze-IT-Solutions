import { cn } from "@/lib/utils";

/** Ambient animated blob background used behind sections. */
export function Aurora({ className, variant = "default" }: { className?: string; variant?: "default" | "intense" }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "absolute -left-32 top-0 size-[480px] rounded-full blur-[120px] animate-aurora",
          variant === "intense" ? "bg-jade/25" : "bg-jade/12"
        )}
      />
      <div
        className={cn(
          "absolute -right-24 bottom-0 size-[420px] rounded-full blur-[110px] animate-aurora [animation-delay:-6s]",
          variant === "intense" ? "bg-mint/18" : "bg-mint/8"
        )}
      />
    </div>
  );
}
