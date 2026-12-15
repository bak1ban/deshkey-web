import { BRAND } from "@/config/brand";
import { cn } from "@/lib/utils";

export function BrandMark({ inverted }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 place-items-center rounded-xl font-serif text-lg font-semibold",
          inverted ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground",
        )}
      >
        {BRAND.monogram}
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-serif text-xl font-semibold", inverted ? "text-ink-foreground" : "text-foreground")}>{BRAND.wordmark}</span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">{BRAND.tag}</span>
      </span>
    </span>
  );
}
