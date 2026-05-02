import type {
  Filters,
  Summary,
  TransactionDto,
  TransactionType,
} from "./types";

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  }).format(value);

export function calculateSummary(transactions: TransactionDto[]): Summary {
  return transactions.reduce(
    (summary, item) => {
      if (item.type === "income") {
        summary.totalIncome += item.amount;
      } else {
        summary.totalExpenses += item.amount;
      }

      summary.net = summary.totalIncome - summary.totalExpenses;
      return summary;
    },
    { totalIncome: 0, totalExpenses: 0, net: 0 }
  );
}

export function filterTransactions(
  transactions: TransactionDto[],
  filters: Filters
) {
  return transactions.filter((item) => {
    const matchType = filters.type === "all" || item.type === filters.type;
    const matchDate = matchesDateFilter(item.date, filters);

    return matchType && matchDate;
  });
}

export function getSaveButtonLabel({
  editingId,
  isSaving,
}: {
  editingId: string | null;
  isSaving: boolean;
}) {
  if (isSaving) return "جاري الحفظ...";
  return editingId ? "حفظ التعديل" : "إضافة العملية";
}

export function getTransactionTypeLabel(type: TransactionType) {
  return type === "income" ? "مدخلات" : "مصروفات";
}

function matchesDateFilter(date: string, filters: Filters) {
  if (filters.date === "today") return isToday(date);
  if (filters.date === "week") return isThisWeek(date);
  if (filters.date === "month") return isThisMonth(date);

  if (filters.date === "custom") {
    return (
      (!filters.from || date >= filters.from) &&
      (!filters.to || date <= filters.to)
    );
  }

  return true;
}

function isToday(date: string) {
  const today = new Date();
  const item = new Date(date);

  return today.toDateString() === item.toDateString();
}

function isThisWeek(date: string) {
  const today = new Date();
  const item = new Date(date);

  const firstDay = new Date(today);
  firstDay.setDate(today.getDate() - today.getDay());
  firstDay.setHours(0, 0, 0, 0);

  const lastDay = new Date(firstDay);
  lastDay.setDate(firstDay.getDate() + 6);
  lastDay.setHours(23, 59, 59, 999);

  return item >= firstDay && item <= lastDay;
}

function isThisMonth(date: string) {
  const today = new Date();
  const item = new Date(date);

  return (
    today.getMonth() === item.getMonth() &&
    today.getFullYear() === item.getFullYear()
  );
}
