"use client";

import { useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/product-card/ProductCard";
import styles from "./HomeWeeklyFavorites.module.css";

export default function HomeWeeklyFavorites() {
  // Lấy các sản phẩm được mark là yêu thích tuần này
  const favoriteProducts = products
    .filter((p) => p.isWeeklyFavorite)
    .slice(0, 6); // tối đa 2 hàng (6 sp = mỗi hàng 3 sp)

  const itemRefs = useRef([]);
  const [visibleItems, setVisibleItems] = useState([]);

  useEffect(() => {
    if (!itemRefs.current.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleItems((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.8,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [favoriteProducts.length]);

  if (!favoriteProducts.length) return null;

  return (
    <section className={styles.section}>
      <div className="container">
        <header className={styles.header}>
          <h2 className="display-lg fw-regular">Yêu thích tuần này</h2>
        </header>

        <div className={`layout-grid-12 ${styles.grid}`}>
          {favoriteProducts.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (itemRefs.current[index] = el)}
              data-index={index}
              className={`${styles.item} ${
                visibleItems.includes(index) ? styles.itemVisible : ""
              }`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
