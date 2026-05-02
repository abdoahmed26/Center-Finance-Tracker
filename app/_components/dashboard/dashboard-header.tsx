import { logoutAction } from "@/app/auth-actions";
import { formatCurrency } from "./helpers";

export function DashboardHeader({
  userName,
  transactionCount,
  net,
}: {
  userName: string;
  transactionCount: number;
  net: number;
}) {
  return (
    <header className="overflow-hidden rounded-lg bg-slate-950 text-white shadow-sm">
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm font-medium text-teal-200">أهلا {userName}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Center Finance Tracker
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            متابعة يومية للمدخلات والمصروفات مع فلاتر سريعة وملخص واضح لصافي
            الحركة.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm sm:min-w-72">
          <HeaderMetric label="عدد العمليات" value={String(transactionCount)} />
          <HeaderMetric
            label="الصافي"
            value={formatCurrency(net)}
            valueClassName={net >= 0 ? "text-teal-200" : "text-rose-200"}
          />
        </div>

        <form action={logoutAction} className="lg:col-span-2">
          <button
            type="submit"
            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10"
          >
            تسجيل الخروج
          </button>
        </form>
      </div>
    </header>
  );
}

function HeaderMetric({
  label,
  value,
  valueClassName = "",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/10 p-4">
      <p className="text-slate-300">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${valueClassName}`}>{value}</p>
    </div>
  );
}
