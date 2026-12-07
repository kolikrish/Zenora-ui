"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import "./poppr-menu.css";

const navLogoUrl = "/poppr-menu/nav-logo.svg";
const menuLogoUrl = "/poppr-menu/menu-logo.svg";

export interface PopprMenuLink {
  label: string;
  href: string;
}

export interface PopprMenuProps {
  links?: PopprMenuLink[];
  /** Contact section content. Supply React nodes for complete layout control. */
  contact?: ReactNode;
  logo?: ReactNode;
  logoSrc?: string;
  logoAlt?: string;
  /** Optional page content rendered below the navigation. */
  children?: ReactNode;
  /** Optional custom toggle content; receives the current open state. */
  renderTrigger?: (isOpen: boolean) => ReactNode;
  className?: string;
  backgroundColor?: string;
  accentColor?: string;
  textColor?: string;
  /** Called after the menu finishes opening or closing. */
  onOpenChange?: (isOpen: boolean) => void;
}

const defaultLinks: PopprMenuLink[] = [
  { label: "work", href: "/work" },
  { label: "services", href: "/services" },
  { label: "about", href: "/about" },
  { label: "insights", href: "/insights" },
  { label: "careers", href: "/careers" },
  { label: "contact", href: "/contact" },
];

export function PopprMenu({
  links = defaultLinks,
  contact,
  logo,
  logoSrc,
  logoAlt = "Poppr",
  children,
  renderTrigger,
  className = "",
  backgroundColor = "#f0eeee",
  accentColor = "#a374ff",
  textColor = "#222225",
  onOpenChange,
}: PopprMenuProps) {
  const menuId = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  const isAnimating = useRef(false);
  const onOpenChangeRef = useRef(onOpenChange);

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    if (!root || !path) return;

    let removeToggleListener = () => {};
    const ctx = gsap.context(() => {
      const width = 1131;
      const height = 861;
      const center = width / 2;
      const hiddenOpen = `M${width},0 Q${center},0 0,0 L0,0 L${width},0 Z`;
      const openBulge = `M${width},345 Q${center},620 0,345 L0,0 L${width},0 Z`;
      const openFull = `M${width},${height} Q${center},${height} 0,${height} L0,0 L${width},0 Z`;
      const closeStart = `M${width},0 Q${center},0 0,0 L0,${height} L${width},${height} Z`;
      const closeBulge = `M${width},350 Q${center},130 0,350 L0,${height} L${width},${height} Z`;
      const closeHidden = `M${width},${height} Q${center},${height} 0,${height} L0,${height} L${width},${height} Z`;
      const linkEls = Array.from(root.querySelectorAll<HTMLElement>(".poppr-menu__link"));
      const infoEls = Array.from(root.querySelectorAll<HTMLElement>(".poppr-menu__info > *"));
      const splits = linkEls.map((link) => new SplitType(link, { types: "chars", charClass: "char" }));
      const chars = splits.flatMap((split) => split.chars ?? []);
      const logoEl = root.querySelector<HTMLElement>(".poppr-menu__brand--panel");
      const menuEl = root.querySelector<HTMLElement>(".poppr-menu__panel");
      const menuLabel = root.querySelector<HTMLElement>(".poppr-menu__trigger-label--menu");
      const closeLabel = root.querySelector<HTMLElement>(".poppr-menu__trigger-label--close");

      gsap.set(path, { attr: { d: hiddenOpen } });
      gsap.set(chars, { opacity: 0, x: "150%" });
      gsap.set(infoEls, { opacity: 0, y: 100 });
      gsap.set(logoEl, { opacity: 0 });

      const finish = (open: boolean) => {
        isAnimating.current = false;
        onOpenChangeRef.current?.(open);
      };

      const openMenu = () => {
        menuEl?.classList.add("is-open");
        gsap.to(menuLabel, { duration: 0.25, opacity: 0, ease: "none" });
        gsap.to(closeLabel, { duration: 0.25, opacity: 1, ease: "none", delay: 0.25 });
        gsap.timeline({ onComplete: () => finish(true) })
          .to(path, { duration: 0.5, attr: { d: openBulge }, ease: "power4.in" })
          .to(path, { duration: 0.5, attr: { d: openFull }, ease: "power4.out" })
          .to(logoEl, { duration: 0.1, opacity: 1, ease: "none" }, "-=0.75")
          .to(infoEls, { duration: 0.75, opacity: 1, y: 0, ease: "power3.out", stagger: 0.075 }, "-=0.35")
          .to(chars, { duration: 1.5, x: "0%", ease: "elastic.out(1, 0.25)", stagger: 0.01 }, 0.45)
          .to(chars, { duration: 0.75, opacity: 1, ease: "power2.out", stagger: 0.01 }, 0.45);
      };

      const closeMenu = () => {
        gsap.set(path, { attr: { d: closeStart } });
        gsap.to(closeLabel, { duration: 0.3, opacity: 0, ease: "none" });
        gsap.to(menuLabel, { duration: 0.3, opacity: 1, ease: "none", delay: 0.25 });
        gsap.timeline({ onComplete: () => {
          menuEl?.classList.remove("is-open");
          gsap.set(path, { attr: { d: hiddenOpen } });
          gsap.set(chars, { opacity: 0, x: "150%" });
          gsap.set(linkEls, { opacity: 1 });
          gsap.set(infoEls, { opacity: 0, y: 100 });
          gsap.set(logoEl, { opacity: 0 });
          finish(false);
        } })
          .to(logoEl, { duration: 0.3, opacity: 0 })
          .to(linkEls, { duration: 0.3, opacity: 0 }, "<")
          .to(infoEls, { duration: 0.3, opacity: 0 }, "<")
          .to(path, { duration: 0.5, attr: { d: closeBulge }, ease: "power3.in" }, "<")
          .to(path, { duration: 0.5, attr: { d: closeHidden }, ease: "power3.out" });
      };

      const toggle = () => {
        if (isAnimating.current) return;
        isAnimating.current = true;
        const nextOpen = !isOpenRef.current;
        isOpenRef.current = nextOpen;
        setIsOpen(nextOpen);
        if (nextOpen) openMenu(); else closeMenu();
      };
      root.addEventListener("poppr-toggle", toggle);
      removeToggleListener = () => {
        root.removeEventListener("poppr-toggle", toggle);
        splits.forEach((split) => split.revert());
      };
    }, root);

    return () => {
      removeToggleListener();
      ctx.revert();
    };
  }, [links, contact]);

  const toggle = useCallback(() => {
    rootRef.current?.dispatchEvent(new Event("poppr-toggle"));
  }, []);

  const style = {
    "--poppr-menu-bg": backgroundColor,
    "--poppr-menu-accent": accentColor,
    "--poppr-menu-text": textColor,
  } as CSSProperties;

  const navBrand = logo ?? (
    // eslint-disable-next-line @next/next/no-img-element -- Accepts user-provided logos without Next image config.
    <img src={logoSrc ?? navLogoUrl} alt={logoAlt} />
  );
  const panelBrand = logo ?? (
    // eslint-disable-next-line @next/next/no-img-element -- Accepts user-provided logos without Next image config.
    <img src={logoSrc ?? menuLogoUrl} alt={logoAlt} />
  );
  const defaultContact = <>
    <p>Get in touch</p>
    <h3><a href="mailto:studio@clikd.co">studio@clikd.co</a></h3>
    <h3><a href="tel:+14379824412">+1 (437) 982 4412</a></h3>
    <br />
    <h6>42 Mercer Street</h6>
    <h6>Toronto, ON M5V</h6>
  </>;

  return <div id={`poppr-${menuId}`} ref={rootRef} className={`poppr-menu${isOpen ? " is-open" : ""} ${className}`.trim()} style={style}>
    <header className="poppr-menu__nav">
      <a className="poppr-menu__brand" href={`#poppr-${menuId}`} aria-label={logoAlt}>{navBrand}</a>
      <button className="poppr-menu__trigger" type="button" onClick={toggle} aria-expanded={isOpen} aria-label={isOpen ? "Close navigation" : "Open navigation"}>
        {renderTrigger ? renderTrigger(isOpen) : <><span className="poppr-menu__trigger-label poppr-menu__trigger-label--menu">Menu</span><span className="poppr-menu__trigger-label poppr-menu__trigger-label--close">Close</span></>}
      </button>
    </header>
    {children ?? (
      <main className="poppr-menu__hero">
        <p className="poppr-menu__hero-eyebrow">Independent creative studio</p>
        <h1>Make room for good things.</h1>
        <p className="poppr-menu__hero-description">
          We build thoughtful digital experiences for people with something to say.
        </p>
      </main>
    )}
    <nav className="poppr-menu__panel" aria-label="Main navigation" aria-hidden={!isOpen}>
      <svg className="poppr-menu__shape" viewBox="0 0 1131 861" preserveAspectRatio="none" aria-hidden="true"><path ref={pathRef} fill="var(--poppr-menu-bg)" /></svg>
      <a className="poppr-menu__brand poppr-menu__brand--panel" href={`#poppr-${menuId}`} aria-label={logoAlt}>{panelBrand}</a>
      <div className="poppr-menu__info">{contact ?? defaultContact}</div>
      <div className="poppr-menu__links">{links.map((link) => <a className="poppr-menu__link" href={link.href} key={`${link.href}-${link.label}`}>{link.label}</a>)}</div>
    </nav>
  </div>;
}

export default PopprMenu;


