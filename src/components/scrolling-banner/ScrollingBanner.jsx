// src/components/scrolling-banner/ScrollingBanner.jsx
"use client";

import styles from "./ScrollingBanner.module.css";

export default function ScrollingBanner({
  text = "BÁNH TƯƠI MỖI NGÀY",
  repeat = 8,
}) {
  const items = Array.from({ length: repeat }, () => text);

  return (
    <div className={styles.marquee}>
      <div className={styles.marqueeInner}>
        {/* Track 1 */}
        <div className={styles.marqueeGroup}>
          {items.map((item, index) => (
            <span key={`a-${index}`} className={styles.item}>
              {item}
              
            </span>
          ))}
        </div>

        {/* Track 2 – copy của track 1 để nối đuôi vô hạn */}
        <div className={styles.marqueeGroup} aria-hidden="true">
          {items.map((item, index) => (
            <span key={`b-${index}`} className={styles.item}>
              {item}
              
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
