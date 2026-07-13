import React from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

function Header() {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo">
          Sterlin <span className="logo-accent">Shop</span>
        </Link>

        <nav className="main-nav">
          <Link href="/">Home</Link>
          <Link href="/#men">Men's</Link>
          <Link href="/#women">Women's</Link>
          <Link href="/why-buy">Why You Should Buy From Sterlin Shop</Link>
        </nav>

        <Link href="/cart" className="cart-link">
          <svg viewBox="0 0 24 24" className="cart-icon" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M6 6H21L19 15H8L6 6ZM6 6L5 3H2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="20" r="1.4" fill="currentColor" />
            <circle cx="18" cy="20" r="1.4" fill="currentColor" />
          </svg>
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </Link>
      </div>
    </header>
  );
}

export default Header;
