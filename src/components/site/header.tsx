import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { BRAND } from "@/config/brand";
import { cn } from "@/lib/utils";

const NAV = [
  ["Why us", "#difference"],
  ["Services", "#services"],
  ["Pricing", "#pricing"],
  ["How it works", "#how"],
  ["Standards", "#standards"],
  ["FAQ", "#faq"],
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all", scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-transparent")}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:h-16">
        <a href="#top" aria-label={`${BRAND.name} home`}><BrandMark /></a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#consult" className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 sm:inline-flex">Book a free consultation</a>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-9 place-items-center rounded-full border border-border bg-card lg:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-border py-3 text-base font-medium">{l}</a>
          ))}
          <a href="#consult" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground">Book a free consultation</a>
        </nav>
      )}
    </header>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-success text-accent-foreground shadow-lift transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full right-0 mb-2.5 translate-y-1 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-ink-foreground opacity-0 shadow-lift transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        Chat with us
      </span>
      <svg viewBox="0 0 32 32" className="size-7" fill="none" aria-hidden="true">
        <path
          d="M16 4C9.373 4 4 9.373 4 16c0 2.345.675 4.534 1.842 6.38L4.5 27.5l5.265-1.38A11.94 11.94 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 4 16 4Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          fill="currentColor"
          d="M20.6 18.9c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
        />
      </svg>
    </a>
  );
}
