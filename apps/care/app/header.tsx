"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "./content";
import { Icon } from "./icons";
import { cta, wrap } from "./styles";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const links = (className: string) =>
    nav.map(([href, label]) => (
      <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}
        className={`flex min-h-11 items-center px-2 font-bold hover:text-link aria-[current=page]:text-link ${className}`}>
        {label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-white">
      <div className={`${wrap} flex items-center justify-between gap-2 py-3 sm:py-4`}>
        <Link href="/" className="inline-flex min-h-11 items-center text-base font-extrabold leading-tight tracking-wide sm:text-xl">
          {/* Two lines on phones, so the main button fits beside it. */}
          <span>MEDIVANTA <br className="sm:hidden" />CARE</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center whitespace-nowrap lg:flex xl:gap-3">{links("")}</nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/request-assistance" className={`${cta} px-4 sm:px-6`}>
            <span>Get <span className="max-sm:hidden">medical </span>assistance</span>
          </Link>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className={`grid size-11 place-items-center rounded-full lg:hidden ${open ? "bg-navy text-white" : "bg-mist"}`}>
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" hidden={!open} aria-label="Mobile"
        className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-mist px-4 py-4 shadow-card lg:hidden">
        {links("rounded-field hover:bg-mist")}
      </nav>
    </header>
  );
}
