export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-neutral-400 sm:flex-row sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start">
          <a
            href="/"
            className="font-display font-semibold tracking-[0.14em] text-white hover:text-neutral-200"
          >
            DOCISCAN
          </a>
          <nav aria-label="Footer navigation" className="flex items-center gap-4">
            <a href="/" className="transition-colors hover:text-white">
              Home
            </a>
            <a href="/features" className="transition-colors hover:text-white">
              Features
            </a>
            <a href="/faq" className="transition-colors hover:text-white">
              FAQ
            </a>
            <a href="/about" className="transition-colors hover:text-white">
              About
            </a>
          </nav>
        </div>

        <p className="text-center">
          Dociscan, Bareilly, Uttar Pradesh <span aria-hidden="true">•</span>{' '}
          <a href="tel:+919410460640" className="font-mono text-neutral-200 hover:text-white">
            94104 60640
          </a>{' '}
          <span aria-hidden="true">•</span> © 2026 Dociscan
        </p>
      </div>
    </footer>
  );
}
