import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const shipping = items.length > 0 ? 15 : 0;
  const grandTotal = totalPrice + shipping;

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  return (
    <>
      <Head>
        <title>Your Cart — Sterlin Shop</title>
      </Head>

      <Header />

      <main className="cart-page">
        <h1 className="cart-title">Your Cart</h1>

        {checkedOut ? (
          <div className="checkout-success">
            <h2>Thank you for your order.</h2>
            <p>This is a demo storefront, so no real payment was processed — but your cart has been cleared as if it were.</p>
            <Link href="/" className="btn btn-primary">Continue Shopping</Link>
          </div>
        ) : items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link href="/" className="btn btn-primary">Browse Boots</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <ul className="cart-items">
              {items.map((item) => (
                <li className="cart-item" key={item.key}>
                  <div className="cart-item-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="cart-item-photo" />
                  </div>

                  <div className="cart-item-info">
                    <p className="product-category">{item.category}</p>
                    <Link href={`/product/${item.id}`} className="cart-item-name">
                      {item.name}
                    </Link>
                    <p className="cart-item-size">Size: {item.size}</p>
                    <p className="cart-item-price">${item.price}</p>

                    <div className="qty-selector small">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-side">
                    <p className="cart-item-subtotal">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.key)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
              <button className="btn btn-primary btn-checkout" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
