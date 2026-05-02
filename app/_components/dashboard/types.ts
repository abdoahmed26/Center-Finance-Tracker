import type {
  TransactionDto,
  TransactionInput,
} from "@/app/transaction-actions";

export type { TransactionDto, TransactionInput };

export type TransactionType = TransactionDto["type"];
export type FilterType = "all" | TransactionType;
export type DateFilter = "all" | "today" | "week" | "month" | "custom";

export type Filters = {
  type: FilterType;
  date: DateFilter;
  from: string;
  to: string;
};

export type Summary = {
  totalIncome: number;
  totalExpenses: number;
  net: number;
};

export type UpdateForm = <K extends keyof TransactionInput>(
  key: K,
  value: TransactionInput[K]
) => void;

export type UpdateFilter = <K extends keyof Filters>(
  key: K,
  value: Filters[K]
) => void;
