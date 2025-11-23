// src/app/don-hang/[orderId]/page.jsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import styles from "./OrderSummary.module.css";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}

export default function OrderSummaryPage() {
  const { orderId } = useParams();
  const router = useRouter();
  const { lastOrder, clearCart } = useCart();

  const [completed, setCompleted] = useState(false);
  const [countdown, setCountdown] = useState(7);

  // Đếm ngược sau khi Hoàn tất đơn hàng
  useEffect(() => {
    if (!completed) return;
    const timer = setInterval(() => {
      setCountdown((c) => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [completed]);

  useEffect(() => {
    if (completed && countdown === 0) {
      router.push("/");
    }
  }, [completed, countdown, router]);

  // Không tìm thấy order
  if (!lastOrder || lastOrder.id !== orderId) {
    return (
      <main className={styles.page}>
        <div className={'container'}>
          <button
            className={`${styles.backHomeLink} text-sm`}
            type="button"
            onClick={() => router.push("/")}
          >
             Quay về Trang chủ
          </button>

          <section className={styles.card}>
            <h1 className={styles.title}>
              Không tìm thấy thông tin đơn hàng.
            </h1>
            <p className={styles.text}>
              Vui lòng đặt lại đơn hoặc quay về trang chủ.
            </p>
            <Button
              variant="brand"
              className={styles.primaryButton}
              onClick={() => router.push("/")}
            >
              QUAY VỀ TRANG CHỦ
            </Button>
          </section>

        </div>

      </main>
    );
  }

  const {
    customerName,
    customerPhone,
    address,
    note,
    isGift,
    giftName,
    giftPhone,
    deliveryDate,
    deliverySlot,
    items,
    subtotal,
    shippingFee,
    total,
  } = lastOrder;

  const handleComplete = () => {
    if (!completed) {
      clearCart();       // xoá sản phẩm trong giỏ
      setCompleted(true);
    }
  };

  const dateLabel = deliveryDate
    ? new Date(deliveryDate).toLocaleDateString("vi-VN")
    : "";

  return (
    <main className={styles.page}>
      <div className={'container'}>
        {/* Không header/footer – chỉ nút Về nhà */}
        <button
          className={`${styles.backHomeLink} text-sm`}
          type="button"
          onClick={() => router.push("/")}
        >
          Quay về Trang chủ
        </button>

        {/* Khối hướng dẫn thanh toán */}
        <section className={styles.paymentCard}>
          <h1 className={styles.mainTitle} >Hướng dẫn thanh toán</h1>
          <p className={styles.text}>
            Xin vui lòng chuyển khoản thanh toán vào tài khoản sau và ấn nút{" "}
            <strong>"Hoàn tất đơn hàng"</strong>. BREAD&BUTTER BAKERY sẽ gọi điện xác
            nhận đơn hàng của bạn trong thời gian sớm nhất.
          </p>

          <div className={styles.bankInfo}>
            <div>Ngân hàng MB Bank</div>
            <div>Số tài khoản: 123456789</div>
            <div>Chủ tài khoản: BREAD&BUTTER BAKERY</div>
            <div>Nội dung: {`Thanh toan don ${orderId}`}</div>
          </div>

          <Button
            variant="brand"
            className={styles.primaryButton}
            onClick={handleComplete}
          >
            HOÀN TẤT ĐƠN HÀNG
          </Button>

          {completed && (
            <p className={styles.successText}>
              Đã ghi nhận đơn hàng. Bạn sẽ được chuyển về trang chủ trong{" "}
              {countdown} giây.
            </p>
          )}
        </section>

        {/* Chi tiết đơn hàng */}
        <section className={styles.summaryCard}>
          <h2 className={styles.sectionTitle}>Chi tiết đơn hàng</h2>

          <div className={styles.summaryGrid}>
            <div>
              <h3>Người đặt</h3>
              <p>{customerName}</p>
              <p>{customerPhone}</p>
            </div>
            <div>
              <h3>Người nhận</h3>
              <p>{isGift ? giftName || customerName : customerName}</p>
              <p>{isGift ? giftPhone || customerPhone : customerPhone}</p>
            </div>
          </div>

          <div className={styles.block}>
            <h3>Địa chỉ giao hàng</h3>
            <p>{address}</p>
          </div>

          <div className={styles.block}>
            <h3>Giao ngày</h3>
            <p>
              {dateLabel} • {deliverySlot}
            </p>
          </div>

          <div className={styles.block}>
            <h3>Đơn hàng</h3>
            {items.map((item) => (
              <div key={item.id} className={styles.lineItem}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>
                  {formatPrice((Number(item.price) || 0) * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.block}>
            <div className={styles.summaryRow}>
              <span>Thành tiền</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Phí vận chuyển</span>
              <span>{formatPrice(shippingFee)}</span>
            </div>
            <div className={styles.summaryRowTotal}>
              <span>Tổng</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {note && (
            <div className={styles.block}>
              <h3>Ghi chú</h3>
              <p>{note}</p>
            </div>
          )}

          {completed && (
            <Button
              variant="white"
              className={styles.backHomeButton}
              onClick={() => router.push("/")}
            >
              QUAY VỀ TRANG CHỦ
            </Button>
          )}
        </section>
      </div>
    </main>
  );
}
