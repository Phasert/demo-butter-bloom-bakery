"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { motion, useAnimationControls } from "motion/react";
import { Wordmark } from "./Logo";
import { useCart, useUi } from "@/lib/store/cart";

export const mainNav = [
  { href: "/shop", label: "Shop" },
  { href: "/custom-cupcakes", label: "Design a Cupcake" },
  { href: "/recipes", label: "Recipe Studio" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const openCart = useUi((s) => s.openCart);
  const toast = useUi((s) => s.toast);
  const menuRef = useRef<HTMLDialogElement>(null);
  const bump = useAnimationControls();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (toast) void bump.start({ scale: [1, 1.25, 0.95, 1], rotate: [0, -8, 6, 0], transition: { duration: 0.6 } });
  }, [toast, bump]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-500 ${
        scrolled ? "bg-cream/90 shadow-[0_1px_0_rgb(73_49_38/0.08)] backdrop-blur-md" : "bg-cream/0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:h-20 md:px-10">
        <Link href="/" className="rounded-full" aria-label="Butter & Bloom Bakery — home">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="relative rounded-full px-4 py-2 text-[0.92rem] font-medium text-cocoa-soft transition-colors hover:text-cocoa aria-[current=page]:text-cocoa"
                >
                  {item.label}
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto h-1.5 w-1.5 rounded-full bg-strawberry"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="relative flex h-11 items-center gap-2 rounded-full bg-cocoa px-4 text-sm font-semibold text-cream transition hover:bg-cocoa-deep"
            aria-haspopup="dialog"
          >
            <motion.span animate={bump} className="inline-flex">
              <ShoppingBag className="h-[18px] w-[18px]" aria-hidden />
            </motion.span>
            {/* Visible text and accessible name match: "Cart 0 items" */}
            <span className="sr-only sm:not-sr-only">Cart</span>
            <span className="grid min-w-6 place-items-center rounded-full bg-butter px-1.5 text-xs font-bold text-cocoa-deep">
              <span className="sr-only"> </span>
              {count}
              <span className="sr-only"> {count === 1 ? "item" : "items"}</span>
            </span>
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/15 lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        className="drawer drawer-left"
        aria-label="Site menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/15"
              aria-label="Close menu"
              onClick={() => menuRef.current?.close()}
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10">
            <ul className="space-y-1">
              {[{ href: "/", label: "Home" }, ...mainNav, { href: "/contact", label: "Contact" }, { href: "/faq", label: "FAQ" }].map(
                (item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => menuRef.current?.close()}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="font-display block rounded-xl px-2 py-2.5 text-3xl aria-[current=page]:text-strawberry-deep"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <p className="mt-auto text-sm text-cocoa-soft">
            A fictional bakery concept. No real orders, payments or deliveries.
          </p>
        </div>
      </dialog>
    </header>
  );
}
