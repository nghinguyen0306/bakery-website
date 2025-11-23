// // src/components/cart/CartDrawer.jsx
// "use client";

// import Image from "next/image";
// import Button from "@/components/ui/Button";
// import { useCart } from "@/context/CartContext";
// import styles from "./CartDrawer.module.css";

// function formatPrice(price) {
//   return new Intl.NumberFormat("vi-VN").format(price) + "₫";
// }

// export default function CartDrawer() {
//   const {
//     items,
//     isOpen,
//     closeCart,
//     updateQuantity,
//     removeItem,
//     cartTotal,
//     clearCart,
//   } = useCart();

//   if (!isOpen) return null;

//   const hasItems = items.length > 0;

//   return (
//     <div className={styles.overlay} onClick={closeCart}>
//       <aside
//         className={styles.drawer}
//         onClick={(e) => e.stopPropagation()} // chặn click xuyên ra overlay
//       >
//         {/* Header */}
//         <header className={styles.header}>
//           <h2 className="display-xs fw-regular">Giỏ hàng</h2>
//           <button
//             type="button"
//             className={styles.closeButton}
//             onClick={closeCart}
//             aria-label="Đóng giỏ hàng"
//           >
//             ×
//           </button>
//         </header>

//         {/* Nội dung */}
//         <div className={styles.body}>
//           {!hasItems && (
//             <div className={styles.emptyState}>
//               <p className="text-md fw-regular">Chưa có sản phẩm nào trong giỏ</p>
//               <Button
//                 variant="white"
//                 onClick={closeCart}
//                 className={styles.emptyButton}
//               >
//                 XEM TẤT CẢ SẢN PHẨM
//               </Button>
//             </div>
//           )}

//           {hasItems && (
//             <div className={styles.items}>
//               {items.map((item) => (
//                 <div key={item.id} className={styles.itemRow}>
//                   <div className={styles.itemMedia}>
//                     <div className={styles.thumbWrapper}>
//                       {item.thumbnail && (
//                         <Image
//                           src={item.thumbnail}
//                           alt={item.name}
//                           fill
//                           className={styles.thumbImage}
//                         />
//                       )}
//                     </div>
//                   </div>

//                   <div className={styles.itemInfo}>
//                     <div className={styles.itemTitleRow}>
//                       <h3 className="text-md fw-medium">{item.name}</h3>
//                       <button
//                         type="button"
//                         className={styles.removeButton}
//                         onClick={() => removeItem(item.id)}
//                       >
//                         XÓA
//                       </button>
//                     </div>

//                     <p className={`text-sm fw-regular ${styles.itemPrice}`}>
//                       {formatPrice(item.price)}
//                     </p>

//                     <div className={styles.itemControls}>
//                       <div className={styles.qtyControl}>
//                         <button
//                           type="button"
//                           onClick={() =>
//                             updateQuantity(item.id, item.quantity - 1)
//                           }
//                         >
//                           −
//                         </button>
//                         <span>{item.quantity}</span>
//                         <button
//                           type="button"
//                           onClick={() =>
//                             updateQuantity(item.id, item.quantity + 1)
//                           }
//                         >
//                           +
//                         </button>
//                       </div>

//                       <span className={styles.itemLineTotal}>
//                         {formatPrice(item.price * item.quantity)}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         {hasItems && (
//           <footer className={styles.footer}>
//             <div className={styles.totalRow}>
//               <span className="text-md fw-medium">Tổng tiền</span>
//               <span className="text-md fw-semibold">
//                 {formatPrice(cartTotal)}
//               </span>
//             </div>

//             <Button variant="brand" className={styles.checkoutButton}>
//               TIẾP TỤC
//             </Button>

//             <button
//               type="button"
//               className={styles.clearButton}
//               onClick={clearCart}
//             >
//               Xoá toàn bộ giỏ hàng
//             </button>
//           </footer>
//         )}
//       </aside>
//     </div>
//   );
// }

// src/components/cart/CartDrawer.jsx
// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Button from "@/components/ui/Button";
// import { useCart } from "@/context/CartContext";
// import styles from "./CartDrawer.module.css";

// function formatPrice(price) {
//   const num = Number(price) || 0;
//   return new Intl.NumberFormat("vi-VN").format(num) + "₫";
// }

// export default function CartDrawer() {
//   const {
//     items,
//     isOpen,
//     closeCart,
//     updateQuantity,
//     removeItem,
//     cartTotal,
//     clearCart,
//     shippingInfo,
//     updateShippingInfo,
//   } = useCart();

//   // 'cart' | 'shipping'
//   const [step, setStep] = useState("cart");

//   if (!isOpen) return null;

