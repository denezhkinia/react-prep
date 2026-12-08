"use client";

import { memo } from "react";

export function Spinner() {
  return <p>Загрузка…</p>;
}

// memo — чтобы было видно, какие пропсы ломают мемоизацию.
export const ProductCard = memo(function ProductCard({
  product,
  compact,
  onFavorite,
  onClick,
}) {
  return (
    <div className="card" onClick={onClick} style={{ fontSize: compact ? 12 : 16 }}>
      <b>{product.name}</b>{" "}
      <button
        onClick={e => {
          e.stopPropagation();
          onFavorite();
        }}
      >
        {product.favorite ? "★" : "☆"}
      </button>
    </div>
  );
});
