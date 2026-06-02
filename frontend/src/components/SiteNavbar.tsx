import { Link, useLocation } from 'react-router-dom';

/** Top navigation: label + React Router path */
const NAV_ITEMS = [
  { label: 'Sprint Risk', path: '/', matchPaths: ['/', '/sprint-risk'] as const },
  { label: 'Incidents', path: '/incidents', matchPaths: ['/incidents'] as const },
  { label: 'Dependencies', path: '/dependencies', matchPaths: ['/dependencies'] as const },
  { label: 'Unblock Queue', path: '/unblock', matchPaths: ['/unblock'] as const },
] as const;

function isNavItemActive(currentPath: string, item: (typeof NAV_ITEMS)[number]) {
  return item.matchPaths.some((path) => path === currentPath);
}

/** Sticky header with links to each dashboard screen. */
export function SiteNavbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full max-w-[100vw] border-b border-eng-border bg-eng-bg">
      <nav
        className="mx-auto flex w-full max-w-[100vw] flex-nowrap items-end justify-start gap-x-8 overflow-x-auto px-4 py-3 sm:gap-x-10 sm:px-8 lg:gap-x-12"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map((item) => {
          const active = isNavItemActive(location.pathname, item);
          return (
            <Link
              key={item.path}
              to={item.path}
              className="eng-tab-link shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-eng-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-eng-bg"
              data-active={active}
              aria-current={active ? 'page' : undefined}
            >
              <span className="eng-tab-underline" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
