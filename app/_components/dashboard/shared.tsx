import type { ReactNode } from "react";
import { labelClass } from "./constants";
import { getTransactionTypeLabel } from "./helpers";
import type { TransactionDto, TransactionType } from "./types";

export function FormField({
  children,
  htmlFor,
  label,
}: {
  children: ReactNode;
  htmlFor: string;
  label: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function TypeBadge({ type }: { type: TransactionType }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
        type === "income"
          ? "bg-teal-100 text-teal-700"
          : "bg-rose-100 text-rose-700"
      }`}
    >
      {getTransactionTypeLabel(type)}
    </span>
  );
}

export function ActionButtons({
  item,
  onDelete,
  onEdit,
}: {
  item: TransactionDto;
  onDelete: (id: string) => void;
  onEdit: (item: TransactionDto) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:inline-grid">
      <button
        type="button"
        onClick={() => onEdit(item)}
        className="rounded-lg bg-amber-100 px-3 py-2 text-sm font-bold text-amber-700 transition hover:bg-amber-200"
      >
        تعديل
      </button>
      <button
        type="button"
        onClick={() => onDelete(item.id)}
        className="rounded-lg bg-rose-100 px-3 py-2 text-sm font-bold text-rose-700 transition hover:bg-rose-200"
      >
        حذف
      </button>
    </div>
  );
}
