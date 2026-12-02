import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "رزرو نوبت | کلینیک نمونه",
    template: "%s | رزرو نوبت",
  },
  description: "به‌سادگی و به‌صورت آنلاین نوبت رزرو کنید.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 focus:z-50 focus:rounded-md focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
        >
          رفتن به محتوای اصلی
        </a>
        <header className="border-b border-gray-200 bg-white">
          <nav
            aria-label="ناوبری اصلی"
            className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4"
          >
            <Link href="/" className="text-lg font-bold text-brand-700">
              کلینیک نمونه
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link
                href="/"
                className="text-gray-700 hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                خانه
              </Link>
              <Link
                href="/book"
                className="text-gray-700 hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                رزرو نوبت
              </Link>
            </div>
          </nav>
        </header>
        <main id="main" className="mx-auto max-w-3xl px-4 py-10">
          {children}
        </main>
        <footer className="mx-auto max-w-3xl px-4 py-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} کلینیک نمونه. تمامی حقوق محفوظ است.
        </footer>
      </body>
    </html>
  );
}