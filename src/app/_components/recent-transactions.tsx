import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { TransactionIcon } from "@/src/app/_components/transaction-icon";
import Link from "next/link";
import { AddTransactionButton } from "./add-transaction-button";

const recentTransactions = [
    {
        id: "1",
        name: "Salário",
        type: "DEPOSIT",
        category: "SALARY",
        amount: 5000,
        date: new Date("2026-03-05"),
    },
    {
        id: "2",
        name: "Supermercado",
        type: "EXPENSE",
        category: "FOOD",
        amount: 450.9,
        date: new Date("2026-03-10"),
    },
    {
        id: "3",
        name: "Tesouro Direto",
        type: "INVESTMENT",
        category: "OTHER",
        amount: 300,
        date: new Date("2026-03-12"),
    },
] as const;

export const RecentTransactions = () => {
    return (
        <div>
            <div className="flex justify-between items-center mb-5">
                <p className="text-xl font-bold text-white">Transações recentes</p>
                <AddTransactionButton />
            </div>

            <div className="bg-[#161b26] rounded-3xl border border-[#1d293d] overflow-hidden">
                {recentTransactions.map((transaction) => (
                    <div
                        key={transaction.id}
                        className="p-5 flex gap-4 text-white border-b last:border-none border-[#1d293d] hover:bg-slate-800/50 transition-colors"
                    >
                        <TransactionIcon type={transaction.type} />

                        <div className="flex-1">
                            <p>{transaction.name}</p>
                            <p className="text-sm text-muted-foreground">
                                {dayjs(transaction.date).format("DD [de] MMMM")}{" "}
                                • {transaction.category}
                            </p>
                        </div>

                        <span
                            className={
                                transaction.type === "EXPENSE"
                                    ? "text-rose-500"
                                    : "text-emerald-500"
                            }
                        >
                            {transaction.type === "EXPENSE" ? "-" : "+"}
                            {Number(transaction.amount).toLocaleString(
                                "pt-BR",
                                {
                                    style: "currency",
                                    currency: "BRL",
                                }
                            )}
                        </span>
                    </div>
                ))}
                <div className="p-4 bg-slate-800/20 text-center">
                    <Link
                        className="text-[#9333EA] text-sm hover:underline hover:text-[#9f6af9]"
                        href="/transactions"
                    >
                        Ver todo o histórico
                    </Link>
                </div>
            </div>
        </div>
    );
};
