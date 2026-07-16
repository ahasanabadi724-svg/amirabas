import { getProducts, getRequests } from '../../lib/api';

export default async function DashboardPage() {
  const [products, requests] = await Promise.all([getProducts(), getRequests()]);

  return (
    <section className="dashboard-shell page-top">
      <aside className="dashboard-sidebar">
        <strong>پنل بازارهاب</strong>
        <a className="active">داشبورد</a>
        <a>کاتالوگ من</a>
        <a>سرنخ‌های خرید</a>
        <a>پیام‌ها</a>
        <a>تنظیمات شرکت</a>
      </aside>
      <div className="dashboard-main">
        <div className="page-title">
          <span className="eyebrow">فروشنده</span>
          <h1>داشبورد مدیریت فروش</h1>
          <p>نمایی از عملکرد کاتالوگ، درخواست‌های جدید و وضعیت احراز هویت.</p>
        </div>
        <div className="dashboard-stats">
          <div><span>بازدید کاتالوگ</span><strong>۱٬۲۸۰</strong><small>+۱۸٪ نسبت به هفته قبل</small></div>
          <div><span>درخواست قیمت</span><strong>{requests.length * 7}</strong><small>۱۲ مورد جدید</small></div>
          <div><span>محصول فعال</span><strong>{products.length}</strong><small>۲ محصول نیازمند بروزرسانی</small></div>
        </div>
        <div className="dashboard-grid">
          <section className="panel-card">
            <h2>سرنخ‌های پیشنهادی امروز</h2>
            {requests.map((request) => (
              <div className="lead-row" key={request.id}>
                <div><strong>{request.title}</strong><span>{request.city} · {request.quantity}</span></div>
                <button className="outline-button">پیشنهاد قیمت</button>
              </div>
            ))}
          </section>
          <section className="panel-card">
            <h2>چک‌لیست اعتماد</h2>
            <ul className="check-list">
              <li>✓ تکمیل اطلاعات شرکت</li>
              <li>✓ بارگذاری مجوز فعالیت</li>
              <li>○ افزودن ۳ تصویر محصول</li>
              <li>○ فعال‌سازی پاسخگویی سریع</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
