import SiteHeader from '../../components/SiteHeader/SiteHeader.jsx'
import SiteFooter from '../../components/SiteFooter/SiteFooter.jsx'
import logo from '../../assets/bolo/logo.png'
import midnight from '../../assets/bolo/midnight.webp'
import olive from '../../assets/bolo/olive.webp'
import styles from './LandingPage.module.css'

const hats = [
  { name: 'Midnight', description: 'Deep blue felt · Copper-toned band detail', image: midnight, alt: 'Dark blue wide-brim hat with a braided copper-toned accent' },
  { name: 'Olive', description: 'Earthy green felt · Brown leather band', image: olive, alt: 'Olive green wide-brim hat with a brown band' },
]

export default function LandingPage() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <img className={styles.logo} src={logo} width="174" height="178" alt="BOLO Hat Co. — Est. 2026 — Handmade in Seattle, WA" />
            <p className={styles.eyebrow}>Made by hand. Worn your way.</p>
            <h1 id="hero-title">Character comes<br />with the brim.</h1>
            <p className={styles.intro}>Handmade hats from Seattle, Washington. An appreciation for the details that make a hat your own.</p>
            <a className={styles.cta} href="#hats">Explore the hats <span aria-hidden="true">↘</span></a>
          </div>
          <figure className={styles.heroVisual}>
            <img src={midnight} alt={hats[0].alt} width="300" height="251" fetchPriority="high" />
            <figcaption>From the workbench / Seattle, WA</figcaption>
          </figure>
        </section>
        <section id="hats" className={styles.collection} aria-labelledby="hats-title">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>01 / From the bench</p>
            <h2 id="hats-title">A study in character.</h2>
            <p>Two expressions of the BOLO aesthetic.</p>
          </div>
          <div className={styles.grid}>
            {hats.map((hat) => (
              <figure className={styles.hat} key={hat.name}>
                <img src={hat.image} alt={hat.alt} width="300" height={hat.name === 'Midnight' ? 251 : 234} loading="lazy" />
                <figcaption><h3>{hat.name}</h3><p>{hat.description}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section id="craft" className={styles.craft} aria-labelledby="craft-title">
          <div className={styles.craftInner}>
            <div>
              <p className={styles.eyebrow}>02 / The craft</p>
              <h2 id="craft-title">It's all in the details.</h2>
            </div>
            <p>From the shape of the crown to the curve of the brim, the band and the finishing touches, every detail has a place. BOLO Hat Co. was established in 2026 in Seattle, Washington.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
