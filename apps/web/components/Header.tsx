import Link from 'next/link';

const navItems = [
  { href: '/products', label: 'محصولات' },
  { href: '/requests', label: 'درخواست‌های خرید' },
  { href: '/dashboard', label: 'پنل فروشنده' }
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="بازارهاب">
          <span className="brand-mark">ب</span>
          <span>بازارهاب</span>
        </Link>
        <nav className="nav-links" aria-label="ناوبری اصلی">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="ghost-button" href="/requests">
            ثبت نیاز خرید
          </Link>
          <Link className="primary-button small" href="/dashboard">
            ورود / عضویت
          </Link>
        </div>
      </div>
    </header>
  );
}
