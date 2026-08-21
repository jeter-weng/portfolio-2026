import Link from "next/link";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.wordmark}>
        Jeter W.
      </Link>
      <nav className={styles.nav}>
        <Link href="/about">Info</Link>
        <Link href="#contact">Contact</Link>
      </nav>
    </header>
  );
}
