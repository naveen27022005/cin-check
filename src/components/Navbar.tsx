interface NavbarProps {
  hasResults: boolean;
}

export function Navbar({ hasResults }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-white shadow-sm">
            C
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold tracking-tight text-ink">CINCheck</span>
            <span className="hidden text-xs font-medium text-ink-subtle sm:inline">
              by filesure-style suite
            </span>
          </div>
        </a>

        <nav className="flex items-center gap-4 text-sm font-medium text-ink-muted sm:gap-6">
          <a
            href="#checker"
            className="hidden min-h-[44px] items-center transition-colors duration-150 hover:text-ink md:flex"
          >
            Bulk Checker
          </a>
          <a
            href="#anatomy"
            className="flex min-h-[44px] items-center text-xs transition-colors duration-150 hover:text-ink sm:text-sm"
          >
            CIN Anatomy
          </a>
          {hasResults && (
            <a
              href="#results"
              className="flex min-h-[44px] items-center text-xs font-semibold text-primary transition-colors duration-150 hover:text-primary-hover sm:text-sm sm:font-medium sm:text-ink-muted sm:hover:text-ink"
            >
              Results
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
