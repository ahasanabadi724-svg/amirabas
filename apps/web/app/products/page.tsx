import { ProductCard } from '../../components/ProductCard';
import { categories } from '../../lib/mock-data';
import { getProducts } from '../../lib/api';

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="section container page-top">
      <div className="page-title">
        <span className="eyebrow">جستجوی تأمین‌کننده</span>
        <h1>محصولات عمده</h1>
        <p>لیست کالاهای عمده با اطلاعات فروشنده، حداقل سفارش و قیمت پایه.</p>
      </div>
      <div className="filters-bar">
        <input placeholder="نام محصول یا شهر را جستجو کنید" aria-label="جستجوی محصولات" />
        <select aria-label="دسته بندی">
          <option>همه دسته‌بندی‌ها</option>
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select>
        <button className="primary-button">اعمال فیلتر</button>
      </div>
      <div className="product-grid wide">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
