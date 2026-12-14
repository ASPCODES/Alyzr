"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark, Wordmark } from "@alyzr/ui/brand";
import { bookCallHref, navLinks } from "@/data/navigation";

/**
 * Header: turns into a floating glass bar once the page scrolls,
 * a pill slides to the hovered or current link, and on small screens
 * the links move into a full-screen sheet.
 */
export function SiteHeader() {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Floating bar + sliding pill + current-section highlight.
  useEffect(() => {
    const nav = navRef.current;
    const wrap = linksRef.current;
    const pill = pillRef.current;
    if (!nav || !wrap || !pill) return;

    const links = [...wrap.querySelectorAll<HTMLAnchorElement>("a")];
    let current: HTMLAnchorElement | null = null;

    const moveTo = (a: HTMLAnchorElement | null) => {
      if (!a) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${a.offsetWidth}px`;
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    const setCurrent = (a: HTMLAnchorElement | null) => {
      current = a;
      links.forEach((l) => l.classList.toggle("is-on", l === current));
      if (!wrap.matches(":hover")) moveTo(current);
    };

    const enterHandlers = links.map((a) => {
      const h = () => moveTo(a);
      a.addEventListener("mouseenter", h);
      a.addEventListener("focus", h);
      return h;
    });
    const onLeave = () => moveTo(current);
    wrap.addEventListener("mouseleave", onLeave);

    const onScroll = () => {
      nav.classList.toggle("is-scrolled", scrollY > 24);
      // near the top no section is current
      if (scrollY < innerHeight * 0.5 && current) setCurrent(null);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => moveTo(current);
    addEventListener("resize", onResize);

    const targets = links
      .map((a) => document.querySelector(a.getAttribute("href") ?? ""))
      .filter((t): t is Element => Boolean(t));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setCurrent(links.find((a) => a.getAttribute("href") === `#${e.target.id}`) ?? null);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));

    return () => {
      links.forEach((a, i) => {
        a.removeEventListener("mouseenter", enterHandlers[i]);
        a.removeEventListener("focus", enterHandlers[i]);
      });
      wrap.removeEventListener("mouseleave", onLeave);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  // Lock page scroll while the mobile sheet is open; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => {
    // Unlock scroll right away so the anchor jump that follows the click works.
    document.body.style.overflow = "";
    setMenuOpen(false);
  };

  return (
    <header className="nav" ref={navRef}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href="#top" aria-label="Alyzr home">
          <LogoMark />
          <Wordmark />
        </a>
        <nav className="nav__links" aria-label="Main" ref={linksRef}>
          <span className="nav__pill" aria-hidden="true" ref={pillRef} />
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="nav__cta2" href={bookCallHref}>
          <span className="nav__live" aria-hidden="true" />
          Book a growth call
          <span className="nav__arrow" aria-hidden="true">
            <svg viewBox="0 0 12 12">
              <path d="M1 6h8M5 2.5 8.5 6 5 9.5" />
            </svg>
          </span>
        </a>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="sheet"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <div className="sheet" id="sheet" hidden={!menuOpen}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={closeMenu}>
            {l.label}
          </a>
        ))}
        <a className="btn btn--primary" href={bookCallHref} onClick={closeMenu}>
          Book a growth call
        </a>
      </div>
    </header>
  );
}
