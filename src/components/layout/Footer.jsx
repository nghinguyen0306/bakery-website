"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (error) setError(""); // clear error khi user đang gõ lại
  };

  const isValidEmail = (value) => {
    // validate đơn giản, đủ dùng cho UI
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleSubmit = () => {
    const trimmed = email.trim();

    if (!isValidEmail(trimmed)) {
      setError("Vui lòng nhập email hợp lệ");
      return;
    }

    // Nếu hợp lệ: mở modal + clear input
    setError("");
    setIsModalOpen(true);
    setEmail("");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <footer className={styles.footer}>
      {/* Khối nội dung chính */}
      <div className="container">
        <div className={`layout-grid-12 ${styles.footerGrid}`}>
          {/* Cột trái: thông tin & social */}
          <div className={styles.leftCol}>
            {/* Khối địa chỉ */}
            <div className={styles.block}>
              <h3 className={`text-md fw-medium ${styles.leftHeading}`}>
                BREAD&amp;BUTTER BAKERY
              </h3>

              <p className={`text-sm fw-regular ${styles.addressLine}`}>
                24 Hồ Tùng Mậu, P. Bến Thành, HCM
              </p>
              <p className={`text-sm fw-regular ${styles.addressLine}`}>
                27A Nguyễn Trung Trực, P. Bến Thành, HCM
              </p>
            </div>

            {/* Khối social */}
            <div className={styles.block}>
              <h4 className={`text-md fw-medium ${styles.leftHeading}`}>
                THEO DÕI BREAD&amp;BUTTER BAKERY
              </h4>

              <div className={styles.socialRow}>
                <button
                  type="button"
                  className={styles.socialButton}
                  aria-label="Facebook Bread&Butter"
                >
                  <Image
                    src="/icons/icons-facebook.svg"
                    alt="Facebook"
                    width={24}
                    height={24}
                  />
                </button>

                <button
                  type="button"
                  className={styles.socialButton}
                  aria-label="TikTok Bread&Butter"
                >
                  <Image
                    src="/icons/icons-tiktok.svg"
                    alt="TikTok"
                    width={24}
                    height={24}
                  />
                </button>
              </div>
            </div>

            {/* Bản quyền */}
            <p className={`text-sm fw-regular ${styles.copyText}`}>
              Bản quyền thuộc về Bread&amp;Butter © 2025
            </p>
          </div>

          {/* Cột phải: newsletter */}
          <div className={styles.rightCol}>
            <h3 className={`display-md fw-regular ${styles.newsletterTitle}`}>
              Đăng ký để nhận thông tin khuyến mãi sớm nhất
            </h3>

            {/* Input email + mũi tên */}
            <div className={styles.emailRow}>
              <input
                type="email"
                className={styles.emailInput}
                placeholder="Nhập địa chỉ email của bạn"
                aria-label="Nhập địa chỉ email của bạn"
                value={email}
                onChange={handleEmailChange}
              />
              <button
                type="button"
                className={styles.emailSubmit}
                aria-label="Đăng ký nhận bản tin"
                onClick={handleSubmit}
              >
                <Image
                  src="/icons/icons-arrow-right.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </button>
            </div>

            {/* Thông báo lỗi email */}
            {error && (
              <p className={`text-sm fw-regular ${styles.emailError}`}>
                {error}
              </p>
            )}

            <p className={`text-sm fw-regular ${styles.newsletterDesc}`}>
              Đăng ký để nhận thông tin về các sản phẩm, bộ sưu tập mới, cửa
              hàng, sự kiện và các vấn đề đáng quan tâm của Bread&amp;Butter.
            </p>
          </div>
        </div>
      </div>

      {/* Logo footer tràn viền */}
      <div className={styles.footerLogoWrapper}>
        <Image
          src="/images/logo-footer-gradient.svg"
          alt="Bread&Butter"
          width={1440}
          height={320}
          className={styles.footerLogoImage}
          priority
        />
      </div>

      {/* Modal báo thành công */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={handleCloseModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()} // tránh click xuyên
          >
            <h4 className={`display-sm fw-medium ${styles.modalTitle}`}>
              Đăng ký thành công
            </h4>
            <p className={`text-sm fw-regular ${styles.modalBody}`}>
              Cảm ơn bạn đã đăng ký nhận thông tin từ Bread&amp;Butter.
            </p>
            <button
              type="button"
              className={styles.modalButton}
              onClick={handleCloseModal}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
