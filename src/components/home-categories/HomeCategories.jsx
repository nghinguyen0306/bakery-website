"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HomeCategories.module.css";

// Data mô tả 3 category
const CATEGORY_CARDS = [
  {
    id: "banh-nuong",
    title: "Bánh nướng",
    subtitle: "Dành cho từ 1 - 2 người",
    href: "/banh-nuong",
    image: "/images/products/choco-croissant/main.png",
  },
  {
    id: "banh-o",
    title: "Bánh ổ",
    subtitle: "Dành cho từ 2 - 5 người",
    href: "/banh-o",
    image: "/images/products/strawberry-cheesecake/main.png",
  },
  {
    id: "banh-theo-mua",
    title: "Bánh theo mùa",
    subtitle: "Dành cho từ 2 - 5 người",
    href: "/banh-theo-mua",
    image: "/images/products/chocolog/main.png",
  },
];

export default function HomeCategories() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Khi scroll tới section thì bật animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.7 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className="container">
        <header className={styles.header}>
          <h2 className="display-lg fw-regular">Danh mục sản phẩm</h2>
        </header>

        <div className="layout-grid-12">
          {CATEGORY_CARDS.map((cat, index) => (
            <article
              key={cat.id}
              className={`${styles.card} ${
                isVisible ? styles.cardVisible : ""
              }`}
              style={{ "--cardDelay": `${index * 120}ms` }}
            >
              <Link href={cat.href} className={styles.cardLink}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    priority={false}
                    className={styles.image}
                  />

                  {/* Info box đè lên ảnh, nằm phía dưới */}
                  <div className={styles.infoBox}>
                    <div>
                      <h3 className="display-sm fw-regular" style={{color: "var(--color-brand-500)"}} >{cat.title}</h3>
                      <p className="text-sm fw-regular" >{cat.subtitle}</p>
                    </div>

                    <Image
                      src="/icons/icons-arrow-right.svg"
                      alt=""
                      width={20}
                      height={20}
                      className={styles.arrow}
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
