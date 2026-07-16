export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong className="footer-logo">بازارهاب</strong>
          <p>یک نمونه پلتفرم B2B برای اتصال خریداران عمده، تولیدکنندگان و صادرکنندگان.</p>
        </div>
        <div>
          <h3>خدمات</h3>
          <a href="/products">جستجوی تأمین‌کننده</a>
          <a href="/requests">اعلام درخواست خرید</a>
          <a href="/dashboard">مدیریت فروش</a>
        </div>
        <div>
          <h3>اعتماد</h3>
          <a href="#">احراز هویت فروشندگان</a>
          <a href="#">راهنمای معامله امن</a>
          <a href="#">پشتیبانی تجاری</a>
        </div>
      </div>
    </footer>
  );
}
