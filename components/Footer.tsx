import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.footerBrand}>
          <h3>The Heritage of Jodhpur. Handcrafted for the World.</h3>
          <p>Unique Timber & Handicraft</p>
          <p>Solid Wood Furniture & Handicrafts</p>
          <a href="mailto:uniquetimberhandicraftjodhpur@gmail.com" className={styles.footerEmail}>
            uniquetimberhandicraftjodhpur@gmail.com
          </a>
        </div>
        
        <div className={styles.footerLinks}>
          <div className={styles.linkColumn}>
            <h4>Collections</h4>
            <ul>
              <li><Link href="/collections/wooden-coffee-tables">Coffee Tables</Link></li>
              <li><Link href="/collections/wooden-side-tables">Side Tables</Link></li>
              <li><Link href="/collections/round-tables">Round Tables</Link></li>
              <li><Link href="/collections/sideboards">Sideboards</Link></li>
              <li><Link href="/collections/trunks">Storage Trunks</Link></li>
            </ul>
          </div>
          <div className={styles.linkColumn}>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/capabilities">Capabilities</Link></li>
              <li><Link href="/custom-manufacturing">Custom Manufacturing</Link></li>
              <li><Link href="/international-b2b-furniture-enquiries">International Sourcing</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className={styles.copyright}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Unique Timber & Handicraft. All rights reserved. Jodhpur, Rajasthan, India.</p>
        </div>
      </div>
    </footer>
  );
}
