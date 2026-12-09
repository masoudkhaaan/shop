import Link from "next/link";
import { Home, ArrowRight, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 text-white">
      {/* Background */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        {/* 404 */}
        <div className="relative mb-8">
          <h1 className="select-none text-[150px] font-black leading-none tracking-tighter text-transparent bg-linear-to-b from-blue-400 to-indigo-700 bg-clip-text sm:text-[200px]">
            404
          </h1>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <span className="inline-flex items-center rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-1.5 text-sm font-medium text-blue-300">
            صفحه مورد نظر پیدا نشد!
          </span>

          <h2 className="text-2xl font-bold sm:text-3xl">
            اوه! انگار مسیر رو گم کردی
          </h2>

          <p className="mx-auto max-w-md text-sm leading-8 text-slate-400 sm:text-base">
            صفحه‌ای که دنبالش هستی وجود نداره، ممکنه حذف شده باشه یا آدرس اون رو
            اشتباه وارد کرده باشی.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">
            <Home className="h-5 w-5" />
            بازگشت به صفحه اصلی
            <ArrowRight className="h-4 w-4 transition group-hover:-translate-x-1" />
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10">
            <ShoppingBag className="h-5 w-5" />
            مشاهده محصولات
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-white/10 pt-6">
          <p className="text-xs text-slate-500">©2026 تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </main>
  );
}
