// // src/app/banh-theo-mua/page.jsx
// import { products, CATEGORIES } from "../../data/products"
// import ProductCard from "@/components/product-card/ProductCard";

// export default function SeasonalPage() {
//   const seasonalProducts = products.filter(
//     (p) => p.category === CATEGORIES.BANH_THEO_MUA
//   );

//   return (
//     <main className="site-main">
//       <section className="container">
//         <div className="layout-grid-12" style={{ rowGap: "32px" }}>
//           {seasonalProducts.map((product) => (
//             <ProductCard key={product.id} product={product} />
            
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }
// src/app/banh-theo-mua/page.jsx
import Image from "next/image";
import { products, CATEGORIES } from "../../data/products";
import ProductCard from "@/components/product-card/ProductCard";
import styles from "./CakesPage.module.css";

export default function CakesPage() {
  const cakesProducts = products.filter(
    (p) => p.category === CATEGORIES.BANH_O
  );

  return (
    <main className="site-main">
      {/* HERO CATEGORY */}
      <section className={styles.hero}>
        {/* Lớp ảnh tràn full width */}
        <div className={styles.heroMedia}>
          <Image
            src="/images/products/tiramisu/5.png"
            alt="Bánh ổ"
            fill
            priority
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
        </div>

        {/* Text nằm trong container */}
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className="display-lg fw-regular">Bánh ổ</h1>
            <p className="text-md fw-regular">
              Những ổ bánh mềm mịn, tinh tế trong từng lớp bánh - một sự lựa chọn lý tưởng cho buổi tiệc, món quà sang trọng, hay bất kỳ khoảnh khắc ngọt ngào nào.
            </p>
          </div>
        </div>
      </section>

      {/* LIST SẢN PHẨM */}
      <section className={styles.listSection}>
        <div className="container">
          <div className="layout-grid-12" style={{ rowGap: "32px" }}>
            {cakesProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
