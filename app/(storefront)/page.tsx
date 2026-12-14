import Link from "next/link";
import Image from "next/image";
import prisma from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";
import PremiumStats from "@/components/PremiumStats";
import WhyUniqueTimber from "@/components/WhyUniqueTimber";
import ManufacturingProcess from "@/components/ManufacturingProcess";
import GlobalB2b from "@/components/GlobalB2b";
import styles from "./page.module.css";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import { getCollectionBySlug } from "@/lib/collections";

export const metadata: Metadata = {
  title: {
    absolute: "Furniture Manufacturer in Jodhpur | Unique Timber & Handicraft",
  },
  description:
    "Explore wooden furniture and handcrafted pieces from Unique Timber & Handicraft, a Jodhpur-based manufacturer serving buyers across India. Enquire about products and custom requirements.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Furniture Manufacturer in Jodhpur | Unique Timber & Handicraft",
    description:
      "Explore wooden furniture and handcrafted pieces from Unique Timber & Handicraft, a Jodhpur-based manufacturer serving buyers across India. Enquire about products and custom requirements.",
    url: "https://uniquehandicrafts.in",
    siteName: "Unique Timber & Handicraft",
    images: [
      {
        url: "https://i.postimg.cc/Vs46MpNq/logo.png",
        width: 1200,
        height: 630,
        alt: "Unique Timber & Handicraft - Furniture Manufacturer in Jodhpur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furniture Manufacturer in Jodhpur | Unique Timber & Handicraft",
    description:
      "Explore wooden furniture and handcrafted pieces from Unique Timber & Handicraft, a Jodhpur-based manufacturer serving buyers across India.",
    images: ["https://i.postimg.cc/Vs46MpNq/logo.png"],
  },
};

// Cache the page and revalidate every 60 seconds (ISR) for instant loading
export const revalidate = 60;

export default async function Home() {
  // Fetch categories, featured products, and hero product in parallel
  const [categories, featuredProducts, heroProductData] = await Promise.all([
    prisma.category.findMany({
      where: {
        status: "ACTIVE",
        showOnHome: true
      },
      orderBy: { displayOrder: "asc" },
    }),
    prisma.product.findMany({
      where: {
        status: "PUBLISHED",
        featured: true,
      },
      include: {
        images: {
          where: { imageType: "MAIN" },
          take: 1,
        },
      },
      orderBy: [
        { featuredOrder: "asc" },
        { displayOrder: "asc" },
        { createdAt: "desc" },
      ],
      take: 8,
    }),
    prisma.product.findFirst({
      where: { status: "PUBLISHED", isHero: true },
      include: { images: { where: { imageType: "MAIN" }, take: 1 } },
    })
  ]);

  const fallbackSvg = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%20600%20400%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23F0EEE9%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224%22%20fill%3D%22%233A2F28%22%20text-anchor%3D%22middle%22%20dy%3D%22.3em%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E";

  const formattedProducts = featuredProducts.map((p) => ({
    id: p.id,
    name: p.name,
    productCode: p.productCode,
    shortDescription: p.shortDescription,
    mainImage: p.images[0]?.imageUrl || fallbackSvg,
    length: p.length,
    width: p.width,
    height: p.height,
    dimensionUnit: p.dimensionUnit,
    material: p.material,
  }));

  const mainHeroImage = heroProductData?.images[0]?.imageUrl || formattedProducts[0]?.mainImage || fallbackSvg;

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <Image src={mainHeroImage} alt="Handcrafted solid wood furniture manufactured by Unique Timber & Handicraft in Jodhpur, Rajasthan" fill priority sizes="100vw" className={styles.heroImgFitted} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <ScrollReveal direction="up" delay={0}>
            <h1>The Heritage of Jodhpur. Handcrafted for the World.</h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={150}>
            <div className={styles.heroTags}>
              <span>Jodhpur, Rajasthan</span>
              <span>·</span>
              <span>Solid Wood Manufacturing</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <div className={styles.heroActions}>
              <Link href="/products" className="btn-primary">
                Explore Products
              </Link>
              <Link href="/contact" className={styles.btnPrimaryOutline}>
                Start an Enquiry
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.aboutSnippetSection}>
        <div className={`container ${styles.aboutSnippetContent}`}>
          <ScrollReveal direction="up" className={styles.aboutSnippetText}>
            <h2>Your Trusted Partner in Premium Furniture Manufacturing.</h2>
            <p>
              Unique Timber & Handicraft is a Jodhpur-based furniture manufacturing workshop specializing in solid wood furniture and handcrafted architectural pieces. As a dedicated manufacturer and supplier serving wholesale, commercial, and custom B2B requirements across India, we produce durable, handcrafted solid wood pieces designed for retail collections, hospitality interiors, and residential spaces. Our artisans combine traditional Jodhpur woodworking techniques with precision joinery to create pieces built to endure.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <PremiumStats />

      {categories.length > 0 && (
        <section className={styles.categoriesSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} text-center`}>Collections</h2>
            </div>
            <div className={styles.categoriesGrid}>
              {categories.map((cat, index) => {
                const isWide = cat.name === 'Trunks' || cat.name === 'Sideboards';
                const collectionSlug = getCollectionBySlug(cat.slug)?.primarySlug || cat.slug;
                return (
                  <ScrollReveal key={cat.id} delay={index * 100} direction="up" className={isWide ? styles.wideCategoryItem : styles.categoryItem}>
                    <Link href={`/collections/${collectionSlug}`} className={styles.categoryCard}>
                      <div className={styles.catImageWrapper}>
                        <Image
                          src={cat.image || fallbackSvg}
                          alt={`${cat.name} — Solid Wood Furniture by Unique Timber & Handicraft Jodhpur`}
                          fill
                          sizes={isWide ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"}
                          className={styles.catImgFitted}
                        />
                      </div>
                      <div className={styles.catInfo}>
                        <h3>{cat.name}</h3>
                        <span className={styles.exploreLink} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Explore Collection <ArrowRight size={14} /></span>
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {formattedProducts.length > 0 && (
        <section className={styles.featuredSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} text-center`}>Featured Pieces</h2>
            </div>
            <div className={styles.productsGrid}>
              {formattedProducts.map((product, index) => (
                <ScrollReveal key={product.id} delay={index * 100} direction="up">
                  <ProductCard product={product} priority={index < 4} />
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal delay={200}>
              <div className="text-center mt-4">
                <Link href="/products" className="btn-secondary">
                  View Catalogue
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      <WhyUniqueTimber />

      <ManufacturingProcess />



      <GlobalB2b />
    </div>
  );
}
