"use client";

import styles from "./Marquee.module.css";

export default function Marquee({ text = "BÁNH TƯƠI MỖI NGÀY" }) {
  return (
    <section className={styles.wrapper}>
      <div className={styles.track}>
        {/* Nhân đôi nội dung để tạo hiệu ứng chạy vô hạn */}
        <p>{text} • {text} • {text} • {text} • {text}</p>
        <p>{text} • {text} • {text} • {text} • {text}</p>
      </div>
    </section>
  );
}
