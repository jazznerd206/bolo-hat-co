import styles from './SiteFooter.module.css'

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>BOLO Hat Co. · Est. 2026</span>
        <span>Handmade in Seattle, WA</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
