"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

import { useCart } from "@/context/CartContext";

const NAV_ITEMS = [
    { label: "BÁNH NƯỚNG", href: "/banh-nuong" },
    { label: "BÁNH Ổ", href: "/banh-o" },
    { label: "BÁNH THEO MÙA", href: "/banh-theo-mua" },
    { label: "GIỚI THIỆU", href: "/gioi-thieu" },
    { label: "LIÊN HỆ", href: "/lien-he" },
];

export default function Header() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { toggleCart, cartCount } = useCart();


    const isActive = (href) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    const handleToggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const handleCloseMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <>
            {/* Thanh header chính */}
            <div className={`container layout-grid-12 ${styles.headerInner}`}>
                {/* Hamburger (chỉ hiện trên màn nhỏ) */}
                <button
                    type="button"
                    className={styles.menuToggle}
                    onClick={handleToggleMenu}
                    aria-label="Mở menu"
                    aria-expanded={isMenuOpen}
                >
                    <span className={styles.menuIcon} />
                </button>

                {/* Logo - desktop: 3 cột, mobile: nằm giữa */}
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/images/logo.svg"
                        alt="Bread & Butter logo"
                        width={212}
                        height={24}
                        className={styles.logoImage}
                        priority
                    />
                </Link>

                {/* Nav ngang – chỉ hiện trên desktop */}
                <nav className={styles.nav}>
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navLink} ${isActive(item.href) ? styles.navLinkActive : ""
                                }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Cart - phải cùng hàng */}
                <div className={styles.cart}>
                    <button
                        type="button"
                        className={styles.cartButton}
                        aria-label="Giỏ hàng"
                        onClick={toggleCart}
                    >
                        <Image
                            src="/icons/icons-shopping-bag.svg"
                            alt="Cart"
                            width={28}
                            height={28}
                        />
                        {cartCount > 0 && (
                            <span className={styles.cartBadge}>{cartCount}</span>
                        )}
                    </button>

                </div>


            </div>

            {/* MENU MOBILE OVERLAY */}
            {/* MENU MOBILE OVERLAY (panel + backdrop) */}
            <div
                className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""
                    }`}
            >
                {/* lớp mờ phía sau */}
                <div
                    className={styles.mobileMenuBackdrop}
                    onClick={handleCloseMenu}
                />

                {/* panel trắng bên trái */}
                <div className={styles.mobileMenuPanel}>
                    <div className={styles.mobileMenuInner}>
                        <div className={styles.mobileMenuHeader}>
                            <span className={styles.mobileMenuTitle}>Menu</span>
                            <button
                                type="button"
                                className={styles.mobileClose}
                                onClick={handleCloseMenu}
                                aria-label="Đóng menu"
                            >
                                ×
                            </button>
                        </div>

                        <nav className={styles.mobileNav}>
                            {NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`${styles.mobileNavLink} ${isActive(item.href) ? styles.mobileNavLinkActive : ""
                                        }`}
                                    onClick={handleCloseMenu}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>

        </>
    );
}
