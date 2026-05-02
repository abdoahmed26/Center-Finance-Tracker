"use client";

import { useMemo, useState } from "react";
import {
  createTransaction,
  deleteTransaction,
  updateTransaction,
} from "@/app/transaction-actions";
import { emptyFilters, emptyForm } from "./constants";
import { DashboardHeader } from "./dashboard-header";
import { FiltersPanel } from "./filters-panel";
import { calculateSummary, filterTransactions } from "./helpers";
import { SummaryCards } from "./summary-cards";
import { TransactionFormPanel } from "./transaction-form-panel";
import { TransactionsPanel } from "./transactions-panel";
import type {
  Filters,
  TransactionDto,
  TransactionInput,
} from "./types";

type DashboardClientProps = {
  initialTransactions: TransactionDto[];
  userName: string;
};

export default function DashboardClient({
  initialTransactions,
  userName,
}: DashboardClientProps) {
  const [transactions, setTransactions] =
    useState<TransactionDto[]>(initialTransactions);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState<TransactionInput>(emptyForm);
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  const filteredTransactions = useMemo(
    () => filterTransactions(transactions, filters),
    [transactions, filters]
  );

  const summary = useMemo(
    () => calculateSummary(filteredTransactions),
    [filteredTransactions]
  );

  const updateForm = <K extends keyof TransactionInput>(
    key: K,
    value: TransactionInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateFilter = <K extends keyof Filters>(
    key: K,
    value: Filters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (item: TransactionDto) => {
    setEditingId(item.id);
    setForm({
      type: item.type,
      name: item.name,
      amount: String(item.amount),
      date: item.date,
      note: item.note || "",
    });
  };

  const saveTransaction = async () => {
    if (!form.name || !form.amount || !form.date) {
      alert("من فضلك املأ الاسم والمبلغ والتاريخ");
      return;
    }

    setIsSaving(true);

    try {
      if (editingId) {
        const updatedTransaction = await updateTransaction(editingId, form);
        setTransactions((prev) =>
          prev.map((item) =>
            item.id === editingId ? updatedTransaction : item
          )
        );
      } else {
        const newTransaction = await createTransaction(form);
        setTransactions((prev) => [newTransaction, ...prev]);
      }

      resetForm();
    } catch {
      alert("حدث خطأ أثناء حفظ العملية");
    } finally {
      setIsSaving(false);
    }
  };

  const removeTransaction = async (id: string) => {
    const confirmDelete = confirm("هل أنت متأكد من حذف العملية؟");
    if (!confirmDelete) return;

    try {
      await deleteTransaction(id);
      setTransactions((prev) => prev.filter((item) => item.id !== id));

      if (editingId === id) {
        resetForm();
      }
    } catch {
      alert("حدث خطأ أثناء حذف العملية");
    }
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#f4f7f6] text-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        <DashboardHeader
          userName={userName}
          transactionCount={filteredTransactions.length}
          net={summary.net}
        />

        <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <TransactionFormPanel
            editingId={editingId}
            form={form}
            isSaving={isSaving}
            onCancel={resetForm}
            onSave={saveTransaction}
            onUpdateForm={updateForm}
          />

          <div className="space-y-6">
            <SummaryCards summary={summary} />
            <FiltersPanel filters={filters} onUpdateFilter={updateFilter} />
            <TransactionsPanel
              transactions={filteredTransactions}
              onDelete={removeTransaction}
              onEdit={startEdit}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
