// src/components/home-categories/CategoryCard.jsx
import Image from "next/image";
import Link from "next/link";
import styles from "./CategoryCard.module.css";

export default function CategoryCard({ image, title, subtitle, href }) {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={title}
          fill
          className={styles.image}
          priority={false}
        />
      </div>

      <div className={styles.infoBox}>
        <div>
          <h3 className="text-lg fw-medium">{title}</h3>
          <p className="text-md fw-regular">{subtitle}</p>
        </div>

        {/* Arrow không có border */}
        <Image
          src="/icons/icons-arrow-right.svg"
          alt=""
          width={20}
          height={20}
        />
      </div>
    </Link>
  );
}
