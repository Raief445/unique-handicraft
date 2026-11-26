import styles from "./international.module.css";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Indian Wooden Furniture Manufacturer | Unique Timber & Handicraft Jodhpur",
  },
  description:
    "Authentic solid wood furniture manufacturer in Jodhpur, India. Product sourcing, wholesale supply, and custom timber manufacturing for international furniture importers, wholesalers, retailers, and interior designers.",
  alternates: {
    canonical: "/international-b2b-furniture-enquiries",
  },
  openGraph: {
    title: "Indian Wooden Furniture Manufacturer | Unique Timber & Handicraft Jodhpur",
    description:
      "Authentic solid wood furniture manufacturer in Jodhpur, India. Product sourcing, wholesale supply, and custom timber manufacturing for international buyers.",
    url: "https://uniquehandicrafts.in/international-b2b-furniture-enquiries",
    siteName: "Unique Timber & Handicraft",
    images: [
      {
        url: "https://i.postimg.cc/Vs46MpNq/logo.png",
        width: 1200,
        height: 630,
        alt: "Indian Wooden Furniture Manufacturer - Unique Timber & Handicraft Jodhpur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian Wooden Furniture Manufacturer | Unique Timber & Handicraft Jodhpur",
    description:
      "Authentic solid wood furniture manufacturer in Jodhpur, India. Sourcing and made-to-order manufacturing for international buyers.",
    images: ["https://i.postimg.cc/Vs46MpNq/logo.png"],
  },
};

const buyerSegments = [
  {
    title: "Furniture Importers & Wholesalers",
    desc: "Direct workshop collaboration for volume procurement of solid timber furniture lines, standardized collections, and custom batch fabrication with consistent joinery.",
  },
  {
    title: "Independent Furniture Retailers",
    desc: "Distinctive handcrafted pieces featuring natural wood grains, hand-rubbed finishes, and artisanal character to differentiate showroom collections.",
  },
  {
    title: "Interior Designers & Architects",
    desc: "Bespoke dimensions, project-specific finishes, and material-aligned furniture ensembles designed to meet demanding residential and commercial specifications.",
  },
  {
    title: "Hospitality & Commercial Specifiers",
    desc: "Durable solid hardwood tables, storage credenzas, and accent pieces manufactured to withstand demanding commercial environments while retaining warm tactile luxury.",
  },
];

const verifiedTimbers = [
  {
    name: "Solid Mango Wood",
    desc: "Dense, characterful hardwood renowned for expressive grain patterns, environmental sustainability, and receptiveness to rich walnut, espresso, and rustic distressed finishes.",
  },
  {
    name: "Solid Walnut Wood",
    desc: "Celebrated for deep tonal warmth, smooth grain movement, and refined luxury; ideal for sculptural sideboards, refined tables, and statement credenzas.",
  },
  {
    name: "Solid Oak Wood",
    desc: "Durable open-grain hardwood offering exceptional structural integrity, crisp architectural edges, and timeless contemporary appeal.",
  },
  {
    name: "Seasoned Hardwoods",
    desc: "Properly dried and moisture-regulated native hardwoods selected specifically for structural framing, table bases, and durable joinery.",
  },
];

const sourcingSteps = [
  {
    number: "01",
    title: "Requirement Consultation",
    desc: "Share your catalog selections, CAD drawings, reference imagery, target dimensions, timber preferences, and estimated batch quantities with our team.",
  },
  {
    number: "02",
    title: "Technical Review & Commercial Feasibility",
    desc: "Our workshop masters evaluate timber joinery, structural proportion, hardware compatibility, and finishing feasibility to provide a clear technical assessment and unit estimate.",
  },
  {
    number: "03",
    title: "Prototyping & Finish Swatch Verification",
    desc: "For bespoke projects or volume batches, sample pieces and wood finish swatches can be crafted for physical inspection and final sign-off prior to series production.",
  },
  {
    number: "04",
    title: "Workshop Production & Quality Control",
    desc: "Furniture is handcrafted in our Jodhpur workshop using seasoned timber, hand assembly, and multi-stage hand finishing, with strict checks for dimensional accuracy and stability.",
  },
  {
    number: "05",
    title: "Packaging Assessment & Factory-Gate Handover",
    desc: "Pieces receive protective cushioning. Protective wooden crating can be arranged for selected projects, subject to product specifications, packaging requirements, and individual confirmation. We can coordinate with your nominated freight forwarder for dispatch planning and factory-gate handover, subject to individual project arrangements.",
  },
];

const verifiedCategories = [
  { name: "Coffee Tables", href: "/collections/wooden-coffee-tables" },
  { name: "Side & Accent Tables", href: "/collections/wooden-side-tables" },
  { name: "Round Tables", href: "/collections/round-tables" },
  { name: "Sideboards & Credenzas", href: "/collections/sideboards" },
  { name: "Storage Trunks", href: "/collections/trunks" },
  { name: "Wooden Stools", href: "/collections/wooden-stools" },
  { name: "Mirror Frames", href: "/collections/mirror-frames" },
  { name: "Custom Manufacturing", href: "/custom-manufacturing" },
];

export default function InternationalB2bPage() {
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
        name: "International B2B Furniture Enquiries",
        item: "https://uniquehandicrafts.in/international-b2b-furniture-enquiries",
      },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Indian Wooden Furniture Manufacturer | Unique Timber & Handicraft Jodhpur",
    description:
      "Authentic solid wood furniture manufacturer in Jodhpur, India. Product sourcing, wholesale supply, and custom timber manufacturing for international buyers.",
    url: "https://uniquehandicrafts.in/international-b2b-furniture-enquiries",
    publisher: {
      "@type": "Organization",
      name: "Unique Timber & Handicraft",
      url: "https://uniquehandicrafts.in",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jodhpur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.eyebrow}>INTERNATIONAL SOURCING & B2B DISCOVERY</div>
          <h1>Indian Wooden Furniture Manufacturer in Jodhpur, Rajasthan</h1>
          <p className={styles.heroSubtitle}>
            Unique Timber & Handicraft is an authentic solid wood furniture workshop based in Jodhpur, India. International buyers are welcome to contact us to discuss product sourcing and potential supply requirements.
          </p>
          <div className={styles.heroActions}>
            <Link href="/products" className={styles.primaryCta}>
              Explore Product Catalog
            </Link>
            <Link href="/contact" className={styles.secondaryCta}>
              Discuss Sourcing Requirements
            </Link>
          </div>
        </div>
      </section>

      {/* Overview & Jodhpur Heritage */}
      <section className={styles.section}>
        <div className={`container ${styles.contentNarrow}`}>
          <div className={styles.eyebrow}>WORKSHOP HERITAGE</div>
          <h2 className={styles.sectionHeading}>
            Authentic Solid Wood Craftsmanship from the Heart of Rajasthan
          </h2>
          <p className={styles.bodyText}>
            Jodhpur is globally renowned as India’s primary cluster for artisanal woodworking, handcrafted furniture, and architectural timbercraft. At Unique Timber & Handicraft, we build directly upon this living tradition, transforming seasoned hardwoods into enduring furniture pieces with balanced proportions and meticulous surface finishing.
          </p>
          <p className={styles.bodyText}>
            We operate as an independent manufacturing workshop rather than a trading intermediary. Every piece in our collection is produced with authentic timber joinery, hand-sanded profiles, and specialized protective coatings developed to highlight natural grain variation.
          </p>

          <div className={styles.buyerGrid}>
            {buyerSegments.map((seg) => (
              <div key={seg.title} className={styles.buyerItem}>
                <h3 className={styles.buyerTitle}>{seg.title}</h3>
                <p className={styles.buyerDesc}>{seg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Timber Species */}
      <section className={styles.section}>
        <div className={`container ${styles.contentNarrow}`}>
          <div className={styles.eyebrow}>MATERIAL HONESTY</div>
          <h2 className={styles.sectionHeading}>
            Solid Seasoned Hardwoods & Architectural Finishes
          </h2>
          <p className={styles.bodyText}>
            We strictly work with authentic, properly seasoned hardwoods. Our timber is kiln-dried and conditioned to ensure structural stability across varying climates and moisture levels before workshop shaping begins.
          </p>

          <div className={styles.timberList}>
            {verifiedTimbers.map((timber) => (
              <div key={timber.name} className={styles.timberCard}>
                <h3 className={styles.timberName}>{timber.name}</h3>
                <p className={styles.timberDesc}>{timber.desc}</p>
              </div>
            ))}
          </div>

          <p className={styles.bodyText}>
            Finishing choices include hand-rubbed oil, natural matte protective lacquers, rich espresso and dark walnut stains, and artisanal distressed surfaces. Complementary materials such as natural black marble surfaces are also integrated into select designs.
          </p>
        </div>
      </section>

      {/* Sourcing & Collaboration Workflow */}
      <section className={styles.section}>
        <div className={`container ${styles.contentNarrow}`}>
          <div className={styles.eyebrow}>TRANSPARENT PROCESS</div>
          <h2 className={styles.sectionHeading}>
            How International Buyers Can Engage with Our Workshop
          </h2>
          <p className={styles.bodyText}>
            Whether you are evaluating pieces from our active furniture collections or looking to develop bespoke designs through our made-to-order manufacturing, we follow a methodical, transparent collaboration process:
          </p>

          <div className={styles.workflowList}>
            {sourcingSteps.map((step) => (
              <div key={step.number} className={styles.workflowItem}>
                <div className={styles.stepNumber}>{step.number}</div>
                <div className={styles.stepContent}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Honest Operational Notice */}
          <div className={styles.noticeBox}>
            <div className={styles.noticeTitle}>Operational & Logistics Transparency</div>
            <p className={styles.noticeText}>
              We operate exclusively from our registered workshop in Jodhpur, Rajasthan, India. International engagements are conducted on an individual project basis. We can coordinate with your nominated freight forwarder for dispatch planning and factory-gate handover, subject to individual project arrangements. Please note that we do not provide direct international shipping, export customs clearance, export documentation, or freight payment services. Packaging requirements, including optional protective wooden crating, and associated costs are assessed separately for each project.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className={styles.section}>
        <div className={`container ${styles.contentNarrow}`}>
          <div className={styles.eyebrow}>EXPLORE OUR WORK</div>
          <h2 className={styles.sectionHeading}>
            Explore Our Handcrafted Furniture Collections
          </h2>
          <p className={styles.bodyText}>
            Browse our verified production catalog to review designs, dimensions, and craftsmanship details. Pieces can be added directly to your enquiry cart to request a trade consultation.
          </p>

          <div className={styles.categoryLinks}>
            {verifiedCategories.map((cat) => (
              <Link key={cat.name} href={cat.href} className={styles.catPill}>
                {cat.name} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.sectionLast}>
        <div className={`container ${styles.ctaWrapper}`}>
          <div className={styles.eyebrow}>GET IN TOUCH</div>
          <h2>Discuss Your Product Sourcing Requirements</h2>
          <p>
            Share your project drawings, collection interests, or commercial supply requirements. Our team in Jodhpur will review your specifications and respond with detailed feasibility and quotation details.
          </p>
          <div className={styles.heroActions}>
            <Link href="/contact" className={styles.primaryCta}>
              Initiate a Sourcing Enquiry
            </Link>
            <Link href="/products" className={styles.secondaryCta}>
              Browse Full Catalog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
