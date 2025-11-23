"use client";

import Image from "next/image";
import styles from "./Button.module.css";

const VARIANT_CLASS = {
  cta: styles.buttonCta,
  white: styles.buttonWhite,
  brand: styles.buttonBrand,
};

export default function Button({
  variant = "white",
  showArrow,          // optional: nếu không truyền, CTA sẽ tự có arrow, white/brand thì không
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASS[variant] || VARIANT_CLASS.white;

  // Mặc định: CTA có arrow, white/brand thì không
  const shouldShowArrow =
    typeof showArrow === "boolean"
      ? showArrow
      : variant === "cta";

  // Class riêng cho icon CTA (ẩn lúc đầu, hover mới hiện)
  const iconClass =
    variant === "cta"
      ? styles.iconWrapperCta
      : styles.iconWrapper;

  return (
    <button
      type="button"
      className={`${styles.buttonBase} ${variantClass} ${className}`}
      {...props}
    >
      <span className={styles.label}>{children}</span>

      {shouldShowArrow && (
        <span className={iconClass} aria-hidden="true">
          <Image
            src="/icons/icons-arrow-right.svg"
            alt=""
            width={24}
            height={24}
          />
        </span>
      )}
    </button>
  );
}
