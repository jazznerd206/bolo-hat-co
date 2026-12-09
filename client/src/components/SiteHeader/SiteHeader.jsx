import BrandLogo from '../BrandLogo/BrandLogo.jsx'
import styles from './SiteHeader.module.css'

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#main">Skip to content</a>
      <div className={styles.announcement}>Handmade in Seattle, Washington</div>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="BOLO Hat Co. home">
          <BrandLogo variant="header" alt="" />
        </a>
        <nav aria-label="Main navigation" className={styles.nav}>
          <a href="#custom">Custom hats</a>
          <a href="#hats">The hats</a>
          <a href="#craft">Our craft</a>
        </nav>
      </div>
    </header>
  )
}
