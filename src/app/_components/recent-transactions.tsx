import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { TransactionIcon } from "@/src/app/_components/transaction-icon";
import Link from "next/link";
import { AddTransactionButton } from "./add-transaction-button";
import { getRecentTransactions } from "../_data/get-recent-transaction";

export const RecentTransactions = async () => {
    const RecentTransactions = await getRecentTransactions()

    return (
        <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-lg font-bold text-white sm:text-xl">Transações recentes</p>
                <AddTransactionButton />
            </div>

            <div className="bg-[#161b26] rounded-3xl border border-[#1d293d] overflow-hidden">
                {RecentTransactions.map((transaction) => (
                    <div
                        key={transaction.id}
                        className="flex min-w-0 gap-3 border-b border-[#1d293d] p-4 text-white transition-colors last:border-none hover:bg-slate-800/50 sm:gap-4 sm:p-5"
                    >
                        <TransactionIcon type={transaction.type} />

                        <div className="min-w-0 flex-1">
                            <p className="break-words">{transaction.name}</p>
                            <p className="break-words text-sm text-muted-foreground">
                                {dayjs(transaction.date).format("DD [de] MMMM")}{" "}
                                • {transaction.category}
                            </p>
                        </div>

                        <span
                            className={`max-w-[40%] break-words text-right text-sm sm:text-base ${
                                transaction.type === "EXPENSE"
                                    ? "text-rose-500"
                                    : "text-emerald-500"
                            }`}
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
