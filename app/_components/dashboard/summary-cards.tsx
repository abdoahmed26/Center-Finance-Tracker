import { formatCurrency } from "./helpers";
import type { Summary } from "./types";

export function SummaryCards({ summary }: { summary: Summary }) {
  return (
    <section className="grid gap-3 sm:grid-cols-3">
      <SummaryCard
        label="إجمالي المدخلات"
        value={formatCurrency(summary.totalIncome)}
        tone="income"
      />
      <SummaryCard
        label="إجمالي المصروفات"
        value={formatCurrency(summary.totalExpenses)}
        tone="expense"
      />
      <SummaryCard
        label="الصافي"
        value={formatCurrency(summary.net)}
        tone={summary.net >= 0 ? "net" : "expense"}
      />
    </section>
  );
}

function SummaryCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "income" | "expense" | "net";
}) {
  const toneClass = {
    income: "border-teal-200 bg-teal-50 text-teal-700",
    expense: "border-rose-200 bg-rose-50 text-rose-700",
    net: "border-indigo-200 bg-indigo-50 text-indigo-700",
  }[tone];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div
        className={`mb-4 inline-flex rounded-full border px-3 py-1 text-xs font-bold ${toneClass}`}
      >
        {label}
      </div>
      <p className="wrap-break-words text-2xl font-bold text-slate-950">{value}</p>
    </div>
  );
}
