// src/components/checkout/CheckoutDrawer.jsx
"use client";

import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import styles from "./CheckoutDrawer.module.css";

const SHIPPING_FEE = 30000;

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}

export default function CheckoutDrawer() {
  const {
    isCheckoutOpen,
    closeCheckout,
    openCart,           // để xử lý nút Back quay lại giỏ hàng
    items,
    cartTotal,
    checkoutForm,
    updateCheckoutField,
    resetCheckoutForm,
  } = useCart();

  if (!isCheckoutOpen) return null;

  const grandTotal = cartTotal + SHIPPING_FEE;

  // ví dụ validate đơn giản
  const isFormValid =
    checkoutForm.customerName &&
    checkoutForm.customerPhone &&
    checkoutForm.deliveryDate &&
    checkoutForm.timeSlot &&
    checkoutForm.address &&
    (!checkoutForm.giftForOther ||
      (checkoutForm.recipientName && checkoutForm.recipientAddress));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) {
      // ở đây bạn có thể set thêm state errors nếu muốn highlight từng field
      return;
    }

    // TODO: lưu order, dẫn tới trang xác nhận, v.v.
    console.log("ORDER DATA:", {
      items,
      cartTotal,
      shippingFee: SHIPPING_FEE,
      grandTotal,
      checkoutForm,
    });

    // Sau khi tạo đơn thành công:
    // resetCheckoutForm();
    // closeCheckout();
  };

  return (
    <div className={styles.overlay} onClick={closeCheckout}>
      <aside
        className={styles.drawer}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className={styles.header}>
          <button
            type="button"
            className={styles.backButton}
            onClick={() => {
              closeCheckout();
              openCart();   // quay lại giỏ hàng
            }}
          >
            ←
          </button>
          <h2 className="display-lg fw-regular">Giao hàng</h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={closeCheckout}
          >
            ×
          </button>
        </header>

        {/* Body: form giao hàng */}
        <form className={styles.body} onSubmit={handleSubmit}>
          {/* TÊN NGƯỜI ĐẶT */}
          <div className={styles.field}>
            <label className="text-sm fw-medium">Tên người đặt</label>
            <input
              type="text"
              value={checkoutForm.customerName}
              onChange={(e) =>
                updateCheckoutField("customerName", e.target.value)
              }
            />
          </div>

          {/* SỐ ĐIỆN THOẠI */}
          <div className={styles.field}>
            <label className="text-sm fw-medium">
              Số điện thoại người đặt
            </label>
            <input
              type="tel"
              value={checkoutForm.customerPhone}
              onChange={(e) =>
                updateCheckoutField("customerPhone", e.target.value)
              }
            />
          </div>

          {/* NGÀY GIAO + LỊCH CUSTOM CỦA BẠN */}
          {/* Bạn giữ nguyên component lịch đã làm, chỉ cần:
              - value = checkoutForm.deliveryDate
              - onSelect = (dateString) => updateCheckoutField("deliveryDate", dateString)
          */}

          {/* GIỜ GIAO */}
          {/* ... tương tự, onChange => updateCheckoutField("timeSlot", value) */}

          {/* ĐỊA CHỈ, GHI CHÚ, checkbox tặng người khác, ... */}
          {/* Với từng input/textarea/checkbox đều dùng checkoutForm + updateCheckoutField */}

          {/* FOOTER: tổng tiền + nút XÁC NHẬN */}
          <footer className={styles.footer}>
            <div className={styles.totalRow}>
              <div>
                <div className="text-sm">Tổng tiền sản phẩm</div>
                <div className="text-md fw-medium">
                  {formatPrice(cartTotal)}
                </div>
              </div>
              <div>
                <div className="text-sm">Phí vận chuyển</div>
                <div className="text-md fw-medium">
                  {formatPrice(SHIPPING_FEE)}
                </div>
              </div>
            </div>

            <div className={styles.grandTotalRow}>
              <span className="text-md fw-semibold">Tổng cộng</span>
              <span className="text-md fw-semibold">
                {formatPrice(grandTotal)}
              </span>
            </div>

            <Button
              variant="brand"
              className={styles.submitButton}
              type="submit"
              disabled={!isFormValid}
            >
              XÁC NHẬN
            </Button>
          </footer>
        </form>
      </aside>
    </div>
  );
}
