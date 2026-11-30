'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { href: '/services/seo', label: 'SEO' },
  { href: '/services/website-development', label: 'Websites' },
  { href: '/services/ads', label: 'Ads' },
  { href: '/academy', label: 'Academy' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

/** A link is active on its own page and on every page beneath it (e.g. /insights/some-article). */
function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname() ?? '/';
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the mobile menu whenever the route changes (incl. browser back/forward).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the menu; the page behind it doesn't scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      {/* Keyboard users can jump straight past the menu. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-noir focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <nav
        aria-label="Main"
        className={`mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border bg-paper/95 py-2 pl-5 pr-2 backdrop-blur-xl transition-[box-shadow,border-color] duration-300 ${
          scrolled || open
            ? 'border-noir/10 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)]'
            : 'border-noir/[0.06] shadow-[0_4px_16px_-10px_rgba(0,0,0,0.2)]'
        }`}
      >
        <Link href="/" aria-label="ErnestPath home" className="relative block h-10 w-40 shrink-0 sm:h-11 sm:w-48">
          <Image
            src="/logo.png"
            alt="ErnestPath"
            fill
            priority
            sizes="192px"
            className="object-contain object-left"
          />
        </Link>

        <ul onMouseLeave={() => setHovered(null)} className="hidden items-center gap-0.5 text-sm font-medium lg:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} className="relative" onMouseEnter={() => setHovered(link.href)}>
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative z-10 block rounded-full px-3.5 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-noir ${
                    active ? 'font-semibold text-noir' : 'text-noir/65 hover:text-noir'
                  }`}
                >
                  {link.label}
                  {active && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-lime" />}
                </Link>
                {hovered === link.href && (
                  <motion.div
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-noir/[0.06]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/tools/admission-score"
            className="group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-lime px-4 py-2.5 text-sm font-semibold text-noir transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-noir sm:inline-flex"
          >
            Free Admission Score
            <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full text-noir transition hover:bg-noir/[0.06] focus-visible:outline-2 focus-visible:outline-noir lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 -z-10 bg-noir/30 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              key="menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-6xl rounded-3xl border border-noir/10 bg-paper p-3 shadow-xl lg:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition ${
                          active ? 'bg-noir/[0.05] font-semibold text-noir' : 'font-medium text-noir/80 hover:bg-noir/[0.04]'
                        }`}
                      >
                        {link.label}
                        {active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/tools/admission-score"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-1.5 rounded-2xl bg-lime px-4 py-3.5 text-base font-semibold text-noir"
              >
                Free Admission Score
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
