import React from "react";
import Link from "next/link";

function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`} className="product-card">
      <div className="product-media">
        {product.badge && (
          <span className={`badge badge-${product.badge.toLowerCase()}`}>
            {product.badge}
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="product-photo"
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price-row">
          <span className="product-price">${product.price}</span>
          {product.oldPrice && (
            <span className="product-price-old">${product.oldPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
