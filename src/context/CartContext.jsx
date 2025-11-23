// src/context/CartContext.jsx
"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Giữ form giao hàng (có thể thêm field mới thoải mái)
  const [shippingInfo, setShippingInfo] = useState({
    customerName: "",
    customerPhone: "",
    deliveryDate: "",   // ISO string
    deliverySlot: "",
    address: "",
    note: "",
    isGift: false,
    giftName: "",
    giftPhone: "",
  });

  // 👉 đơn hàng cuối cùng (dùng cho trang /don-hang/[id])
  const [lastOrder, setLastOrder] = useState(null);
 

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const addItem = useCallback((product, quantity = 1) => {
    const qty = Number(quantity);
    const safeQty = Number.isFinite(qty) && qty > 0 ? qty : 1;

    const rawPrice =
      product.price !== undefined
        ? product.price
        : product.basePrice !== undefined
        ? product.basePrice
        : 0;

    const unitPrice = Number(rawPrice);
    const safePrice = Number.isFinite(unitPrice) ? unitPrice : 0;

    setItems((prev) => {
      const existing = prev.find((it) => it.id === product.id);
      if (existing) {
        return prev.map((it) =>
          it.id === product.id
            ? { ...it, quantity: it.quantity + safeQty }
            : it
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: safePrice,
          thumbnail: product.thumbnail,
          quantity: safeQty,
          category: product.category,
        },
      ];
    });

    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    const qty = Number(quantity);
    const safeQty = Number.isFinite(qty) && qty > 0 ? qty : 1;

    setItems((prev) =>
      prev
        .map((it) =>
          it.id === id ? { ...it, quantity: safeQty } : it
        )
        .filter((it) => it.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  // merge shippingInfo
  const updateShippingInfo = useCallback((partial) => {
    setShippingInfo((prev) => ({ ...prev, ...partial }));
  }, []);

  const cartCount = useMemo(
    () =>
      items.reduce(
        (sum, it) => sum + (Number(it.quantity) || 0),
        0
      ),
    [items]
  );

  const cartTotal = useMemo(
    () =>
      items.reduce(
        (sum, it) =>
          sum +
          (Number(it.price) || 0) * (Number(it.quantity) || 0),
        0
      ),
    [items]
  );

  const value = {
    items,
    isOpen,
    openCart,
    closeCart,
    toggleCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    cartCount,
    cartTotal,

    shippingInfo,
    updateShippingInfo,

    // 👉 expose order
    lastOrder,
    setLastOrder,
    // clearOrderData, 
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}
