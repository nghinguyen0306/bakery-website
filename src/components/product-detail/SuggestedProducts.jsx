// src/components/product-detail/SuggestedProducts.jsx
"use client";

import { useRef, useEffect, useState } from "react";
import ProductCard from "@/components/product-card/ProductCard";
import styles from "./SuggestedProducts.module.css";

export default function SuggestedProducts({ currentProductId, allProducts }) {
  // Lọc ra 6 sản phẩm gợi ý, bỏ sản phẩm hiện tại
  const suggested = allProducts
    .filter((p) => p.id !== currentProductId)
    .slice(0, 6);

  if (!suggested.length) return null;

  const scrollRef = useRef(null);
  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);

  // Khi section vào viewport thì bật animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // chỉ chạy 1 lần
        }
      },
      { threshold: 0.2 } // ~20% chiều cao section vào màn hình
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const SCROLL_STEP = 300; // ~ chiều rộng 1 card + gap

  const handleNext = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: SCROLL_STEP,
      behavior: "smooth",
    });
  };

  const handlePrev = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: -SCROLL_STEP,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className={`${styles.wrapper} ${
        isVisible ? styles.wrapperVisible : ""
      }`}
    >
      <div className="container">
        <div className={styles.headerRow}>
          <h2 className={`display-lg fw-regular ${styles.title}`}>
            Gợi ý cho bạn
          </h2>
        </div>

        <div className={styles.scrollerWrapper}>
          <div ref={scrollRef} className={styles.scroller}>
            {suggested.map((product, index) => (
              <div
                key={product.id}
                className={`${styles.cardItem} ${
                  isVisible ? styles.cardItemVisible : ""
                }`}
                // tạo hiệu ứng xuất hiện lần lượt
                style={
                  isVisible
                    ? { transitionDelay: `${index * 80}ms` }
                    : undefined
                }
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className={styles.navButtons}>
            <button
              type="button"
              className={styles.navButton}
              onClick={handlePrev}
              aria-label="Xem sản phẩm trước"
              style={{color: 'var(--color-brand-500)'}}
            >
              🡠
            </button>
            <button
              type="button"
              className={styles.navButton}
              onClick={handleNext}
              aria-label="Xem sản phẩm tiếp theo"
               style={{color: 'var(--color-brand-500)'}}
            >
              🡢
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
