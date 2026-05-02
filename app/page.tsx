import { redirect } from "next/navigation";
import DashboardClient from "@/app/_components/dashboard/dashboard-client";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const transactions = await prisma.transaction.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DashboardClient
      userName={user.name}
      initialTransactions={transactions.map((item) => ({
        id: item.id,
        type: item.type === "INCOME" ? "income" : "expense",
        name: item.name,
        amount: Number(item.amount),
        date: item.date.toISOString().slice(0, 10),
        note: item.note || "",
      }))}
    />
  );
}
