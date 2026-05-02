import { inputClass, transactionTypes } from "./constants";
import { getSaveButtonLabel, getTransactionTypeLabel } from "./helpers";
import { FormField } from "./shared";
import type { TransactionInput, TransactionType, UpdateForm } from "./types";

export function TransactionFormPanel({
  editingId,
  form,
  isSaving,
  onCancel,
  onSave,
  onUpdateForm,
}: {
  editingId: string | null;
  form: TransactionInput;
  isSaving: boolean;
  onCancel: () => void;
  onSave: () => void;
  onUpdateForm: UpdateForm;
}) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-6 lg:self-start">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {editingId ? "تعديل العملية" : "إضافة عملية"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            سجل الدخل أو المصروف فور حدوثه.
          </p>
        </div>
        {editingId && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
            تعديل
          </span>
        )}
      </div>

      <div className="space-y-4">
        <TransactionTypeToggle
          value={form.type}
          onChange={(type) => onUpdateForm("type", type)}
        />

        <FormField label="الاسم" htmlFor="transaction-name">
          <input
            id="transaction-name"
            type="text"
            value={form.name}
            onChange={(event) => onUpdateForm("name", event.target.value)}
            placeholder={form.type === "income" ? "اسم الطالب" : "اسم المصروف"}
            className={inputClass}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <FormField label="المبلغ" htmlFor="transaction-amount">
            <input
              id="transaction-amount"
              type="number"
              min="0"
              value={form.amount}
              onChange={(event) => onUpdateForm("amount", event.target.value)}
              placeholder="0"
              className={inputClass}
            />
          </FormField>

          <FormField label="التاريخ" htmlFor="transaction-date">
            <input
              id="transaction-date"
              type="date"
              value={form.date}
              onChange={(event) => onUpdateForm("date", event.target.value)}
              className={inputClass}
            />
          </FormField>
        </div>

        <FormField label="ملاحظات" htmlFor="transaction-note">
          <textarea
            id="transaction-note"
            value={form.note}
            onChange={(event) => onUpdateForm("note", event.target.value)}
            placeholder="تفاصيل إضافية"
            rows={3}
            className={`${inputClass} resize-none`}
          />
        </FormField>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          <button
            type="button"
            onClick={onSave}
            disabled={isSaving}
            className="rounded-lg bg-teal-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {getSaveButtonLabel({ editingId, isSaving })}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              إلغاء التعديل
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

function TransactionTypeToggle({
  value,
  onChange,
}: {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        نوع العملية
      </span>
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
        {transactionTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
              value === type
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            {getTransactionTypeLabel(type)}
          </button>
        ))}
      </div>
    </div>
  );
}
