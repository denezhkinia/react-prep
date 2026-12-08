"use client";

// Задача 02. Ваше решение: чините этот файл.

import { useEffect, useState } from "react";
import { ProductCard, Spinner } from "./helpers";

export default function ProductSearch({ category }) {
  const [query, setQuery] = useState();
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    window.addEventListener('resize', () => setWidth(window.innerWidth));
  }, []);

  useEffect(() => {
    setTimeout(() => {
      fetch(`/api/products?category=${category}&q=${query}`)
        .then(r => r.json())
        .then(setProducts);
    }, 300);
  }, [query]);

  useEffect(() => {
    setFiltered(products.filter(p => p.inStock));
  }, [products]);

  if (!products) return <Spinner />;

  const [selected, setSelected] = useState(null);

  const toggleFavorite = (product) => {
    product.favorite = !product.favorite;
    setProducts([...products]);
  };

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      {filtered.length && <p>Найдено: {filtered.length}</p>}
      {filtered.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          compact={width < 600}
          onFavorite={() => toggleFavorite(p)}
          onClick={() => setSelected(p)}
        />
      ))}
    </div>
  );
}
