import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../data/products";

export default function Home() {
  const products = getAllProducts();
  const mens = products.filter((p) => p.category === "Men's");
  const womens = products.filter((p) => p.category === "Women's");

  return (
    <>
      <Head>
        <title>Sterlin Shop — Premium Boots</title>
        <meta
          name="description"
          content="Sterlin Shop — handcrafted boots for men and women."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-inner">
            <p className="hero-eyebrow">Autumn / Winter Collection</p>
            <h1 className="hero-title">
              Boots built for the <span className="hero-italic">long walk.</span>
            </h1>
            <p className="hero-sub">
              Full-grain leather. Hand-finished soles. Made to last longer than the trend.
            </p>
            <a href="#men" className="btn btn-primary">Shop the Collection</a>
          </div>
          <div className="hero-image-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1602250523342-d2212b96a297?fm=jpg&q=80&w=900&auto=format&fit=crop"
              alt="Sterlin Shop boots"
              className="hero-image"
            />
          </div>
        </section>

        {/* Category strip */}
        <section className="category-strip">
          <a href="#men" className="category-tile">
            <span>Men's Collection</span>
          </a>
          <a href="#women" className="category-tile">
            <span>Women's Collection</span>
          </a>
          <a href="/why-buy" className="category-tile">
            <span>Why Buy From Us</span>
          </a>
        </section>

        {/* Men's grid */}
        <section id="men" className="product-section">
          <div className="section-heading">
            <h2>Men's Boots</h2>
            <p>Built for the daily grind, tailored for the details.</p>
          </div>
          <div className="product-grid">
            {mens.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Women's grid */}
        <section id="women" className="product-section">
          <div className="section-heading">
            <h2>Women's Boots</h2>
            <p>Effortless silhouettes, uncompromising craftsmanship.</p>
          </div>
          <div className="product-grid">
            {womens.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
