// src/components/product-card/ProductCard.jsx
"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import styles from "./ProductCard.module.css";
import { useCart } from "@/context/CartContext";


// Utility format giá: 560000 -> "560.000đ"
function formatPrice(rawPrice) {
    if (rawPrice == null) return "";
    const price = Number(rawPrice);
    return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}
const RIBBON_LABEL = {
    new: "MỚI",
    favorite: "YÊU THÍCH",
    bestseller: "BÁN CHẠY",
};
export default function ProductCard({ product }) {
    const { addItem } = useCart();
    if (!product) return null;

    const price = product.price ?? product.basePrice ?? 0;

    // const showNewBadge =
    //     product.isNew ||
    //     (Array.isArray(product.badges) &&
    //         product.badges.some((badge) =>
    //             badge.toLowerCase().includes("mới")
    //         ));
    const ribbonLabel = product.ribbon ? RIBBON_LABEL[product.ribbon] : null;
    return (
        <article className={styles.card}>
            <Link
                href={`/${product.category}/${product.id}`}   // 👈 DÙNG id Ở ĐÂY
                className={styles.imageLink}
                aria-label={product.name}
            >
                <div className={styles.imageWrapper}>
                    {ribbonLabel && (
                        <span className={`text-sm fw-medium ${styles.badge}`}>
                            {ribbonLabel}
                        </span>
                    )}

                    <Image
                        src={product.thumbnail}
                        alt={product.name}
                        fill
                        priority={false}
                        className={styles.image}
                    />

                    <div className={styles.addToCart}>
                        <Button
                            variant="white"
                            className={styles.addToCartButton}
                            onClick={(e) => {
                                e.preventDefault(); // không chuyển trang khi bấm
                                addItem(product, 1);
                            }}
                        >
                            THÊM VÀO GIỎ
                        </Button>
                    </div>
                </div>
            </Link>

            <div className={styles.info}>
                <h3 className="text-md fw-medium">{product.name}</h3>
                <p className="text-md fw-regular">{formatPrice(price)}</p>
            </div>
        </article>
    );
}
