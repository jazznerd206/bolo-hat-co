import midnight from '../../../assets/bolo/midnight.webp'
import olive from '../../../assets/bolo/olive.webp'
import styles from './HatCollection.module.css'

const hats = [
  { name: 'Midnight', description: 'Deep blue felt · Copper-toned band detail', image: midnight, height: 251, alt: 'Dark blue wide-brim hat with a braided copper-toned accent' },
  { name: 'Olive', description: 'Earthy green felt · Brown leather band', image: olive, height: 234, alt: 'Olive green wide-brim hat with a brown band' },
]

export default function HatCollection() {
  return (
    <section id="hats" className={styles.collection} aria-labelledby="hats-title">
      <header className={styles.heading}>
        <p>From the BOLO bench</p>
        <h2 id="hats-title">The hats</h2>
        <span>A closer look at our work.</span>
      </header>
      <div className={styles.grid}>
        {hats.map((hat) => (
          <figure className={styles.hat} key={hat.name}>
            <img src={hat.image} alt={hat.alt} width="300" height={hat.height} loading="lazy" />
            <figcaption>
              <h3>{hat.name}</h3>
              <p>{hat.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
