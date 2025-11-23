// src/components/product-detail/ProductDetail.jsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import styles from "./ProductDetail.module.css";
// src/components/product-detail/ProductDetail.jsx
import SuggestedProducts from "./SuggestedProducts";
import { products } from "@/data/products"; // hoặc đường dẫn bạn đang dùng


// formatter giá
function formatPrice(rawPrice) {
  if (rawPrice == null) return "";
  const price = Number(rawPrice);
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}
const CATEGORY_LABELS = {
  "banh-nuong": "BÁNH NƯỚNG",
  "banh-o": "BÁNH Ổ",
  "banh-theo-mua": "BÁNH THEO MÙA",
};

function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] || "";
}

export default function ProductDetail({ product }) {
  if (!product) return null;

  // đảm bảo basePrice luôn là số
  const basePrice = Number(product.price ?? product.basePrice ?? 0);

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(
    product.gallery?.[0] || product.thumbnail
  );

  const { addItem, openCart } = useCart();

  const totalPrice = basePrice * quantity;

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    // 🔹 1) Thêm vào giỏ: truyền sản phẩm (KHÔNG có quantity bên trong)
    //    + truyền quantity là tham số thứ 2
    addItem(
      {
        id: product.id,
        name: product.name,
        price: basePrice,
        thumbnail: product.thumbnail,
        category: product.category,
      },
      quantity
    );

    // 🔹 2) Mở slide giỏ hàng
    openCart();

    // (tuỳ chọn) reset về 1
    // setQuantity(1);
  };

  return (
    <section className={styles.detailSection}>
      <div className="container">
        <div className={`layout-grid-12 ${styles.detailGrid}`}>
          {/* Cột trái: ảnh + gallery */}
          <div className={styles.mediaCol}>
            <div className={styles.mainImageWrapper}>
              <Image
                src={activeImage}
                alt={product.name}
                fill
                className={styles.mainImage}
                priority
              />
            </div>

            {product.gallery && product.gallery.length > 1 && (
              <div className={styles.thumbRow}>
                {product.gallery.map((imgSrc) => (
                  <button
                    key={imgSrc}
                    type="button"
                    className={`${styles.thumbButton} ${imgSrc === activeImage ? styles.thumbActive : ""
                      }`}
                    onClick={() => setActiveImage(imgSrc)}
                    aria-label="Xem ảnh sản phẩm"
                  >
                    <Image
                      src={imgSrc}
                      alt=""
                      fill
                      className={styles.thumbImage}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cột phải: thông tin */}
          <div className={styles.infoCol}>
            <p
              className="text-md fw-medium"
              style={{ color: "var(--color-brand-500)" }}
            >
              {getCategoryLabel(product.category)}
            </p>

            <h1 className={`display-lg fw-regular ${styles.title}`}>
              {product.name}
            </h1>

            {/* Block giá + nút thêm vào giỏ */}
            <div className={styles.priceRow}>
              <div className={styles.qtyControl}>
                <button
                  type="button"
                  onClick={handleDecrease}
                  className={styles.qtyButton}
                  aria-label="Giảm số lượng"
                >
                  –
                </button>
                <span className="text-md fw-regular">{quantity}</span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  className={styles.qtyButton}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>

              <Button
                variant="brand"
                className={styles.addToCartMain}
                onClick={handleAddToCart}
              >
                {formatPrice(totalPrice)} • THÊM VÀO GIỎ
              </Button>
            </div>

            {/* Mô tả ngắn */}
            {product.shortDescription && (
              <div className={styles.section}>
                <h3 className="text-md fw-semibold">
                  {product.descriptionTitle || "THÔNG TIN SẢN PHẨM"}
                </h3>
                <p className="text-md fw-regular">
                  {product.description || product.shortDescription}
                </p>
              </div>
            )}

            {/* Kích thước */}
            {product.size && (
              <div className={styles.section}>
                <h3 className="text-md fw-semibold">KÍCH THƯỚC</h3>
                <p className="text-md fw-regular">
                  Chiều dài: {product.size.length} | Chiều cao:{" "}
                  {product.size.height}
                </p>
              </div>
            )}

            {/* Cảm giác bánh – các pill */}
            {Array.isArray(product.feeling) && product.feeling.length > 0 && (
              <div className={styles.section}>
                <h3 className="text-md fw-semibold">CẢM GIÁC BÁNH</h3>
                <div className={styles.chipRow}>
                  {product.feeling.map((label) => (
                    <span key={label} className={styles.chip}>
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Hàng dưới: nguyên liệu, sử dụng & bảo quản, phụ kiện */}
        <div className={styles.infoGrid}>
          <div className={styles.infoColBlock}>
            <h3 className="text-md fw-semibold">NGUYÊN LIỆU</h3>
            {Array.isArray(product.ingredients) &&
              product.ingredients.map((item) => (
                <p key={item} className="text-md fw-regular">
                  {item}
                </p>
              ))}
          </div>

          <div className={styles.infoColBlock}>
            <h3 className="text-md fw-semibold">SỬ DỤNG & BẢO QUẢN</h3>
            {Array.isArray(product.usage) &&
              product.usage.map((item) => (
                <p key={item} className="text-md fw-regular">
                  {item}
                </p>
              ))}
          </div>

          <div className={styles.infoColBlock}>
            <h3 className="text-md fw-semibold">PHỤ KIỆN ĐI KÈM</h3>
            {Array.isArray(product.accessories) &&
              product.accessories.map((item) => (
                <p key={item} className="text-md fw-regular">
                  {item}
                </p>
              ))}
          </div>
        </div>
      </div>

      <SuggestedProducts
      currentProductId={product.id}
      allProducts={products}
    />
    </section>

  
    

            );
}
