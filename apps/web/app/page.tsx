import Link from 'next/link';
import { ProductCard } from '../components/ProductCard';
import { RequestCard } from '../components/RequestCard';
import { categories } from '../lib/mock-data';
import { getProducts, getRequests, getStats } from '../lib/api';

export default async function HomePage() {
  const [products, requests, stats] = await Promise.all([getProducts(), getRequests(), getStats()]);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">بازار عمده‌فروشی ایران</span>
            <h1>خریدار و فروشنده عمده را سریع، امن و هوشمند به هم وصل کنید.</h1>
            <p>
              بازارهاب یک نمونه وب‌اپ شبیه پلتفرم‌های B2B است: جستجوی کالا، دریافت قیمت، ثبت درخواست خرید و مدیریت سرنخ‌های فروش در یک پنل فارسی.
            </p>
            <form className="search-box">
              <input aria-label="جستجوی محصول" placeholder="مثلاً پسته، خرما، برنج یا کارتن بسته‌بندی" />
              <button type="submit">جستجو در بازار</button>
            </form>
            <div className="hero-actions">
              <Link href="/products" className="primary-button">مشاهده محصولات</Link>
              <Link href="/requests" className="outline-button">ثبت درخواست خرید</Link>
            </div>
          </div>
          <div className="hero-panel">
            <div className="deal-card floating-card">
              <span>درخواست فوری</span>
              <strong>۲۵ تن سیب زمینی صنعتی</strong>
              <small>۳ پیشنهاد در ۴۵ دقیقه</small>
            </div>
            <div className="phone-mock">
              <div className="phone-header" />
              <div className="phone-row"><span>🍚</span><div><strong>برنج هاشمی</strong><small>رشت · تأمین‌کننده تأیید شده</small></div></div>
              <div className="phone-row"><span>🌰</span><div><strong>پسته صادراتی</strong><small>کرمان · آماده بارگیری</small></div></div>
              <div className="phone-row"><span>📦</span><div><strong>کارتن میوه</strong><small>تهران · چاپ اختصاصی</small></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">دسته‌بندی‌ها</span>
            <h2>بازارهای پرتقاضا</h2>
          </div>
          <Link href="/products">همه محصولات ←</Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => <Link key={category} href={`/products?category=${encodeURIComponent(category)}`}>{category}</Link>)}
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ویترین فروشندگان</span>
            <h2>محصولات عمده منتخب</h2>
          </div>
          <Link href="/products">مشاهده بیشتر ←</Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="section light-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">سرنخ‌های فروش</span>
              <h2>درخواست‌های خرید جدید</h2>
            </div>
            <Link href="/requests">همه درخواست‌ها ←</Link>
          </div>
          <div className="request-grid">
            {requests.map((request) => <RequestCard key={request.id} request={request} />)}
          </div>
        </div>
      </section>

      <section className="cta container">
        <div>
          <span className="eyebrow">برای تولیدکنندگان و بازرگانان</span>
          <h2>فروش عمده خود را دیجیتال کنید.</h2>
          <p>کاتالوگ بسازید، خریداران واقعی را ببینید و پیشنهاد قیمت ارسال کنید.</p>
        </div>
        <Link href="/dashboard" className="primary-button">شروع رایگان</Link>
      </section>
    </>
  );
}
