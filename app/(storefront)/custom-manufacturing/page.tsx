import styles from "./custom.module.css";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Custom Furniture Manufacturer India & Jodhpur | Unique Timber & Handicraft",
  },
  description:
    "Bespoke custom wood manufacturing and timber fabrication in Jodhpur, India. Serving retailers, wholesalers, interior designers, and hospitality projects with made-to-order furniture.",
  alternates: {
    canonical: "/custom-manufacturing",
  },
  openGraph: {
    title: "Custom Furniture Manufacturer India & Jodhpur | Unique Timber & Handicraft",
    description:
      "Bespoke custom wood manufacturing and timber fabrication in Jodhpur, India. Serving retailers, wholesalers, interior designers, and hospitality projects with made-to-order furniture.",
    url: "https://uniquehandicrafts.in/custom-manufacturing",
    siteName: "Unique Timber & Handicraft",
    images: [
      {
        url: "https://i.postimg.cc/Vs46MpNq/logo.png",
        width: 1200,
        height: 630,
        alt: "Custom Furniture Manufacturer India - Unique Timber & Handicraft Jodhpur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Furniture Manufacturer India & Jodhpur | Unique Timber & Handicraft",
    description:
      "Bespoke custom wood manufacturing and timber fabrication in Jodhpur, India.",
    images: ["https://i.postimg.cc/Vs46MpNq/logo.png"],
  },
};

const process = [
  {
    step: "01",
    title: "Share Your Drawing or Reference",
    desc: "Send your design sketches, CAD drawings, reference photographs, target dimensions, and timber preferences. We review project feasibility and provide an initial material consultation.",
  },
  {
    step: "02",
    title: "Technical Review & Specification",
    desc: "Our workshop masters review timber joinery, grain orientation, hardware requirements, and finish options to ensure structural longevity and aesthetic fidelity.",
  },
  {
    step: "03",
    title: "Sample & Prototype Development",
    desc: "For commercial projects, hospitality collections, and wholesale production batches, a prototype or material swatch can be produced for physical verification.",
  },
  {
    step: "04",
    title: "Timber Seasoning & Precision Joinery",
    desc: "We use properly seasoned hardwoods (including Mango, Sheesham, and Walnut). Pieces are shaped using traditional Rajasthani joinery and modern precision techniques.",
  },
  {
    step: "05",
    title: "Hand Detailing & Multi-Stage Finishing",
    desc: "Every custom piece receives hand-sanded surface preparation followed by natural oils, wax, durable PU sealers, or antiqued distressed finishes per project specifications.",
  },
  {
    step: "06",
    title: "Rigorous Inspection & Packaging",
    desc: "Before dispatch, dimensions, stability, and finish consistency are checked against the approved specifications, followed by multi-layer protective packaging.",
  },
  {
    step: "07",
    title: "Pan-India Delivery & Dispatch",
    desc: "Coordinated with trusted freight carriers for delivery across all 28 Indian states. Protective wooden crating can be arranged for selected projects, subject to product specifications and individual confirmation.",
  },
];

export default function CustomManufacturingPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://uniquehandicrafts.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Custom Manufacturing",
        item: "https://uniquehandicrafts.in/custom-manufacturing",
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.eyebrow}>BESPOKE TIMBER FABRICATION</div>
          <h1>Custom Furniture Manufacturer in Jodhpur, Serving India.</h1>
          <p>
            From custom dimensions and specialized wood finishes to full-scale commercial fabrication, we manufacture bespoke furniture tailored around your exact project requirements.
          </p>
          <Link href="/contact" className={styles.heroCta}>
            START A CUSTOM ENQUIRY
          </Link>
        </div>
      </div>

      <div className="container">
        <section className={styles.intro}>
          <div className={styles.eyebrow}>MADE-TO-ORDER EXPERTISE</div>
          <h2>Collaborative Wood Manufacturing for Trade & Commercial Clients</h2>
          <div className={styles.introContent}>
            <p>
              Looking for a reliable <strong>custom furniture manufacturer in India</strong>? Unique Timber & Handicraft operates a fully equipped woodworking workshop in Jodhpur, Rajasthan. We partner with interior designers, architects, retail brands, and commercial buyers across India to turn technical drawings and design concepts into enduring solid wood furniture.
            </p>
            <p>
              Whether you need to adapt existing designs from our <Link href="/collections/wooden-coffee-tables" style={{ textDecoration: "underline", color: "var(--color-primary)" }}>Coffee Tables</Link> and <Link href="/collections/sideboards" style={{ textDecoration: "underline", color: "var(--color-primary)" }}>Sideboards</Link> collections, or require complete ground-up <strong>custom timber fabrication</strong> from architectural blueprints, our skilled craftsmen deliver precision joinery and genuine material authenticity.
            </p>
          </div>
        </section>

        {/* Who We Work With */}
        <section style={{ maxWidth: "800px", margin: "0 auto 5rem" }}>
          <div className={styles.eyebrow}>PROJECT PROFILES</div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", color: "var(--color-primary)", marginBottom: "2rem", fontWeight: 400 }}>
            Who We Manufacture For
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
            <div style={{ padding: "1.75rem", backgroundColor: "#faf8f5", border: "1px solid var(--color-border)" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", color: "var(--color-primary)", marginBottom: "0.75rem" }}>
                Furniture Retailers & Showrooms
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--color-text)", margin: 0 }}>
                Develop private-label collections with proprietary proportions and exclusive finishes. We maintain consistent finish batches for ongoing catalogue replenishment.
              </p>
            </div>

            <div style={{ padding: "1.75rem", backgroundColor: "#faf8f5", border: "1px solid var(--color-border)" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", color: "var(--color-primary)", marginBottom: "0.75rem" }}>
                Interior Designers & Architects
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--color-text)", margin: 0 }}>
                Fabricate site-specific focal pieces, statement tables, and built-to-scale wooden accents that harmonize seamlessly with your project&apos;s architectural palette.
              </p>
            </div>

            <div style={{ padding: "1.75rem", backgroundColor: "#faf8f5", border: "1px solid var(--color-border)" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", color: "var(--color-primary)", marginBottom: "0.75rem" }}>
                Hospitality & Commercial Spaces
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--color-text)", margin: 0 }}>
                Contract-grade solid wood tables, seating, and storage built to withstand heavy daily use in boutique resorts, restaurants, and heritage hotel properties.
              </p>
            </div>

            <div style={{ padding: "1.75rem", backgroundColor: "#faf8f5", border: "1px solid var(--color-border)" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", color: "var(--color-primary)", marginBottom: "0.75rem" }}>
                Wholesalers & Bulk Project Buyers
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--color-text)", margin: 0 }}>
                Direct-from-workshop wholesale pricing, volume timber procurement, and Pan-India delivery across all 28 Indian states. Protective wooden crating can be arranged for selected projects, with packaging requirements and costs assessed separately. International buyers are also invited to discuss sourcing on our <Link href="/international-b2b-furniture-enquiries" style={{ textDecoration: "underline", color: "var(--color-primary)" }}>International B2B Sourcing</Link> portal.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.processSection}>
          <div className={styles.processHeader}>
            <div className={styles.eyebrow}>STEP-BY-STEP WORKFLOW</div>
            <h2>The Custom Manufacturing Process</h2>
          </div>
          <div className={styles.processSteps}>
            {process.map((step, index) => (
              <div key={step.step}>
                <div className={styles.processStep}>
                  <div className={styles.stepNumber}>{step.step}</div>
                  <div className={styles.stepContent}>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </div>
                {index < process.length - 1 && <div className={styles.stepDivider} />}
              </div>
            ))}
          </div>
        </section>

        <section className={styles.note}>
          <p>
            <strong>Project Note:</strong> Timelines, minimum order specifications, and freight schedules vary depending on timber selection and fabrication complexity. We maintain transparent communication and formal quotations before commencing any production run.
          </p>
        </section>

        <section className={styles.ctaSection}>
          <h2>Ready to Discuss Your Project?</h2>
          <p>
            Send us your drawing files, target quantities, or reference images. Our Jodhpur manufacturing team will evaluate the specifications and provide a detailed estimate.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn-primary">
              REQUEST WORKSHOP QUOTE
            </Link>
            <Link href="/products" className="btn-secondary">
              BROWSE STANDARD COLLECTIONS
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
