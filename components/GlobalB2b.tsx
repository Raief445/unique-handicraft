"use client";

import React from 'react';
import Link from 'next/link';
import styles from './GlobalB2b.module.css';
import ScrollReveal from './ScrollReveal';

export default function GlobalB2b() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.content}`}>
        <ScrollReveal direction="up">
          <span className={styles.subtitle}>Commercial & Trade Supply</span>
          <h2 className={styles.title}>Built for Projects Across India</h2>
        </ScrollReveal>
        
        <ScrollReveal direction="up" delay={150}>
          <p className={styles.description}>
            We specialize in fulfilling wholesale and bespoke B2B orders for hospitality, retail, interior architecture, and commercial projects. From our workshop in Jodhpur, we provide Pan-India delivery across all 28 Indian states with dependable craftsmanship, custom finishes, and verified transport coordination.
          </p>
        </ScrollReveal>
        
        <ScrollReveal direction="up" delay={300}>
          <div className={styles.actions}>
            <Link href="/contact" className="btn-secondary" style={{ borderColor: 'white', color: 'white' }}>
              Discuss Your Project Requirement
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
