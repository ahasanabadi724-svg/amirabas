import type { Product } from '../lib/types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-emoji" aria-hidden="true">{product.image}</div>
      <div className="card-content">
        <div className="card-topline">
          <span>{product.category}</span>
          {product.verified && <span className="verified">تأیید شده</span>}
        </div>
        <h3>{product.title}</h3>
        <p className="muted">{product.seller} · {product.city}</p>
        <div className="price-row">
          <strong>{product.price}</strong>
          <span>/ {product.unit}</span>
        </div>
        <p className="min-order">حداقل سفارش: {product.minOrder}</p>
        <div className="tag-row">
          {product.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <button className="outline-button full">درخواست قیمت</button>
      </div>
    </article>
  );
}
