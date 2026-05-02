import { formatCurrency } from "./helpers";
import { ActionButtons, TypeBadge } from "./shared";
import type { TransactionDto } from "./types";

export function TransactionsPanel({
  transactions,
  onDelete,
  onEdit,
}: {
  transactions: TransactionDto[];
  onDelete: (id: string) => void;
  onEdit: (item: TransactionDto) => void;
}) {
  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-4 sm:p-5">
        <h2 className="text-lg font-semibold text-slate-900">العمليات</h2>
        <p className="text-sm text-slate-500">
          {transactions.length
            ? `${transactions.length} عملية ظاهرة`
            : "لا توجد عمليات مطابقة"}
        </p>
      </div>

      <TransactionsTable
        transactions={transactions}
        onDelete={onDelete}
        onEdit={onEdit}
      />
      <TransactionsMobileList
        transactions={transactions}
        onDelete={onDelete}
        onEdit={onEdit}
      />

      {transactions.length === 0 && <EmptyTransactions />}
    </section>
  );
}

function TransactionsTable({
  transactions,
  onDelete,
  onEdit,
}: {
  transactions: TransactionDto[];
  onDelete: (id: string) => void;
  onEdit: (item: TransactionDto) => void;
}) {
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-190 text-right text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
          <tr>
            <th className="px-5 py-3">النوع</th>
            <th className="px-5 py-3">الاسم</th>
            <th className="px-5 py-3">المبلغ</th>
            <th className="px-5 py-3">التاريخ</th>
            <th className="px-5 py-3">ملاحظات</th>
            <th className="px-5 py-3">الإجراءات</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {transactions.map((item) => (
            <tr key={item.id} className="transition hover:bg-slate-50">
              <td className="px-5 py-4">
                <TypeBadge type={item.type} />
              </td>
              <td className="px-5 py-4 font-medium text-slate-900">
                {item.name}
              </td>
              <td className="px-5 py-4 font-semibold text-slate-900">
                {formatCurrency(item.amount)}
              </td>
              <td className="px-5 py-4 text-slate-600">{item.date}</td>
              <td className="max-w-48 truncate px-5 py-4 text-slate-600">
                {item.note || "-"}
              </td>
              <td className="px-5 py-4">
                <ActionButtons
                  item={item}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TransactionsMobileList({
  transactions,
  onDelete,
  onEdit,
}: {
  transactions: TransactionDto[];
  onDelete: (id: string) => void;
  onEdit: (item: TransactionDto) => void;
}) {
  return (
    <div className="divide-y divide-slate-100 md:hidden">
      {transactions.map((item) => (
        <article key={item.id} className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <TypeBadge type={item.type} />
              <h3 className="mt-3 truncate font-semibold text-slate-900">
                {item.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{item.date}</p>
            </div>
            <p className="shrink-0 text-base font-bold text-slate-950">
              {formatCurrency(item.amount)}
            </p>
          </div>

          {item.note && (
            <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-600">
              {item.note}
            </p>
          )}

          <div className="mt-4">
            <ActionButtons item={item} onDelete={onDelete} onEdit={onEdit} />
          </div>
        </article>
      ))}
    </div>
  );
}

function EmptyTransactions() {
  return (
    <div className="px-5 py-14 text-center">
      <p className="text-lg font-semibold text-slate-800">
        لا توجد عمليات لعرضها
      </p>
      <p className="mt-2 text-sm text-slate-500">
        أضف أول عملية أو غيّر الفلاتر الحالية.
      </p>
    </div>
  );
}
