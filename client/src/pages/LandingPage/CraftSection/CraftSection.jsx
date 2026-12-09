import olive from '../../../assets/bolo/olive.webp'
import styles from './CraftSection.module.css'

export default function CraftSection() {
  return (
    <>
      <section id="custom" className={styles.intro} aria-labelledby="custom-title">
        <p className={styles.kicker}>BOLO Hat Co.</p>
        <h2 id="custom-title">A hat with character.</h2>
        <p className={styles.lead}>The shape of a crown. The sweep of a brim. The little details that make it yours. Handmade in Seattle, Washington.</p>
        <a className={styles.textLink} href="#craft">Explore the craft <span aria-hidden="true">↓</span></a>
      </section>
      <section id="craft" className={styles.craft} aria-labelledby="craft-title">
        <div className={styles.photo}>
          <img src={olive} alt="Olive green wide-brim hat on the BOLO workbench" width="300" height="234" loading="lazy" />
        </div>
        <div className={styles.copy}>
          <p className={styles.kicker}>From the workbench</p>
          <h2 id="craft-title">It's all in the details.</h2>
          <p>Every hat begins with a form and a vision. From the crown to the band, we celebrate the small decisions that make a handmade hat feel personal.</p>
          <a className={styles.button} href="#hats">See the hats</a>
        </div>
      </section>
    </>
  )
}
