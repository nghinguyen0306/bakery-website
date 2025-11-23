// src/app/layout.jsx
import "./styles/globals.css";
import { CartProvider } from "@/context/CartContext";
import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Bread&Butter Bakery",
  description: "E-commerce bakery site",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        {/* Lexend + Fraunces */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Lexend:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          {/* Client wrapper — xử lý hide Header/Footer trong này */}
          <ClientLayout>
            {children}
          </ClientLayout>
        </CartProvider>
      </body>
    </html>
  );
}
