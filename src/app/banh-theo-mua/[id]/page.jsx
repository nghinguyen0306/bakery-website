// src/app/banh-theo-mua/[id]/page.jsx
import { notFound } from "next/navigation";
import { products, CATEGORIES } from "@/data/products";
import ProductDetail from "@/components/product-detail/ProductDetail";


// Next 15: params là Promise -> dùng async + await params
export default async function SeasonalProductDetailPage({ params }) {
    
    
    
  const { id } = await params;

  const product = products.find(
    (p) => p.id === id && p.category === CATEGORIES.BANH_THEO_MUA
  );

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}

// (optional) SSG – build sẵn các trang
export async function generateStaticParams() {
  return products
    .filter((p) => p.category === CATEGORIES.BANH_THEO_MUA)
    .map((p) => ({ id: p.id }));
}
