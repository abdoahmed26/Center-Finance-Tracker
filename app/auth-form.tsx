"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthState } from "@/app/auth-actions";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

export default function AuthForm({
  mode,
  action,
}: {
  mode: "login" | "register";
  action: (state: AuthState, formData: FormData) => Promise<AuthState>;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const isLogin = mode === "login";

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#f4f7f6] px-4 py-10 text-slate-950"
    >
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6">
          <p className="text-sm font-bold text-teal-700">Center Finance</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            {isLogin ? "تسجيل الدخول" : "إنشاء حساب"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {isLogin
              ? "ادخل إلى لوحة متابعة الحسابات الخاصة بك."
              : "أنشئ حسابا جديدا لحفظ عمليات المركز في قاعدة البيانات."}
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          {!isLogin && (
            <div>
              <label className={labelClass} htmlFor="name">
                الاسم
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                className={inputClass}
                placeholder="اسم المستخدم"
              />
            </div>
          )}

          <div>
            <label className={labelClass} htmlFor="email">
              البريد الإلكتروني
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className={inputClass}
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="password">
              كلمة المرور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              className={inputClass}
              placeholder="••••••••"
            />
          </div>

          {state.error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-teal-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {pending
              ? "انتظر..."
              : isLogin
              ? "تسجيل الدخول"
              : "إنشاء الحساب"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          {isLogin ? "ليس لديك حساب؟" : "لديك حساب بالفعل؟"}{" "}
          <Link
            href={isLogin ? "/register" : "/login"}
            className="font-bold text-teal-700 hover:text-teal-800"
          >
            {isLogin ? "إنشاء حساب" : "تسجيل الدخول"}
          </Link>
        </p>
      </section>
    </main>
  );
}
