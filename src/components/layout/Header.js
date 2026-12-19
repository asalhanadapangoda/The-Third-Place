"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import BrandLogo from "@/components/ui/BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/story" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Space", href: "/space" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ settings }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const phone = settings?.phone || "077 220 1989";
  const whatsapp = settings?.whatsapp_number || "94772201989";

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/12">
      <Container>
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3 sm:gap-6">
          <Link href="/" onClick={() => setMobileOpen(false)} className="min-w-0">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-sans text-sm font-medium transition-colors duration-200 relative py-1 ${
                    isActive
                      ? "text-primary"
                      : "text-brown/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-terracotta" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Button href="/menu" variant="primary" size="sm">
              Explore Menu
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-brown/20 text-brown hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Smooth Mobile Navigation Drawer (CSS-only, zero motion bundle overhead) */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out border-brown/12 bg-cream ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100 border-t"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          {mobileOpen && (
            <Container className="py-5 flex flex-col gap-4 max-h-[calc(100dvh-4rem)] overflow-y-auto">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(`${link.href}/`));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`font-sans text-base font-medium px-3 py-2.5 rounded-xl transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-brown/85 hover:bg-surface-strong/60 hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <Button
                href="/menu"
                variant="primary"
                size="md"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Explore Menu
              </Button>

              <div className="pt-4 border-t border-brown/12 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:+${whatsapp}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brown/25 py-2.5 px-3 font-sans text-xs font-medium text-brown hover:border-primary hover:text-primary truncate"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{phone}</span>
                </a>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 px-3 font-sans text-xs font-medium text-cream hover:bg-primary-hover truncate"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  WhatsApp
                </a>
              </div>
            </Container>
          )}
        </div>
      </div>
    </header>
  );
}
