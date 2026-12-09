import SiteHeader from '../../components/SiteHeader/SiteHeader.jsx'
import SiteFooter from '../../components/SiteFooter/SiteFooter.jsx'
import HatHero from './HatHero/HatHero.jsx'
import CraftSection from './CraftSection/CraftSection.jsx'
import HatCollection from './HatCollection/HatCollection.jsx'
import styles from './LandingPage.module.css'

export default function LandingPage() {
  return (
    <div id="top" className={styles.page}>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <HatHero />
        <CraftSection />
        <HatCollection />
      </main>
      <SiteFooter />
    </div>
  )
}
