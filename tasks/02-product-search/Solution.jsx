"use client";

// Задача 02. Ваше решение: чините этот файл.

import { useEffect, useState } from "react";
import { ProductCard, Spinner } from "./helpers";

export default function ProductSearch({ category }) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [width, setWidth] = useState(null);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);;
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer  = setTimeout(() => {
      setLoading(true);
      setError(null);
      fetch(`/api/products?category=${category}&q=${query}`, { signal: controller.signal })
          .then((r) => {
            if (!r.ok)
              throw new Error(r.status)
          return r.json()}
          ).then(setProducts)
          .catch(e => { if (e.name !== 'AbortError') setError(e); })
          .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, 300);
    return () => {clearTimeout(timer); controller.abort();};
  }, [query, category]);

  const filtered = products.filter(p => p.inStock);

  const toggleFavorite = (id) => {
    const updatedProducts = products.map(p => p.id === id ? { ...p, favorite: !p.favorite } : p);
    setProducts(updatedProducts);
  };

  return (

      <div>
        <input value={query} onChange={e => setQuery(e.target.value)} />
        {loading && <Spinner />}
        {error && <p>Не удалось загрузить товары</p>}
        {!loading && filtered.length > 0 && <p>Найдено: {filtered.length}</p>}
        {!loading && !error && filtered.length === 0 && <p>Товаров не найдено</p>}
        {!loading && filtered.map(p => (
          <ProductCard
              selected={selectedId === p.id}
              key={p.id}
              product={p}
              compact={width < 600}
              onFavorite={() => toggleFavorite(p.id)}
              onClick={() => setSelectedId(p.id)}
          />
        ))}
      </div>
  );
}
