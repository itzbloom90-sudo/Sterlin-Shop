import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getAllProducts, getProductById } from "../../data/products";
import { useCart } from "../../context/CartContext";

export async function getStaticPaths() {
  const products = getAllProducts();
  return {
    paths: products.map((p) => ({ params: { id: p.id } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const product = getProductById(params.id);
  return { props: { product } };
}

export default function ProductPage({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <>
      <Head>
        <title>{product.name} — Sterlin Shop</title>
        <meta name="description" content={product.description} />
      </Head>

      <Header />

      <main className="product-page">
        <Link href="/" className="back-link">&larr; Back to shop</Link>

        <div className="product-detail">
          <div className="product-detail-media">
            {product.badge && (
              <span className={`badge badge-${product.badge.toLowerCase()}`}>
                {product.badge}
              </span>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.name}
              className="product-detail-photo"
            />
          </div>

          <div className="product-detail-info">
            <p className="product-category">{product.category}</p>
            <h1 className="product-detail-name">{product.name}</h1>

            <div className="product-price-row large">
              <span className="product-price">${product.price}</span>
              {product.oldPrice && (
                <span className="product-price-old">${product.oldPrice}</span>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            <ul className="product-details-list">
              {product.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>

            <div className="size-selector-block">
              <p className="size-label">
                Select Size {sizeError && <span className="size-error">— please choose a size</span>}
              </p>
              <div className="size-grid">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? "selected" : ""}`}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="add-to-cart-row">
              <div className="qty-selector">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>

              <button className="btn btn-primary btn-add" onClick={handleAdd}>
                {justAdded ? "Added ✓" : "Add to Cart"}
              </button>
            </div>

            {justAdded && (
              <p className="added-note">
                Added to your cart —{" "}
                <Link href="/cart" className="added-link">
                  view cart
                </Link>
              </p>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
