import prisma from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import styles from "./products.module.css";
import Link from "next/link";
import { Metadata } from "next";
import { getCollectionBySlug } from "@/lib/collections";

export const metadata: Metadata = {
  title: {
    absolute: "Handcrafted Wooden Furniture Collection | Unique Timber & Handicraft Jodhpur",
  },
  description:
    "Explore our complete catalogue of solid wood furniture handcrafted in Jodhpur, India. From coffee tables and sideboards to bespoke pieces for retail and wholesale buyers.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Handcrafted Wooden Furniture Collection | Unique Timber & Handicraft Jodhpur",
    description:
      "Explore our complete catalogue of solid wood furniture handcrafted in Jodhpur, India. Available for wholesale and custom B2B enquiries.",
    url: "https://uniquehandicrafts.in/products",
    siteName: "Unique Timber & Handicraft",
    images: [
      {
        url: "https://i.postimg.cc/Vs46MpNq/logo.png",
        width: 1200,
        height: 630,
        alt: "Unique Timber & Handicraft Furniture Collection",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Handcrafted Wooden Furniture Collection | Unique Timber & Handicraft Jodhpur",
    description:
      "Explore our complete catalogue of solid wood furniture handcrafted in Jodhpur, India.",
    images: ["https://i.postimg.cc/Vs46MpNq/logo.png"],
  },
};
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string };
}) {
  const { category, search } = searchParams;

  // Build where clause
  const whereClause: any = {
    status: "PUBLISHED",
  };

  if (category) {
    whereClause.categoryId = category;
  }

  if (search) {
    whereClause.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { productCode: { contains: search, mode: "insensitive" } },
    ];
  }

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: whereClause,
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
    }),
    prisma.category.findMany({
      where: { status: "ACTIVE" },
    }),
  ]);

  const fallbackSvg = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22600%22%20height%3D%22400%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23F0EEE9%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224%22%20fill%3D%22%233A2F28%22%20text-anchor%3D%22middle%22%20dy%3D%22.3em%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E";

  const formattedProducts = products.map((p) => ({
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

  return (
    <div className={styles.pageWrapper}>
      <div className={`container ${styles.header}`}>
        <h1>The Collection</h1>
        <p>Explore our handcrafted furniture and wooden pieces made in Jodhpur. Available for wholesale, B2B, and custom requirements.</p>
      </div>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <h3>Search</h3>
            <form action="/products" method="GET" className={styles.searchForm}>
              {category && <input type="hidden" name="category" value={category} />}
              <input
                type="text"
                name="search"
                placeholder="Search products..."
                defaultValue={search || ""}
                className={styles.searchInput}
              />
              <button type="submit" className="btn-secondary">Search</button>
            </form>
          </div>

          <div className={styles.filterGroup}>
            <h3>Categories</h3>
            <ul className={styles.categoryList}>
              <li>
                <Link href="/products" className={!category ? styles.active : ""}>
                  All Products
                </Link>
              </li>
              {categories.map((cat) => {
                const collectionSlug = getCollectionBySlug(cat.slug)?.primarySlug || cat.slug;
                return (
                  <li key={cat.id}>
                    <Link
                      href={`/collections/${collectionSlug}`}
                      className={category === cat.id ? styles.active : ""}
                    >
                      {cat.name}
                    </Link>
                  </li>
                );
              })}
              <li style={{ marginTop: "1rem", borderTop: "1px solid var(--color-border)", paddingTop: "1rem" }}>
                <Link href="/custom-manufacturing" style={{ fontWeight: 600, color: "var(--color-secondary)" }}>
                  Custom Manufacturing ↗
                </Link>
              </li>
            </ul>
          </div>
        </aside>

        <main className={styles.mainContent}>
          {formattedProducts.length === 0 ? (
            <div className={styles.emptyState}>
              <h2>No products found</h2>
              <p>Try adjusting your search or filters.</p>
              <Link href="/products" className="btn-primary mt-3">
                Clear Filters
              </Link>
            </div>
          ) : (
            <div className={styles.productsGrid}>
              {formattedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 4} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