//   const hasItems = items.length > 0;

//   const handleClose = () => {
//     setStep("cart");      // reset về step 1
//     closeCart();
//   };

//   const handleGoToShipping = () => {
//     if (!hasItems) return;
//     setStep("shipping");
//   };

//   const handleBackToCart = () => {
//     setStep("cart");
//   };

//   const handleChangeField = (field, value) => {
//     updateShippingInfo({ [field]: value });
//   };

//   const handleToggleGift = (checked) => {
//     updateShippingInfo({
//       isGift: checked,
//       // nếu bỏ tick thì clear info người nhận
//       ...(checked
//         ? {}
//         : { recipientName: "", recipientAddress: "" }),
//     });
//   };

//   const handleConfirmOrder = () => {
//     // Tạm thời: log ra, sau này bạn dùng shippingInfo + items để tạo order
//     console.log("ORDER SUBMIT", {
//       items,
//       cartTotal,
//       shippingInfo,
//     });

//     // TODO: chuyển sang trang xác nhận đơn hàng / thanh toán
//     // ví dụ: router.push("/checkout/summary")

//     handleClose();
//   };

//   return (
//     <div className={styles.overlay} onClick={handleClose}>
//       <aside
//         className={styles.drawer}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <header className={styles.header}>
//           <h2 className="display-xs fw-regular">
//             {step === "cart" ? "Giỏ hàng" : "Giao hàng"}
//           </h2>
//           <button
//             type="button"
//             className={styles.closeButton}
//             onClick={handleClose}
//             aria-label="Đóng"
//           >
//             ×
//           </button>
//         </header>

//         {/* Body */}
//         <div className={styles.body}>
//           {step === "cart" && (
//             <>
//               {!hasItems && (
//                 <div className={styles.emptyState}>
//                   <p className="text-md fw-regular">
//                     Chưa có sản phẩm nào trong giỏ
//                   </p>
//                   <Button
//                     variant="white"
//                     onClick={handleClose}
//                     className={styles.emptyButton}
//                   >
//                     XEM TẤT CẢ SẢN PHẨM
//                   </Button>
//                 </div>
//               )}

//               {hasItems && (
//                 <div className={styles.items}>
//                   {items.map((item) => (
//                     <div key={item.id} className={styles.itemRow}>
//                       <div className={styles.itemMedia}>
//                         <div className={styles.thumbWrapper}>
//                           {item.thumbnail && (
//                             <Image
//                               src={item.thumbnail}
//                               alt={item.name}
//                               fill
//                               className={styles.thumbImage}
//                             />
//                           )}
//                         </div>
//                       </div>

//                       <div className={styles.itemInfo}>
//                         <div className={styles.itemTitleRow}>
//                           <h3 className="text-md fw-medium">
//                             {item.name}
//                           </h3>
//                           <button
//                             type="button"
//                             className={styles.removeButton}
//                             onClick={() => removeItem(item.id)}
//                           >
//                             XÓA
//                           </button>
//                         </div>

//                         <p
//                           className={`text-sm fw-regular ${styles.itemPrice}`}
//                         >
//                           {formatPrice(item.price)}
//                         </p>

//                         <div className={styles.itemControls}>
//                           <div className={styles.qtyControl}>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 updateQuantity(
//                                   item.id,
//                                   item.quantity - 1
//                                 )
//                               }
//                             >
//                               −
//                             </button>
//                             <span>{item.quantity}</span>
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 updateQuantity(
//                                   item.id,
//                                   item.quantity + 1
//                                 )
//                               }
//                             >
//                               +
//                             </button>
//                           </div>

//                           <span className={styles.itemLineTotal}>
//                             {formatPrice(
//                               item.price * item.quantity
//                             )}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </>
//           )}

//           {step === "shipping" && (
//             <div>
//               {/* Người đặt */}
//               <div className={styles.formGroup}>
//                 <span className={styles.formSectionTitle}>
//                   THÔNG TIN NGƯỜI ĐẶT
//                 </span>
//                 <div className={styles.rowTwoCols}>
//                   <div className={styles.formGroup}>
//                     <label className={styles.label}>
//                       Tên người đặt
//                     </label>
//                     <input
//                       className={styles.input}
//                       type="text"
//                       value={shippingInfo.customerName}
//                       onChange={(e) =>
//                         handleChangeField(
//                           "customerName",
//                           e.target.value
//                         )
//                       }
//                     />
//                   </div>
//                   <div className={styles.formGroup}>
//                     <label className={styles.label}>
//                       Số điện thoại người đặt
//                     </label>
//                     <input
//                       className={styles.input}
//                       type="tel"
//                       value={shippingInfo.customerPhone}
//                       onChange={(e) =>
//                         handleChangeField(
//                           "customerPhone",
//                           e.target.value
//                         )
//                       }
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Ngày & giờ giao */}
//               <div className={styles.formGroup}>
//                 <span className={styles.formSectionTitle}>
//                   NGÀY GIAO
//                 </span>
//                 <input
//                   className={styles.input}
//                   type="date"
//                   value={shippingInfo.deliveryDate}
//                   onChange={(e) =>
//                     handleChangeField(
//                       "deliveryDate",
//                       e.target.value
//                     )
//                   }
//                 />
//                 <p className={styles.helperText}>
//                   Nếu cần đặt bánh gấp trong ngày, xin liên hệ hotline.
//                 </p>
//               </div>

