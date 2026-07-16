import { RequestCard } from '../../components/RequestCard';
import { categories } from '../../lib/mock-data';
import { getRequests } from '../../lib/api';

export default async function RequestsPage() {
  const requests = await getRequests();

  return (
    <section className="section container page-top">
      <div className="split-heading">
        <div className="page-title">
          <span className="eyebrow">RFQ</span>
          <h1>درخواست‌های خرید عمده</h1>
          <p>فروشندگان می‌توانند برای هر نیاز خرید، قیمت و شرایط تحویل پیشنهاد دهند.</p>
        </div>
        <form className="lead-form">
          <h2>ثبت نیاز خرید</h2>
          <input placeholder="عنوان نیاز؛ مثل خرید ۵ تن خرما" />
          <select>
            <option>انتخاب دسته‌بندی</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <input placeholder="مقدار مورد نیاز" />
          <button className="primary-button full" type="button">ثبت و دریافت پیشنهاد</button>
        </form>
      </div>
      <div className="request-grid page-grid">
        {requests.map((request) => <RequestCard key={request.id} request={request} />)}
      </div>
    </section>
  );
}
