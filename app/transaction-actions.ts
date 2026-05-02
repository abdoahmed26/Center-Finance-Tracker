"use server";

import { refresh } from "next/cache";
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";

type TransactionType = "income" | "expense";

export type TransactionDto = {
  id: string;
  type: TransactionType;
  name: string;
  amount: number;
  date: string;
  note: string;
};

export type TransactionInput = {
  type: TransactionType;
  name: string;
  amount: string;
  date: string;
  note: string;
};

function serializeTransaction(transaction: {
  id: string;
  type: "INCOME" | "EXPENSE";
  name: string;
  amount: { toString(): string };
  date: Date;
  note: string | null;
}): TransactionDto {
  return {
    id: transaction.id,
    type: transaction.type === "INCOME" ? "income" : "expense",
    name: transaction.name,
    amount: Number(transaction.amount),
    date: transaction.date.toISOString().slice(0, 10),
    note: transaction.note || "",
  };
}

function parseTransactionInput(input: TransactionInput) {
  const name = input.name.trim();
  const amount = Number(input.amount);

  if (
    !name ||
    !isValidDateOnly(input.date) ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    throw new Error("Invalid transaction data");
  }

  return {
    type: input.type === "income" ? "INCOME" : "EXPENSE",
    name,
    amount,
    date: dateOnlyToUtcNoon(input.date),
    note: input.note.trim() || null,
  } as const;
}

function isValidDateOnly(date: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date);
}

function dateOnlyToUtcNoon(date: string) {
  const [year, month, day] = date.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
}

export async function createTransaction(input: TransactionInput) {
  const user = await requireUser();
  const data = parseTransactionInput(input);

  const transaction = await prisma.transaction.create({
    data: {
      ...data,
      userId: user.id,
    },
  });

  refresh();

  return serializeTransaction(transaction);
}

export async function updateTransaction(id: string, input: TransactionInput) {
  const user = await requireUser();
  const data = parseTransactionInput(input);

  const transaction = await prisma.transaction.update({
    where: {
      id_userId: {
        id,
        userId: user.id,
      },
    },
    data,
  });

  refresh();

  return serializeTransaction(transaction);
}

export async function deleteTransaction(id: string) {
  const user = await requireUser();

  await prisma.transaction.delete({
    where: {
      id_userId: {
        id,
        userId: user.id,
      },
    },
  });

  refresh();
}