//               <div className={styles.formGroup}>
//                 <span className={styles.formSectionTitle}>
//                   GIỜ GIAO
//                 </span>
//                 <select
//                   className={styles.select}
//                   disabled={!shippingInfo.deliveryDate}
//                   value={shippingInfo.deliverySlot}
//                   onChange={(e) =>
//                     handleChangeField(
//                       "deliverySlot",
//                       e.target.value
//                     )
//                   }
//                 >
//                   <option value="">
//                     {shippingInfo.deliveryDate
//                       ? "Chọn khung giờ..."
//                       : "Vui lòng chọn ngày giao trước"}
//                   </option>
//                   <option value="09:00 - 11:00">
//                     09:00 – 11:00
//                   </option>
//                   <option value="13:00 - 15:00">
//                     13:00 – 15:00
//                   </option>
//                   <option value="16:00 - 18:00">
//                     16:00 – 18:00
//                   </option>
//                 </select>
//               </div>

//               {/* Địa chỉ & ghi chú */}
//               <div className={styles.formGroup}>
//                 <span className={styles.formSectionTitle}>
//                   ĐỊA CHỈ
//                 </span>
//                 <input
//                   className={styles.input}
//                   type="text"
//                   value={shippingInfo.address}
//                   onChange={(e) =>
//                     handleChangeField("address", e.target.value)
//                   }
//                   placeholder="Số nhà, đường, phường/xã, quận/huyện, thành phố..."
//                 />
//               </div>

//               <div className={styles.formGroup}>
//                 <span className={styles.formSectionTitle}>
//                   GHI CHÚ GIAO HÀNG
//                 </span>
//                 <textarea
//                   className={styles.textarea}
//                   value={shippingInfo.note}
//                   onChange={(e) =>
//                     handleChangeField("note", e.target.value)
//                   }
//                   placeholder="Ví dụ: Giao trước 5h chiều, vui lòng gọi điện trước khi tới..."
//                 />
//               </div>

//               {/* Tặng bánh cho người khác */}
//               <div className={styles.checkboxRow}>
//                 <input
//                   id="gift-checkbox"
//                   type="checkbox"
//                   checked={shippingInfo.isGift}
//                   onChange={(e) =>
//                     handleToggleGift(e.target.checked)
//                   }
//                 />
//                 <label
//                   htmlFor="gift-checkbox"
//                   className={styles.label}
//                 >
//                   Bạn muốn tặng bánh cho người khác?
//                 </label>
//               </div>

