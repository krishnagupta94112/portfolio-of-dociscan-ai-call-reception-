import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_LINKS } from '../data/dociscanContent';
import type { RoutePath } from '../utils/seo';

interface NavbarProps {
  onStartDemoClick?: () => void;
  currentPath?: RoutePath;
}

const SUBPAGE_LINKS: ReadonlyArray<{ label: string; href: RoutePath }> = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'FAQ', href: '/faq' },
  { label: 'About', href: '/about' },
];

export function Navbar({ onStartDemoClick, currentPath = '/' }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = currentPath === '/';

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const links = isHome ? NAV_LINKS : SUBPAGE_LINKS;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href={isHome ? '#top' : '/'}
          className="font-display text-base font-bold tracking-[0.18em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          DOCISCAN
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-400"
        >
          {links.map((link) => {
            const isActive = !isHome && link.href === currentPath;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive ? 'text-white' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          {isHome && onStartDemoClick ? (
            <button
              type="button"
              onClick={onStartDemoClick}
              className="whitespace-nowrap shrink-0 rounded-lg border border-white/25 bg-white px-4 py-2 text-xs font-semibold text-black transition-all duration-150 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              Try Live Demo
            </button>
          ) : (
            <a
              href="/#demo"
              className="whitespace-nowrap shrink-0 rounded-lg border border-white/25 bg-white px-4 py-2 text-xs font-semibold text-black transition-all duration-150 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Try Live Demo
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.08] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#070708]/95 px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive = !isHome && link.href === currentPath;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/[0.06] hover:text-white ${
                    isActive ? 'text-white bg-white/[0.04]' : 'text-neutral-300'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
