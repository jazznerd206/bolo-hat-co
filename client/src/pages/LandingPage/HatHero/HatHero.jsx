import midnight from '../../../assets/bolo/midnight.webp'
import olive from '../../../assets/bolo/olive.webp'
import styles from './HatHero.module.css'

export default function HatHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.photographs} aria-hidden="true">
        <img src={midnight} alt="" width="300" height="251" fetchPriority="high" />
        <img src={olive} alt="" width="300" height="234" />
      </div>
      <div className={styles.content}>
        <p className={styles.kicker}>Seattle, Washington · Est. 2026</p>
        <h1 id="hero-title">Made by hand.<br />Worn your way.</h1>
        <p>Handmade hats with a character all their own.</p>
        <a className={styles.link} href="#custom">Discover BOLO</a>
      </div>
    </section>
  )
}