//               {shippingInfo.isGift && (
//                 <div className={styles.rowTwoCols}>
//                   <div className={styles.formGroup}>
//                     <label className={styles.label}>
//                       Tên người nhận
//                     </label>
//                     <input
//                       className={styles.input}
//                       type="text"
//                       value={shippingInfo.recipientName}
//                       onChange={(e) =>
//                         handleChangeField(
//                           "recipientName",
//                           e.target.value
//                         )
//                       }
//                     />
//                   </div>
//                   <div className={styles.formGroup}>
//                     <label className={styles.label}>
//                       Địa chỉ người nhận
//                     </label>
//                     <input
//                       className={styles.input}
//                       type="text"
//                       value={shippingInfo.recipientAddress}
//                       onChange={(e) =>
//                         handleChangeField(
//                           "recipientAddress",
//                           e.target.value
//                         )
//                       }
//                     />
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         {hasItems && step === "cart" && (
//           <footer className={styles.footer}>
//             <div className={styles.totalRow}>
//               <span className="text-md fw-medium">Tổng tiền</span>
//               <span className="text-md fw-semibold">
//                 {formatPrice(cartTotal)}
//               </span>
//             </div>

//             <Button
//               variant="brand"
//               className={styles.checkoutButton}
//               onClick={handleGoToShipping}
//             >
//               TIẾP TỤC
//             </Button>

//             <button
//               type="button"
//               className={styles.clearButton}
//               onClick={clearCart}
//             >
//               Xoá toàn bộ giỏ hàng
//             </button>
//           </footer>
//         )}

//         {hasItems && step === "shipping" && (
//           <footer className={styles.footer}>
//             <div className={styles.summaryRow}>
//               <span className={styles.summaryLabel}>
//                 Tổng tiền sản phẩm
//               </span>
//               <span>{formatPrice(cartTotal)}</span>
//             </div>
//             <div className={styles.summaryRow}>
//               <span className={styles.summaryLabel}>
//                 Phí vận chuyển
//               </span>
//               <span className={styles.summaryValueMuted}>
//                 Tính phí vận chuyển
//               </span>
//             </div>

//             <div className={styles.footerRow}>
//               <button
//                 type="button"
//                 className={styles.backButton}
//                 onClick={handleBackToCart}
//               >
//                 <span className={styles.backButtonArrow}>←</span>
//                 <span>Quay lại giỏ hàng</span>
//               </button>

//               <Button
//                 variant="brand"
//                 className={styles.confirmButton}
//                 onClick={handleConfirmOrder}
//               >
//                 XÁC NHẬN
//               </Button>
//             </div>
//           </footer>
//         )}
//       </aside>
//     </div>
//   );
// }
// src/components/cart/CartDrawer.jsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import ShippingStep from "@/components/cart/ShippingStep";
import styles from "./CartDrawer.module.css";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    cartTotal,
    clearCart,
  } = useCart();

  const [step, setStep] = useState("cart"); // "cart" | "shipping"

  if (!isOpen) return null;

  const hasItems = items.length > 0;

  const goToShipping = () => {
    if (!hasItems) return;
    setStep("shipping");
  };

  const goBackToCart = () => {
    setStep("cart");
  };

  return (
    <div className={styles.overlay} onClick={closeCart}>
      <aside
        className={styles.drawer}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className={styles.header}>
          <h2 className="display-lg fw-regular">
            {step === "cart" ? "Giỏ hàng" : "Giao hàng"}
          </h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={closeCart}
            aria-label="Đóng giỏ hàng"
          >
            ×
          </button>
        </header>

        {/* Body */}
        <div className={styles.body}>
          {step === "cart" && (
            <>
              {!hasItems && (
                <div className={styles.emptyState}>
                  <p className="text-md fw-regular">
                    Chưa có sản phẩm nào trong giỏ
                  </p>
                  <Button
                    variant="white"
                    onClick={closeCart}
                    className={styles.emptyButton}
                  >
                    XEM TẤT CẢ SẢN PHẨM
                  </Button>
                </div>
              )}

              {hasItems && (
                <div className={styles.items}>
                  {items.map((item) => (
                    <div key={item.id} className={styles.itemRow}>
                      <div className={styles.itemMedia}>
                        <div className={styles.thumbWrapper}>
                          {item.thumbnail && (
                            <Image
                              src={item.thumbnail}
                              alt={item.name}
                              fill
                              className={styles.thumbImage}
                            />
                          )}
                        </div>
                      </div>

                      <div className={styles.itemInfo}>
                        <div className={styles.itemTitleRow}>
                          <h3 className="text-md fw-medium">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            className={styles.removeButton}
                            onClick={() => removeItem(item.id)}
                          >
                            XÓA
                          </button>
                        </div>

                        <p
                          className={`text-sm fw-regular ${styles.itemPrice}`}
                        >
                          {formatPrice(item.price)}
                        </p>

                        <div className={styles.itemControls}>
                          <div className={styles.qtyControl}>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.quantity - 1
                                )
                              }
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.quantity + 1
                                )
                              }
                            >
                              +
                            </button>
                          </div>

                          <span className={styles.itemLineTotal}>
                            {formatPrice(
                              item.price * item.quantity
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === "shipping" && (
            <ShippingStep
              cartTotal={cartTotal}
              onBack={goBackToCart}
            />
          )}
        </div>

        {/* Footer – chỉ hiện ở bước Giỏ hàng */}
        {hasItems && step === "cart" && (
          <footer className={styles.footer}>
            <div className={styles.totalRow}>
              <span className="text-md fw-medium">Tổng tiền</span>
              <span className="text-md fw-semibold">
                {formatPrice(cartTotal)}
              </span>
            </div>

            <Button
              variant="brand"
              className={styles.checkoutButton}
              onClick={goToShipping}
            >
              TIẾP TỤC
            </Button>

            <button
              type="button"
              className={`${styles.clearButton} text-xs`}
              onClick={clearCart}
            >
              Xoá toàn bộ giỏ hàng
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
