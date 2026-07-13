import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            Sterlin <span className="logo-accent">Shop</span>
          </div>
          <p className="footer-tagline">Boots built for the long walk.</p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link href="/#men">Men's Boots</Link>
          <Link href="/#women">Women's Boots</Link>
          <Link href="/cart">Your Cart</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/why-buy">Why Buy From Us</Link>
          <a href="#">Shipping &amp; Returns</a>
          <a href="#">Size Guide</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <a href="mailto:support@sterlinshop.com">support@sterlinshop.com</a>
          <a href="#">Customer Service</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">&copy; Sterlin Shop 2006. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
