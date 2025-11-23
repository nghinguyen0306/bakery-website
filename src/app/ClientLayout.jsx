// src/app/ClientLayout.jsx
"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const hideChrome = pathname.startsWith("/don-hang/");

  return (
    <>
      {/* Chỉ hiện Header/Footer ở các trang bình thường */}
      {!hideChrome && (
        <header className="site-header">
          <Header />
        </header>
      )}

      <CartDrawer />

      <main className="site-main">{children}</main>

      {!hideChrome && <Footer />}
    </>
  );
}
