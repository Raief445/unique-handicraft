import Link from "next/link";
import styles from "./page.module.css";
import EnquiryConversionTracker from "@/components/EnquiryConversionTracker";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enquiry Submitted | Unique Timber & Handicraft",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EnquirySuccessPage({
  searchParams,
}: {
  searchParams: { number?: string; market?: string };
}) {
  const { number, market } = searchParams;
  const validatedMarket = market === "international" ? "international" : "domestic";

  return (
    <div className={`container ${styles.wrapper}`}>
      <EnquiryConversionTracker enquiryNumber={number} market={validatedMarket} />
      <div className={styles.card}>
        <div className={styles.icon}>✓</div>
        <h1>Thank You for Your Enquiry</h1>
        <p className={styles.subtitle}>Your enquiry has been successfully submitted.</p>

        {number && (
          <div className={styles.enquiryNumber}>
            <span>Enquiry Number</span>
            <strong>{number}</strong>
          </div>
        )}

        <div className={styles.message}>
          <p>
            Our team will review your requirements and contact you regarding your enquiry.
            Please keep this enquiry number for your reference.
          </p>
        </div>

        <div className={styles.actions}>
          <Link href="/products" className="btn-secondary">
            Back to Products
          </Link>
          <Link href="/" className="btn-primary">
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
