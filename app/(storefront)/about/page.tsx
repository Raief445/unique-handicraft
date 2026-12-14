import styles from "./about.module.css";
import Link from "next/link";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Jodhpur Furniture Manufacturer",
  description:
    "Learn about Unique Timber & Handicraft, a Jodhpur-based solid wood furniture manufacturer and wholesale supplier specializing in handcrafted residential, hospitality, and commercial pieces across India.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Jodhpur Furniture Manufacturer",
    description:
      "Learn about Unique Timber & Handicraft, a Jodhpur-based solid wood furniture manufacturer and wholesale supplier specializing in handcrafted residential, hospitality, and commercial pieces across India.",
    url: "https://uniquehandicrafts.in/about",
    siteName: "Unique Timber & Handicraft",
    images: [
      {
        url: "https://i.postimg.cc/Vs46MpNq/logo.png",
        width: 1200,
        height: 630,
        alt: "About Unique Timber & Handicraft - Jodhpur Furniture Manufacturer",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Jodhpur Furniture Manufacturer",
    description:
      "Learn about Unique Timber & Handicraft, a Jodhpur-based solid wood furniture manufacturer and wholesale supplier.",
    images: ["https://i.postimg.cc/Vs46MpNq/logo.png"],
  },
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.eyebrow}>ABOUT UNIQUE TIMBER & HANDICRAFT</div>
          <h1>Rooted in Jodhpur.<br />Crafted for India.</h1>
          <div className={styles.heroFacts}>
            <p>Jodhpur, Rajasthan, India</p>
            <span className={styles.dot}>&middot;</span>
            <p>Handcrafted Solid Wood Workshop</p>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Story */}
        <section className={`${styles.section} ${styles.sectionConnectedBottom}`}>
          <div className={styles.editorialGrid}>
            <div className={styles.editorialHeadline}>
              <div className={styles.eyebrow}>OUR STORY</div>
              <h2>Furniture shaped by material, craft and place.</h2>
            </div>
            <div className={styles.editorialContent}>
              <div className={styles.narrowText}>
                <p>
                  Unique Timber & Handicraft operates from Jodhpur, Rajasthan — a city
                  renowned across India and globally for its exceptional woodcraft and artisanal traditions.
                </p>
                <p>
                  Our company was founded with a dedicated purpose: to bring the authentic quality of
                  Jodhpur&apos;s handcrafted solid wood furniture and decor to homes, retail spaces,
                  and commercial projects across India.
                </p>
                <p>
                  As a direct manufacturer and supplier, we partner with <Link href="/products" style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>retailers and wholesalers</Link>, interior designers, and <Link href="/custom-manufacturing" style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>commercial B2B clients</Link> to produce furniture that meets the highest standards of structural integrity and aesthetic character.
                </p>
              </div>
              <div className={styles.editorialStats}>
                <div className={styles.statItem}>
                  <strong>Solid Wood</strong>
                  <span>Seasoned Hardwoods</span>
                </div>
                <div className={styles.statItem}>
                  <strong>Jodhpur</strong>
                  <span>Rajasthan, India</span>
                </div>
                <div className={styles.statItem}>
                  <strong>Bespoke</strong>
                  <span>Custom Fabrication</span>
                </div>
                <div className={styles.statItem}>
                  <strong>Pan-India</strong>
                  <span>Direct Workshop Supply</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Crafted in Jodhpur */}
        <section className={`${styles.section} ${styles.sectionConnectedTop}`}>
          <div className={styles.editorialGrid}>
            <div className={styles.editorialHeadline}>
              <div className={styles.eyebrow}>CRAFTED IN JODHPUR</div>
              <h2>Made where craftsmanship is part of the place.</h2>
            </div>
            <div className={styles.editorialContent}>
              <div className={styles.narrowText}>
                <p>
                  Our manufacturing process is deeply connected to Jodhpur. We embrace the 
                  established woodcraft and artisanal traditions of the city, working with 
                  skilled craftsmen to create handcrafted furniture.
                </p>
                <p>
                  Every piece reflects a material-led making approach, blending traditional 
                  workmanship with contemporary requirements to deliver lasting quality.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className={`${styles.section} ${styles.sectionConnectedBottom}`}>
          <div className={styles.editorialHeadlineCentered}>
            <div className={styles.eyebrow}>OUR APPROACH</div>
          </div>
          <div className={styles.verticalSequence}>
            <div className={styles.sequenceItem}>
              <div className={styles.sequenceNumber}>01</div>
              <div className={styles.sequenceContent}>
                <h3>Manufacturing Excellence</h3>
                <p>
                  We control the manufacturing process from start to finish. Our focus is on the production of high-quality
                  furniture and handicraft items built to last.
                </p>
              </div>
            </div>
            <div className={styles.sequenceDivider} />
            <div className={styles.sequenceItem}>
              <div className={styles.sequenceNumber}>02</div>
              <div className={styles.sequenceContent}>
                <h3>Handcrafted Quality</h3>
                <p>
                  Each product is crafted by skilled artisans with attention to detail. The
                  handcrafted nature of our products gives them a unique character that machine production
                  cannot replicate.
                </p>
              </div>
            </div>
            <div className={styles.sequenceDivider} />
            <div className={styles.sequenceItem}>
              <div className={styles.sequenceNumber}>03</div>
              <div className={styles.sequenceContent}>
                <h3>Dedicated Support</h3>
                <p>
                  We work closely with our customers to ensure complete satisfaction. From initial enquiry
                  to final delivery, we are committed to providing an exceptional experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What We Make */}
        <section className={`${styles.section} ${styles.sectionConnectedTop}`}>
          <div className={styles.editorialHeadlineCentered}>
            <h2>What We Make</h2>
            <p className={styles.sectionSubtextCentered}>
              Our current product range includes furniture and handicraft items manufactured
              in Jodhpur. We continuously work on expanding our catalogue.
            </p>
          </div>
          <div className={styles.editorialList}>
            {[
              { name: "Coffee Tables", link: "/collections/wooden-coffee-tables" },
              { name: "Side Tables", link: "/collections/wooden-side-tables" },
              { name: "Round Tables", link: "/collections/round-tables" },
              { name: "Sideboards", link: "/collections/sideboards" },
              { name: "Storage Trunks", link: "/collections/trunks" },
              { name: "Wooden Stools", link: "/collections/wooden-stools" },
              { name: "Carved Mirror Frames", link: "/collections/mirror-frames" },
            ].map((category) => (
              <Link key={category.name} href={category.link} className={styles.listItem}>
                <span>{category.name}</span>
                <span className={styles.listArrow}>&rarr;</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className={`${styles.section} ${styles.ctaSection}`}>
          <div className={styles.ctaContent}>
            <h2>Let's build something together.</h2>
            <p>For wholesale supply, <Link href="/custom-manufacturing" style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>custom manufacturing</Link> and commercial projects, tell us what you're looking to create.</p>
            <div className={styles.ctaActions}>
              <Link href="/contact" className="btn-primary">DISCUSS YOUR REQUIREMENT</Link>
              <Link href="/products" className="btn-secondary">VIEW THE COLLECTION</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
