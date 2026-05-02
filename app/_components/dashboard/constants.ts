import type { Filters, TransactionInput, TransactionType } from "./types";

export const emptyForm: TransactionInput = {
  type: "income",
  name: "",
  amount: "",
  date: "",
  note: "",
};

export const emptyFilters: Filters = {
  type: "all",
  date: "all",
  from: "",
  to: "",
};

export const transactionTypes: TransactionType[] = ["income", "expense"];

export const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10";

export const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";
