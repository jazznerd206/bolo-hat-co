import logo from '../../assets/bolo/logo-mark.svg'
import styles from './BrandLogo.module.css'

export default function BrandLogo({ variant = 'hero', alt = 'BOLO Hat Co.' }) {
  return (
    <img
      className={variant === 'header' ? styles.header : styles.hero}
      src={logo}
      width="1000"
      height="465"
      alt={alt}
    />
  )
}
