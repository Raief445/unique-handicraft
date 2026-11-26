"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ZoomIn, X } from "lucide-react";
import styles from "@/app/(storefront)/products/[id]/product.module.css";

type ProductGalleryProps = {
  mainImage: string;
  productName: string;
  material?: string | null;
  galleryImages: { id: string; imageUrl: string }[];
};

export default function ProductGallery({ mainImage, productName, material, galleryImages }: ProductGalleryProps) {
  const allImages = [{ id: "main-thumb", imageUrl: mainImage }, ...galleryImages];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [aspectRatios, setAspectRatios] = useState<Record<number, number>>({});

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isLightboxOpen]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  const currentRatio = aspectRatios[currentIndex];

  return (
    <>
      <div className={styles.gallery}>
      <div 
        className={styles.mainImageWrapper}
        style={{ aspectRatio: currentRatio ? currentRatio : '4 / 5' }}
      >
        {allImages.map((img, index) => (
          <Image 
            key={img.id}
            src={img.imageUrl} 
            alt={`${productName}${material ? ` in ${material}` : ""} - ${index === 0 ? "Featured View" : `Detail View ${index + 1}`}`} 
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={styles.mainImage}
            onClick={() => setIsLightboxOpen(true)}
            onLoad={(e) => {
              const target = e.target as HTMLImageElement;
              if (target.naturalWidth && target.naturalHeight) {
                setAspectRatios(prev => ({ 
                  ...prev, 
                  [index]: target.naturalWidth / target.naturalHeight 
                }));
              }
            }}
            style={{ 
              cursor: 'zoom-in',
              opacity: currentIndex === index ? 1 : 0,
              transition: 'opacity 0.3s ease-in-out',
              zIndex: currentIndex === index ? 1 : 0,
              objectFit: 'contain'
            }}
          />
        ))}
        <button 
          className={styles.zoomBtn} 
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(true);
          }}
          aria-label="Zoom Image"
        >
          <ZoomIn size={20} strokeWidth={2} />
        </button>
        {allImages.length > 1 && (
          <>
            <button className={`${styles.navButton} ${styles.prevButton}`} onClick={handlePrev}>
              &#10094;
            </button>
            <button className={`${styles.navButton} ${styles.nextButton}`} onClick={handleNext}>
              &#10095;
            </button>
          </>
        )}
      </div>
      {galleryImages.length > 0 && (
        <div className={styles.thumbnails}>
          {allImages.map((img, index) => (
            <Image
              key={img.id}
              src={img.imageUrl}
              alt={`${productName}${material ? ` in ${material}` : ""} — handcrafted furniture detail thumbnail ${index + 1}`}
              width={80}
              height={80}
              className={`${styles.thumb} ${currentIndex === index ? styles.activeThumb : ""}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      )}
    </div>

    {/* Lightbox Modal */}
    <div 
      className={styles.lightbox} 
      onClick={() => setIsLightboxOpen(false)}
      style={{
        opacity: isLightboxOpen ? 1 : 0,
        visibility: isLightboxOpen ? 'visible' : 'hidden',
        pointerEvents: isLightboxOpen ? 'auto' : 'none',
        animation: 'none',
        transition: 'opacity 0.2s ease, visibility 0.2s'
      }}
    >
      <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.lightboxClose} onClick={() => setIsLightboxOpen(false)} aria-label="Close Lightbox">
          <X size={24} />
        </button>
        <Image 
          key={allImages[currentIndex].id}
          src={allImages[currentIndex].imageUrl} 
          alt={`${productName} — handcrafted solid wood furniture by Unique Timber & Handicraft Jodhpur`} 
          fill 
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={true}
          style={{ objectFit: 'contain' }} 
        />
      </div>
    </div>
    </>
  );
}
