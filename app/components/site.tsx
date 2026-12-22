"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { solutions } from "../content/platform";
import { Icon } from "./icons";

type NavItem = { label: string } & (
  { href: string; entries?: never } |
  { href?: never; entries: readonly (readonly [label: string, href: string])[] }
);

const navigation: NavItem[] = [
  { label: "Rebulk Platform", href: "/platform" },
  { label: "Solutions", entries: solutions.map(({ name, slug }) => [name, `/solutions/${slug}`]) },
  { label: "Directories", entries: [["Transload facilities", "/transload-facilities"], ["Rail service providers", "/rail-service-providers"]] },
  { label: "Customers", href: "/customer-stories" },
  { label: "Resources", entries: [["Blog & whitepapers", "/blog"], ["Free tools", "/tools"], ["Conferences", "/conferences"], ["For shippers", "/for-shippers"]] },
  { label: "Company", entries: [["About Rebulk", "/about"], ["Software integrations", "/integrations/software"], ["Hardware integrations", "/integrations/hardware"], ["Security", "/security"], ["Brand & press", "/brand"]] },
];

export function Header() {
  const pathname = usePathname();
  return <HeaderNavigation key={pathname} pathname={pathname} />;
}

function HeaderNavigation({ pathname }: { pathname: string }) {
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) {
        setMenu(null);
        setMobile(false);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  function close() {
    setMobile(false);
    setMenu(null);
  }

  return <header ref={header} className="site-header" onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  }} onKeyDown={(event) => {
    if (event.key !== "Escape") return;
    if (menu) {
      header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"].nav-toggle')?.focus();
      setMenu(null);
    } else if (mobile) {
      mobileToggle.current?.focus();
      setMobile(false);
    }
  }}>
    <div className="shell header-inner">
      <Link href="/" className="wordmark" aria-label="Rebulk home" onClick={close}><Image src="/media/rebulk-wordmark-white.svg" width={129} height={32} alt="" loading="eager" /></Link>
      <button ref={mobileToggle} type="button" className="mobile-toggle" aria-expanded={mobile} aria-controls="primary-nav" aria-label={mobile ? "Close navigation" : "Open navigation"} onClick={() => { setMobile(!mobile); setMenu(null); }}><Icon name={mobile ? "close" : "menu"} /></button>
      <nav aria-label="Main navigation" id="primary-nav" className={mobile ? "nav is-open" : "nav"}>
        {navigation.map(({ label, href, entries }) => {
          const expanded = menu === label;
          const id = `nav-${label.toLowerCase().replaceAll(" ", "-")}`;
          const matchesPath = (target: string) => pathname === target || pathname.startsWith(`${target}/`);
          const active = entries ? entries.some(([, target]) => matchesPath(target)) : matchesPath(href) || (href === "/platform" && pathname.startsWith("/products/"));
          return <div className={active ? "nav-item is-active" : "nav-item"} key={label}>
            {entries ? <>
              <button className="nav-toggle" type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setMenu(expanded ? null : label)}>{label}<Icon name="chevron" size={14} /></button>
              <div id={id} className="nav-panel" hidden={!expanded}>{entries.map(([title, target]) => <Link href={target} key={target} aria-current={pathname === target ? "page" : undefined} onClick={close}>{title}<Icon name="arrow" size={16} /></Link>)}</div>
            </> : <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>{label}</Link>}
          </div>;
        })}
        <Link className="button primary mobile-demo" href="/contact" onClick={close}>Book a demo <Icon name="arrow" size={16} /></Link>
      </nav>
      <Link className="button primary header-demo" href="/contact">Book a demo <Icon name="arrow" size={16} /></Link>
    </div>
  </header>;
}

const logos = [
  ["Cicada Logistics", "cicada"], ["C&C Bulk Liquid Transfer", "cc-transfer"], ["McDonald Farms Enterprises", "mcdonald-farms"], ["Gravity Rail", "gravity-rail"],
  ["TransPort 360", "transport360"], ["Gooch Trucking", "gooch"], ["Ash Grove Cement", "ash-grove"], ["The Andersons", "andersons"],
];

export function CustomerLogos() {
  const list = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  const advance = useEffectEvent(() => move(1));
  function move(direction: number) {
    const rail = list.current;
    const item = rail?.firstElementChild;
    if (!rail || !item) return;
    const end = rail.scrollWidth - rail.clientWidth;
    const atEnd = rail.scrollLeft >= end - 2;
    const atStart = rail.scrollLeft <= 2;
    const left = direction === 1 && atEnd ? 0 : direction === -1 && atStart ? end : rail.scrollLeft + item.getBoundingClientRect().width * direction;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
  }
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || interacting || motion.matches) return;
    const interval = window.setInterval(() => {
      if (!motion.matches && document.visibilityState === "visible") advance();
    }, 4400);
    return () => window.clearInterval(interval);
  }, [paused, interacting]);

  return <section className="trust" aria-labelledby="trusted-label" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
  }}>
    <div className="trust-heading">
      <h2 id="trusted-label">Trusted by rail and bulk operators</h2>
      <div className="carousel-controls">
        <button type="button" aria-label="Previous customer logos" onClick={() => move(-1)} className="previous"><Icon name="arrow" size={15} /></button>
        <button type="button" aria-label="Next customer logos" onClick={() => move(1)}><Icon name="arrow" size={15} /></button>
        <button type="button" aria-label={paused ? "Play customer logos" : "Pause customer logos"} className="pause-motion" onClick={() => setPaused(!paused)}><Icon name={paused ? "play" : "pause"} size={15} /></button>
      </div>
    </div>
    <ul className="logo-track" ref={list} aria-label="Rebulk customers">
      {logos.map(([name, file]) => <li key={file}><Image src={`/media/${file}-white.png`} width={146} height={54} alt={name} /></li>)}
    </ul>
  </section>;
}
