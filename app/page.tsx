import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">
          به کلینیک نمونه خوش آمدید
        </h1>
        <p className="mt-3 text-gray-600">
          به‌سادگی و به‌صورت آنلاین نوبت خود را رزرو کنید. کافی است فرم رزرو را
          تکمیل کنید تا در اسرع وقت با شما تماس بگیریم.
        </p>
        <div className="mt-6">
          <Link
            href="/book"
            className="inline-block rounded-md bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            رزرو نوبت
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { title: "رزرو آنلاین", text: "۲۴ ساعته، بدون تماس تلفنی" },
          { title: "زمان‌بندی منعطف", text: "انتخاب تاریخ و ساعت دلخواه" },
          { title: "پیگیری آسان", text: "اطلاعات نوبت در اختیار شما" },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <h2 className="font-semibold text-gray-900">{item.title}</h2>
            <p className="mt-1 text-sm text-gray-600">{item.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}