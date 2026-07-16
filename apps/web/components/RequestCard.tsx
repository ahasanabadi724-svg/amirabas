import type { BuyingRequest } from '../lib/types';

export function RequestCard({ request }: { request: BuyingRequest }) {
  return (
    <article className="request-card">
      <div>
        <span className="pill">{request.category}</span>
        <h3>{request.title}</h3>
        <p className="muted">خریدار: {request.buyer}</p>
      </div>
      <dl className="request-meta">
        <div><dt>مقدار</dt><dd>{request.quantity}</dd></div>
        <div><dt>شهر</dt><dd>{request.city}</dd></div>
        <div><dt>بودجه</dt><dd>{request.budget}</dd></div>
        <div><dt>مهلت</dt><dd>{request.expiresIn}</dd></div>
      </dl>
      <button className="primary-button full">ارسال پیشنهاد فروش</button>
    </article>
  );
}
