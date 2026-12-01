"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { locales, href, pageFromSlug, type Locale } from "@/lib/routes";
import type { Content } from "@/content/en";
import { site } from "@/lib/config";

export function Header({
  locale,
  nav,
}: {
  locale: Locale;
  nav: Content["nav"];
}) {
  const [open, setOpen] = useState(false);
  const [pointerOpened, setPointerOpened] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const key =
    pageFromSlug(locale, pathname.split("/").slice(2).join("/")) ?? "home";

  function dismiss(event: KeyboardEvent<HTMLElement>) {
    if (
      event.key !== "Escape" ||
      !open ||
      !toggle.current?.getClientRects().length
    )
      return;
    setOpen(false);
    toggle.current.focus();
  }

  return (
    <header
      className="site-header"
      onKeyDown={dismiss}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget))
          setOpen(false);
      }}
    >
      <a className="skip-link" href="#main">
        {nav.skip}
      </a>
      <div className="header-inner">
        <Link
          href={href(locale, "home")}
          className="brand"
          aria-label="Upper Technology"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/upper-wordmark.webp"
            alt=""
            width={504}
            height={187}
            loading="eager"
            sizes="154px"
          />
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={(event) => {
            setPointerOpened(event.detail > 0);
            setOpen(!open);
          }}
        >
          <span className="menu-icon" aria-hidden="true" />
          <span className="sr-only">{open ? nav.close : nav.menu}</span>
          <span aria-hidden="true">{nav.menu}</span>
        </button>
        <nav
          id="primary-navigation"
          className="navigation"
          data-open={open}
          data-pointer={pointerOpened}
          aria-label={nav.menu}
        >
          <div className="nav-links">
            {(["services", "industries", "work", "about"] as const).map(
              (item) => (
                <Link
                  key={item}
                  href={href(locale, item)}
                  aria-current={key === item ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {nav[item]}
                </Link>
              ),
            )}
          </div>
          <div
            className="language-switch"
            role="group"
            aria-label={nav.language}
          >
            {locales.map((language) => (
              <Link
                key={language}
                href={href(language, key)}
                lang={language}
                hrefLang={language}
                aria-label={site.languages[language]}
                aria-current={locale === language ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {language.toUpperCase()}
              </Link>
            ))}
          </div>
          <Link
            className="button header-cta"
            href={href(locale, "audit")}
            onClick={() => setOpen(false)}
          >
            {nav.audit}
          </Link>
        </nav>
      </div>
    </header>
  );
}
