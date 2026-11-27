import type { ReactNode } from "react";
import { address, email, nav, phoneDisplay, phoneHref } from "./site-data";
import { MobileMenu } from "./mobile-menu";
import styles from "./site-shell.module.css";

const pricing = "/order-electric-shoe-shine-machines";

function Logo() {
  return (
    <a className={styles.brand} href="/" aria-label="ShoeShiner home">
      <img src="/legacy-assets/shoeshiner-1-297d9a2fb3.png" width="36" height="36" alt="" />
      <span>Shoe<span className={styles.brandAccent}>Shiner</span></span>
    </a>
  );
}

function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <div className={styles.headerInner}>
        <Logo />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className={styles.quote} href={pricing}>Request pricing</a>
        <MobileMenu links={nav} />
      </div>
    </header>
  );
}

const footerGroups = [
  { title: "Products & support", links: [
    ["Compare machines", "/automatic-shoe-polishing-machines"],
    ["Polishing cream", "/shoe-polish-and-shine-cream-refill"],
    ["Facility signs", "/shoe-polishing-signs"],
    ["Replacement parts", "/replacement-parts-for-shoe-shine-machines"],
    ["Warranty", "/shoe-shine-machines-warranty"],
  ] },
  { title: "Plan a purchase", links: [
    ["Facilities", "/facilities"], ["Canadian locations", "/locations"],
    ["Buying guides", "/guides"], ["Request pricing", pricing],
  ] },
  { title: "Company", links: [
    ["About ShoeShiner", "/about-electric-shoe-shine-machines"],
    ["Featured clients", "/facilities-that-use-shoe-polishing-machines"],
    ["Privacy & terms", "/legal"],
  ] },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerContact}>
          <Logo />
          <p>Commercial shoe care across Canada.</p>
          <a href={phoneHref}>{phoneDisplay}</a>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        {footerGroups.map(({ title, links }) => (
          <nav key={title} aria-label={title} className={styles.footerGroup}>
            <h2>{title}</h2>
            <ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className={styles.footerBase}>
        <span>© {new Date().getFullYear()} Facility Unlimited Corp.</span><address>{address}</address>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <><Header />{children}<Footer /></>;
}
