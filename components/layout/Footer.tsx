import Link from "next/link";

const FOOTER_LINKS = [
  {
    heading: "Content",
    links: [
      { label: "Indices", href: "/indices" },
      { label: "Breakouts", href: "/breakouts" },
      { label: "Analysis", href: "/analysis" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "Methodology", href: "/methodology" },
      { label: "YipitData", href: "https://yipitdata.com" },
    ],
  },
  {
    heading: "Product",
    links: [
      { label: "Try Signals", href: "https://signals.yipitdata.com" },
      { label: "Contact", href: "https://yipitdata.com/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-default bg-surface-secondary">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-primary">
                <span className="text-xs font-bold text-white">S</span>
              </div>
              <span className="text-base font-bold tracking-tight">
                Signals
              </span>
            </div>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed">
              Proprietary data on private AI and software company performance, powered by YipitData.
            </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.heading}>
              <h4 className="text-sm font-semibold text-text-primary">
                {group.heading}
              </h4>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <li key={link.href}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-text-secondary hover:text-brand-primary transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-text-secondary hover:text-brand-primary transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-border-default pt-6 text-center text-xs text-text-tertiary">
          &copy; {new Date().getFullYear()} YipitData. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
