import { phoneDisplay, phoneHref } from "./site-data";
import styles from "./site-shell.module.css";

export function MobileMenu({ links }: { links: [string, string][] }) {
  return (
    <div className={styles.mobileMenu}>
      <button type="button" popoverTarget="mobile-navigation" aria-label="Main menu">
        <span /><span /><span />
      </button>
      <nav popover="auto" id="mobile-navigation" aria-label="Mobile navigation">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        <a className={styles.call} href={phoneHref}>Call {phoneDisplay}</a>
      </nav>
    </div>
  );
}
