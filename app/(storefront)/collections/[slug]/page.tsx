import prisma from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import {
  getCollectionBySlug,
  getAllCollectionRoutes,
  COLLECTIONS_DATA,
} from "@/lib/collections";
import styles from "./collection.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const revalidate = 3600; // Cache for 1 hour

const SITE_ORIGIN = "https://uniquehandicrafts.in";

export async function generateStaticParams() {
  const routes = getAllCollectionRoutes();
  return routes.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const config = getCollectionBySlug(params.slug);
  if (!config) {
    return {
      title: "Collection Not Found",
    };
  }

  // Fetch first product image for OG representation
  const categoryWithProduct = await prisma.category.findUnique({
    where: { slug: config.dbSlug },
    include: {
      products: {
        where: { status: "PUBLISHED" },
        include: { images: { where: { imageType: "MAIN" }, take: 1 } },
        take: 1,
      },
    },
  });

  const rawImage =
    categoryWithProduct?.products[0]?.images[0]?.imageUrl ||
    categoryWithProduct?.image ||
    "https://i.postimg.cc/Vs46MpNq/logo.png";
  const ogImage = rawImage.startsWith("http") ? rawImage : `${SITE_ORIGIN}${rawImage}`;

  const canonicalUrl = `${SITE_ORIGIN}/collections/${config.primarySlug}`;

  return {
    title: { absolute: config.title },
    description: config.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: config.title,
      description: config.metaDescription,
      url: canonicalUrl,
      siteName: "Unique Timber & Handicraft",
      images: [
        {
          url: ogImage,
          alt: `${config.name} - Handcrafted Furniture by Unique Timber & Handicraft Jodhpur`,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.metaDescription,
      images: [ogImage],
    },
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const config = getCollectionBySlug(params.slug);
  if (!config) {
    return notFound();
  }

  // Fetch category & published products from DB
  const category = await prisma.category.findUnique({
    where: { slug: config.dbSlug },
    include: {
      products: {
        where: { status: "PUBLISHED" },
        include: {
          images: {
            where: { imageType: "MAIN" },
            take: 1,
          },
        },
        orderBy: [
          { displayOrder: "asc" },
          { createdAt: "desc" },
        ],
      },
    },
  });

  if (!category) {
    return notFound();
  }

  const fallbackSvg =
    "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22600%22%20height%3D%22400%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23F0EEE9%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224%22%20fill%3D%22%233A2F28%22%20text-anchor%3D%22middle%22%20dy%3D%22.3em%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E";

  const formattedProducts = category.products.map((p) => ({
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

  const canonicalUrl = `${SITE_ORIGIN}/collections/${config.primarySlug}`;

  // Structured Data: BreadcrumbList + ItemList
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_ORIGIN,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Collections",
        item: `${SITE_ORIGIN}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: config.name,
        item: canonicalUrl,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: config.h1,
    description: config.metaDescription,
    url: canonicalUrl,
    numberOfItems: formattedProducts.length,
    itemListElement: formattedProducts.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: p.name,
      url: `${SITE_ORIGIN}/products/${p.id}`,
    })),
  };

  // Other collections for internal linking
  const otherCollections = COLLECTIONS_DATA.filter(
    (c) => c.primarySlug !== config.primarySlug
  );

  return (
    <div className={`container ${styles.pageWrapper}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* Breadcrumb Navigation */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Collections</Link>
        <span>/</span>
        <span className={styles.breadcrumbCurrent}>{config.name}</span>
      </nav>

      {/* Header & Editorial Intro */}
      <header className={styles.header}>
        <div className={styles.eyebrow}>{config.eyebrow}</div>
        <h1 className={styles.title}>{config.h1}</h1>
        <p className={styles.intro}>{config.intro}</p>
        <div className={styles.highlights}>
          {config.materialsHighlight.map((item) => (
            <span key={item} className={styles.highlightPill}>
              {item}
            </span>
          ))}
        </div>
      </header>

      {/* Products Grid */}
      <section className={styles.productsSection} aria-label={`${config.name} Pieces`}>
        {formattedProducts.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>No pieces currently listed in this collection</h2>
            <p>Please contact our Jodhpur workshop for custom production and upcoming catalogue pieces.</p>
            <Link href="/products" className="btn-primary mt-3">
              Explore All Collections
            </Link>
          </div>
        ) : (
          <div className={styles.productsGrid}>
            {formattedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
        )}
      </section>

      {/* Workshop Customization & Trade CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaEyebrow}>Bespoke Fabrication & Trade Supply</div>
        <h2 className={styles.ctaTitle}>Looking for Custom Dimensions or Wholesale Quantities?</h2>
        <p className={styles.ctaText}>
          Every piece in our {config.name} range can be customized in dimensions, wood species, and stain finishes. As a direct manufacturer in Jodhpur, we collaborate with retailers, interior designers, and architects across India on tailored B2B requirements.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/contact" className="btn-primary">
            Request Trade Quotation
          </Link>
          <Link href="/custom-manufacturing" className="btn-secondary">
            Custom Manufacturing Workflow
          </Link>
        </div>
      </section>

      {/* Related Collections Internal Linking */}
      <section className={styles.relatedSection}>
        <h2 className={styles.relatedTitle}>Explore Other Collections</h2>
        <div className={styles.relatedList}>
          {otherCollections.map((col) => (
            <Link
              key={col.primarySlug}
              href={`/collections/${col.primarySlug}`}
              className={styles.relatedLink}
            >
              {col.name} ↗
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
