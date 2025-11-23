// src/components/cart/ShippingStep.jsx
"use client";

import { useState, useMemo, useEffect } from "react";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import styles from "./ShippingStep.module.css";
import { useRouter } from "next/navigation";

// format tiền
function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(Number(price) || 0) + "₫";
}

// Tháng tiếng Việt
const MONTH_LABELS = [
  "Tháng Một",
  "Tháng Hai",
  "Tháng Ba",
  "Tháng Tư",
  "Tháng Năm",
  "Tháng Sáu",
  "Tháng Bảy",
  "Tháng Tám",
  "Tháng Chín",
  "Tháng Mười",
  "Tháng Mười Một",
  "Tháng Mười Hai",
];

// chỉ cho phép 11 & 12/2025
const YEAR = 2025;
const MIN_MONTH = 10; // 0-based: 10 = Tháng 11
const MAX_MONTH = 11; // 11 = Tháng 12

const TIME_SLOTS = [
  "09:00 - 11:00",
  "11:00 - 13:00",
  "13:00 - 15:00",
  "15:00 - 17:00",
];

export default function ShippingStep({ cartTotal, onBack }) {
  const router = useRouter();
  const { items, shippingInfo, updateShippingInfo, setLastOrder, closeCart, } = useCart();

  // ================== STATE FORM (khởi tạo từ shippingInfo để lưu được khi reopen) ==================
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [isGift, setIsGift] = useState(false);
  const [giftName, setGiftName] = useState("");
  const [giftPhone, setGiftPhone] = useState("");

  const [currentMonth, setCurrentMonth] = useState(MIN_MONTH);
  const [selectedDate, setSelectedDate] = useState(null); // Date object
  const [selectedSlot, setSelectedSlot] = useState("");

  const [errors, setErrors] = useState({});

  // 👉 Khi mở step shipping, load lại data từ context (giữ dữ liệu nếu user từng nhập)
  useEffect(() => {
    if (!shippingInfo) return;
    setCustomerName(shippingInfo.customerName || "");
    setCustomerPhone(shippingInfo.customerPhone || "");
    setAddress(shippingInfo.address || "");
    setNote(shippingInfo.note || "");
    setIsGift(!!shippingInfo.isGift);
    setGiftName(shippingInfo.giftName || "");
    setGiftPhone(shippingInfo.giftPhone || "");

    if (shippingInfo.deliveryDate) {
      const d = new Date(shippingInfo.deliveryDate);
      setSelectedDate(d);
      setCurrentMonth(d.getMonth());
      setSelectedSlot(shippingInfo.deliverySlot || "");
    }
  }, [shippingInfo]);

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  // ================== CALENDAR HELPERS ==================
  const monthTitle = `${MONTH_LABELS[currentMonth]}, ${YEAR}`;

  const daysMatrix = useMemo(() => {
    const first = new Date(YEAR, currentMonth, 1);
    const lastDay = new Date(YEAR, currentMonth + 1, 0).getDate();

    // chuyển Sunday = 0 -> Monday = 0
    const firstWeekday = (first.getDay() + 6) % 7;

    const cells = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= lastDay; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [currentMonth]);

  const isPrevDisabled = currentMonth <= MIN_MONTH;
  const isNextDisabled = currentMonth >= MAX_MONTH;

  const handlePrevMonth = () => {
    if (!isPrevDisabled) setCurrentMonth((m) => m - 1);
  };

  const handleNextMonth = () => {
    if (!isNextDisabled) setCurrentMonth((m) => m + 1);
  };

  const handleSelectDay = (day) => {
    if (!day) return;
    const candidate = new Date(YEAR, currentMonth, day);
    const candidateMidnight = new Date(
      candidate.getFullYear(),
      candidate.getMonth(),
      candidate.getDate()
    );
    // Disable ngày trước hoặc bằng hôm nay
    if (candidateMidnight <= today) return;

    setSelectedDate(candidate);
    setSelectedSlot(""); // reset slot khi đổi ngày
  };

  const isDayDisabled = (day) => {
    if (!day) return true;
    const candidate = new Date(YEAR, currentMonth, day);
    const candidateMidnight = new Date(
      candidate.getFullYear(),
      candidate.getMonth(),
      candidate.getDate()
    );
    return candidateMidnight <= today;
  };

  const isDaySelected = (day) => {
    if (!day || !selectedDate) return false;
    return (
      selectedDate.getFullYear() === YEAR &&
      selectedDate.getMonth() === currentMonth &&
      selectedDate.getDate() === day
    );
  };

  const formattedSelectedDate = selectedDate
    ? selectedDate.toLocaleDateString("vi-VN")
    : "";

  // ================== VALIDATION + SUBMIT ==================
  const validate = () => {
    const newErrors = {};

    if (!customerName.trim()) {
      newErrors.customerName = "Vui lòng nhập tên người đặt hợp lệ.";
    }

    if (!customerPhone.trim()) {
      newErrors.customerPhone =
        "Vui lòng nhập số điện thoại hợp lệ.";
    } else if (!/^[0-9]{8,11}$/.test(customerPhone.trim())) {
      newErrors.customerPhone =
        "Số điện thoại chỉ gồm 8–11 chữ số.";
    }

    if (!address.trim()) {
      newErrors.address = "Vui lòng nhập địa chỉ hợp lệ.";
    }

    if (!selectedDate) {
      newErrors.deliveryDate = "Vui lòng chọn ngày giao hợp lệ.";
    }

    if (!selectedSlot) {
      newErrors.deliverySlot = "Vui lòng chọn khung giờ giao.";
    }

    if (isGift) {
      if (!giftName.trim()) {
        newErrors.giftName =
          "Vui lòng nhập tên người nhận hợp lệ.";
      }
      if (!giftPhone.trim()) {
        newErrors.giftPhone =
          "Vui lòng nhập số điện thoại hợp lệ.";
      } else if (!/^[0-9]{8,11}$/.test(giftPhone.trim())) {
        newErrors.giftPhone =
          "Số điện thoại chỉ gồm 8–11 chữ số.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // 1) lưu shippingInfo vào context
    const deliveryDateISO = selectedDate
      ? selectedDate.toISOString()
      : "";

    updateShippingInfo({
      customerName,
      customerPhone,
      address,
      note,
      isGift,
      giftName: isGift ? giftName : "",
      giftPhone: isGift ? giftPhone : "",
      deliveryDate: deliveryDateISO,
      deliverySlot: selectedSlot,
    });

    // 2) tạo đơn hàng + lưu vào context
    const orderId = Date.now().toString();
    const SHIPPING_FEE = 30000;

    const orderData = {
      id: orderId,
      customerName,
      customerPhone,
      address,
      note,
      deliveryDate: deliveryDateISO,
      deliverySlot: selectedSlot,

      isGift,
      recipientName: isGift ? giftName : customerName,
      recipientPhone: isGift ? giftPhone : customerPhone,

      items,
      subtotal: cartTotal,
      shippingFee: SHIPPING_FEE,
      total: cartTotal + SHIPPING_FEE,
    };

    setLastOrder(orderData);

    // 3) đóng drawer + chuyển sang trang /don-hang/[id]
    closeCart();
    router.push(`/don-hang/${orderId}`);
  };

  // ================== RENDER ==================
  return (
    <div className={styles.wrapper} >
      {/* FORM SCROLLABLE */}
      <div className={styles.form}>
        {/* Tên người đặt */}
        <div className={styles.field}>
          <label className={styles.label}>Tên người đặt</label>
          <input
            className={styles.input}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Nhập tên người đặt..."
          />
          {errors.customerName && (
            <p className={styles.error}>{errors.customerName}</p>
          )}
        </div>

        {/* SĐT người đặt */}
        <div className={styles.field}>
          <label className={styles.label}>Số điện thoại người đặt</label>
          <input
            className={styles.input}
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="Nhập số điện thoại..."
          />
          {errors.customerPhone && (
            <p className={styles.error}>{errors.customerPhone}</p>
          )}
        </div>

        {/* Ngày giao - Calendar */}
        <div className={styles.field}>
          <label className={styles.label}>Ngày giao</label>

          <div className={styles.calendar}>
            <div className={styles.calendarHeader}>
              <button
                type="button"
                className={`${styles.monthNav} ${isPrevDisabled ? styles.monthNavDisabled : ""
                  }`}
                onClick={handlePrevMonth}
                disabled={isPrevDisabled}
              >
                ‹
              </button>
              <span className={styles.monthTitle}>{monthTitle}</span>
              <button
                type="button"
                className={`${styles.monthNav} ${isNextDisabled ? styles.monthNavDisabled : ""
                  }`}
                onClick={handleNextMonth}
                disabled={isNextDisabled}
              >
                ›
              </button>
            </div>

            <div className={styles.weekdays}>
              <span>Hai</span>
              <span>Ba</span>
              <span>Tư</span>
              <span>Năm</span>
              <span>Sáu</span>
              <span>Bảy</span>
              <span>CN</span>
            </div>

            <div className={styles.daysGrid}>
              {daysMatrix.map((day, index) => {
                if (!day) {
                  return (
                    <span key={index} className={styles.dayEmpty} />
                  );
                }

                const disabled = isDayDisabled(day);
                const selected = isDaySelected(day);

                return (
                  <button
                    key={index}
                    type="button"
                    className={`${styles.day} ${disabled ? styles.dayDisabled : ""
                      } ${selected ? styles.daySelected : ""}`}
                    onClick={() => handleSelectDay(day)}
                    disabled={disabled}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <p className={styles.calendarNote}>
              Nếu cần đặt bánh gấp trong ngày, xin liên hệ hotline:
              <span> 090 2123 456</span>
            </p>
          </div>

          {errors.deliveryDate && (
            <p className={styles.error}>{errors.deliveryDate}</p>
          )}
        </div>

        {/* Giờ giao */}
        <div className={styles.field}>
          <label className={styles.label}>
            Giờ giao{" "}
            {selectedDate && `(ngày ${formattedSelectedDate})`}
          </label>

          <select
            className={styles.select}
            value={selectedSlot}
            onChange={(e) => setSelectedSlot(e.target.value)}
            disabled={!selectedDate}
          >
            <option value="">
              {selectedDate
                ? "Chọn khung giờ..."
                : "Vui lòng chọn ngày giao trước"}
            </option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>

          {errors.deliverySlot && (
            <p className={styles.error}>{errors.deliverySlot}</p>
          )}
        </div>

        {/* Địa chỉ */}
        <div className={styles.field}>
          <label className={styles.label}>Địa chỉ</label>
          <input
            className={styles.input}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Nhập địa chỉ giao hàng..."
          />
          {errors.address && (
            <p className={styles.error}>{errors.address}</p>
          )}
        </div>

        {/* Ghi chú */}
        <div className={styles.field}>
          <label className={styles.label}>Ghi chú giao hàng</label>
          <textarea
            className={styles.textarea}
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ghi chú thêm cho shipper (nếu có)..."
          />
        </div>

        {/* Checkbox tặng bánh */}
        <div className={styles.field}>
          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={isGift}
              onChange={(e) => setIsGift(e.target.checked)}
            />
            <span>Bạn muốn tặng bánh cho người khác?</span>
          </label>
        </div>

        {/* Thông tin người nhận nếu là quà tặng */}
        {isGift && (
          <>
            <div className={styles.field}>
              <label className={styles.label}>Tên người nhận</label>
              <input
                className={styles.input}
                value={giftName}
                onChange={(e) => setGiftName(e.target.value)}
                placeholder="Nhập tên người nhận..."
              />
              {errors.giftName && (
                <p className={styles.error}>{errors.giftName}</p>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Số điện thoại người nhận
              </label>
              <input
                className={styles.input}
                value={giftPhone}
                onChange={(e) => setGiftPhone(e.target.value)}
                placeholder="Nhập số điện thoại người nhận..."
              />
              {errors.giftPhone && (
                <p className={styles.error}>{errors.giftPhone}</p>
              )}
            </div>
          </>
        )}
      </div>

      {/* FOOTER */}
      <div className={styles.footer}>
        <div className={styles.footerInfo}>
          <div>
            <div className={styles.footerLabel}>Tổng tiền sản phẩm</div>
            <div className={styles.footerValue}>
              {formatPrice(cartTotal)}
            </div>
          </div>
          <div>
            <div className={styles.footerLabel}>Phí vận chuyển</div>
            <div className={styles.footerValue}>Tính phí vận chuyển</div>
          </div>
        </div>

        <div className={styles.footerActions}>
          <Button
            variant="white"
            className={styles.backButton}
            onClick={onBack}
          >
            ← Quay lại giỏ hàng
          </Button>

          <Button
            variant="brand"
            className={styles.confirmButton}
            onClick={handleSubmit}
          >
            XÁC NHẬN
          </Button>
        </div>
      </div>
    </div>
  );
}
