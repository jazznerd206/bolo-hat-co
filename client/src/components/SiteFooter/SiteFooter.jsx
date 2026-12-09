import BrandLogo from '../BrandLogo/BrandLogo.jsx'
import styles from './SiteFooter.module.css'

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a href="#top" aria-label="BOLO Hat Co. home"><BrandLogo variant="header" alt="" /></a>
        <p>Handmade in Seattle, WA · Est. 2026</p>
        <nav aria-label="Footer navigation" className={styles.nav}>
          <a href="#custom">Custom hats</a>
          <a href="#hats">The hats</a>
          <a href="#craft">Our craft</a>
        </nav>
        <span className={styles.note}>BOLO Hat Co.</span>
      </div>
    </footer>
  )
}
