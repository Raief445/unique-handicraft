"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { Search, ShoppingBag, ChevronDown, Menu, X } from "lucide-react";
import { useEnquiryCart } from "./EnquiryCartContext";
import styles from "./Navbar.module.css";
import { useState } from "react";
import { getCollectionBySlug } from "@/lib/collections";

function getCategoryHref(cat: { id: string; slug?: string }): string {
  if (!cat.slug) return `/products?category=${cat.id}`;
  const canonicalSlug = getCollectionBySlug(cat.slug)?.primarySlug || cat.slug;
  return `/collections/${canonicalSlug}`;
}

export default function Navbar({ categories = [] }: { categories?: { id: string, name: string, slug?: string }[] }) {
  const { data: session } = useSession();
  const isAdmin = (session?.user as any)?.role === "ADMIN";
  const { itemCount, openCart } = useEnquiryCart();
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <div className={styles.logo}>
          <Link href="/">
            <Image src="https://i.postimg.cc/Vs46MpNq/logo.png" alt="Unique Timber & Handicraft Logo" width={250} height={50} priority className={styles.logoImage} />
          </Link>
        </div>
        <nav className={styles.navLinks}>
          <Link href="/" className={pathname === "/" ? styles.active : ""}>Home</Link>
          <div 
            className={styles.dropdownContainer}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link href="/products" className={`${styles.dropdownTrigger} ${pathname.startsWith("/products") || pathname.startsWith("/collections") ? styles.active : ""}`}>
              Products <ChevronDown size={14} className={styles.dropdownIcon} />
            </Link>
            {dropdownOpen && (
              <div className={styles.dropdownMenu}>
                <Link href="/products" className={styles.dropdownItem}>All Products</Link>
                {categories.map(cat => (
                  <Link key={cat.id} href={getCategoryHref(cat)} className={styles.dropdownItem}>
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/about" className={pathname === "/about" ? styles.active : ""}>About</Link>
          <Link href="/capabilities" className={pathname === "/capabilities" ? styles.active : ""}>Capabilities</Link>
          <Link href="/custom-manufacturing" className={pathname === "/custom-manufacturing" ? styles.active : ""}>Custom Manufacturing</Link>
          <Link href="/international-b2b-furniture-enquiries" className={pathname === "/international-b2b-furniture-enquiries" ? styles.active : ""}>International Sourcing</Link>
          <Link href="/contact" className={pathname === "/contact" ? styles.active : ""}>Contact</Link>
          {isAdmin && <Link href="/admin" className={`${styles.adminLink} ${pathname.startsWith("/admin") ? styles.active : ""}`}>Admin Panel</Link>}
        </nav>
        <div className={styles.actions}>
          <button onClick={openCart} className={styles.cartIcon} aria-label="Enquiry Cart">
            <div className={styles.iconWrapper}>
              <ShoppingBag size={18} strokeWidth={1.5} />
              {itemCount > 0 && <span className={styles.badgeDot}></span>}
            </div>
            <span className={styles.cartText}>Enquiry Cart</span>
          </button>
          <button className={styles.hamburgerBtn} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <nav className={styles.mobileNavLinks}>
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <div className={styles.mobileDropdown}>
              <div className={styles.mobileDropdownTitle}>Products</div>
              <div className={styles.mobileDropdownList}>
                <Link href="/products" onClick={() => setMobileMenuOpen(false)}>All Products</Link>
                {categories.map(cat => (
                  <Link key={cat.id} href={getCategoryHref(cat)} onClick={() => setMobileMenuOpen(false)}>
                    - {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link href="/capabilities" onClick={() => setMobileMenuOpen(false)}>Capabilities</Link>
            <Link href="/custom-manufacturing" onClick={() => setMobileMenuOpen(false)}>Custom Manufacturing</Link>
            <Link href="/international-b2b-furniture-enquiries" onClick={() => setMobileMenuOpen(false)}>International Sourcing</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            {isAdmin && <Link href="/admin" className={styles.adminLink} onClick={() => setMobileMenuOpen(false)}>Admin Panel</Link>}
          </nav>
        </div>
      )}
    </header>
  );
}
