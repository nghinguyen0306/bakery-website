"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import Button from "@/components/ui/Button";
import styles from "./HomeHero.module.css";

// Data cho 5 slide hero
const HERO_SLIDES = [
  {
    id: 1,
    image: "/images/hero-section/hero-section-1.png",
    heading: "Hương vị của những cái ôm ấm áp",
  },
  {
    id: 2,
    image: "/images/hero-section/hero-section-2.png",
    heading: "Giữ lại mùa đông trong từng lớp bánh",
  },
  {
    id: 3,
    image: "/images/hero-section/hero-section-3.png",
    heading: "Lưu lại vị Giáng Sinh trong từng khoảnh khắc",
  },
  {
    id: 4,
    image: "/images/hero-section/hero-section-4.png",
    heading: "Ngọt ngào đến từ những điều thật nhỏ bé",
  },
  {
    id: 5,
    image: "/images/hero-section/hero-section-5.png",
    heading: "Giáng Sinh tròn đầy khi ta cùng sẻ chia",
  },
];

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Tự động chuyển slide mỗi 3s
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section className={styles.hero}>
      {/* Lớp ảnh tràn full màn (render tất cả ảnh chồng lên nhau) */}
      <div className={styles.heroMedia}>
        {HERO_SLIDES.map((slide, index) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={slide.heading}
            fill
            priority={index === 0} // ưu tiên load slide đầu
            className={`${styles.heroImage} ${
              index === activeIndex ? styles.heroImageActive : ""
            }`}
          />
        ))}

        {/* Lớp gradient để text/CTA nổi hơn */}
        <div className={styles.heroOverlay} />
      </div>

      {/* Nội dung trong container */}
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroTextBlock}>
            <p className="text-md fw-md">BỘ SƯU TẬP GIÁNG SINH 2025</p>

            <h1 className={`display-lg fw-regular ${styles.heroHeading}`}>
              {activeSlide.heading}
            </h1>

            <div className={styles.heroCtaRow}>
              <Link href="/banh-theo-mua">
                <Button variant="cta">KHÁM PHÁ NGAY</Button>
              </Link>
            </div>
          </div>

          {/* Slider dots */}
          <div className={styles.heroDots}>
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`${styles.dot} ${
                  index === activeIndex ? styles.dotActive : ""
                }`}
                onClick={() => handleDotClick(index)}
                aria-label={`Xem slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
