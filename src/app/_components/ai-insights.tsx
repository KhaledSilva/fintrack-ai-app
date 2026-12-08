"use client";

import Image from "next/image";
import bulbIcon from "@/src/assets/bulb-icon.png";
import insightsIcon from "@/src/assets/insights-icon.png";
import starIcon from "@/src/assets/star-icon.png";
import refreshIcon from "@/src/assets/refresh-icon.png";
import { TransactionCategory } from "@prisma/client";
import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface CategorySummary {
    category: TransactionCategory;
    totalAmount: number;
    percentageOfTotal: number;
}

interface AiInsightsProps {
    month: string;
    year: number;
    depositsTotal: number;
    expensesTotal: number;
    investmentsTotal: number;
    balance: number;
    totalExpensePerCategory: CategorySummary[];
}

interface AiResponse {
    suggestion: string;
    topCategory: string | null;
    topCategoryAmount: string | null;
}

export const AiInsights = ({
    month,
    year,
    balance,
    depositsTotal,
    expensesTotal,
    investmentsTotal,
    totalExpensePerCategory,
}: AiInsightsProps) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [suggestion, setSuggestion] = useState<string | null>(null);
    const [topCategory, setTopCategory] = useState<string | null>(null);
    const [topCategoryAmount, setTopCategoryAmount] = useState<string | null>(
        null
    );

    const fetchInsights = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/ai-insights", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    month,
                    year,
                    depositsTotal,
                    expensesTotal,
                    investmentsTotal,
                    balance,
                    totalExpensePerCategory,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error ?? "Erro ao carregar a análise com IA"
                );
            }

            setSuggestion((data as AiResponse).suggestion ?? null);
            setTopCategory((data as AiResponse).topCategory ?? null);
            setTopCategoryAmount(
                (data as AiResponse).topCategoryAmount ?? null
            );
        } catch (err) {
            console.error("Erro ao buscar insights:", err);

            setError(
                err instanceof Error
                    ? err.message
                    : "Erro ao conectar com a IA."
            );
        } finally {
            setLoading(false);
        }
    }, [
        month,
        year,
        balance,
        depositsTotal,
        expensesTotal,
        investmentsTotal,
        totalExpensePerCategory,
    ]);

    useEffect(() => {
        fetchInsights();
    }, [fetchInsights]);

    return (
        <div className="min-w-0 space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2">
                <Image src={starIcon} alt="Star icon" />
                <h3 className="text-lg font-bold text-white sm:text-xl">
                    Insights com IA
                </h3>
            </div>

            {loading ? (
                <div className="flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-2xl border border-[#1d293d] bg-[#161b26] p-5 sm:p-8">
                    <Loader2
                        className="h-10 w-10 animate-spin text-violet-500"
                        aria-hidden
                    />
                    <p className="text-center text-sm text-slate-400">
                        Analisando seus dados do mês…
                    </p>
                </div>
            ) : error ? (
                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 sm:p-6">
                    <p className="break-words text-sm text-red-400">{error}</p>
                    <button
                        type="button"
                        onClick={fetchInsights}
                        className="mt-3 text-sm font-medium text-violet-400 hover:text-violet-300"
                    >
                        Tentar novamente
                    </button>
                </div>
            ) : (
                <>
                    {topCategory && topCategoryAmount && (
                        <div className="flex min-w-0 gap-3 rounded-2xl border border-[#1d293d] bg-[#161b26] p-4 sm:gap-4 sm:p-6">
                            <div className="bg-purple-100 dark:bg-purple-500/20 text-primary p-3 rounded-xl h-fit">
                                <Image src={insightsIcon} alt="Insights Icon" />
                            </div>

                            <div className="min-w-0">
                                <p className="text-slate-400 text-sm">
                                    Categoria com maior gasto
                                </p>
                                <p className="break-words font-semibold text-white">
                                    {topCategory}: {topCategoryAmount}
                                </p>
                            </div>
                        </div>
                    )}

                    {suggestion && (
                        <div className="flex min-w-0 gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:gap-4 sm:p-6">
                            <div className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl h-fit shrink-0">
                                <Image src={bulbIcon} alt="Bulb Icon" />
                            </div>
                            <div className="min-w-0">
                                <p className="font-medium text-emerald-400 mb-2">
                                    Sugestão de economia
                                </p>
                                <div className="break-words whitespace-pre-line text-sm leading-relaxed text-slate-300">
                                    {suggestion}
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}

            {!suggestion && !topCategory && !loading && !error && (
                <div className="rounded-2xl border border-[#1d293d] bg-[#161b26] p-4 text-center text-sm text-slate-400 sm:p-6">
                    Adicione transações no mês para receber sugestões da IA.
                </div>
            )}

            <button
                type="button"
                disabled={loading}
                className="flex min-h-12 w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#1E293B] px-3 py-3 text-white transition-colors hover:border-[#9333EA] hover:text-[#9333EA] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                onClick={fetchInsights}
            >
                {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                    <Image src={refreshIcon} alt="Refresh icon" />
                )}

                <span>
                    {loading ? "Atualizando análise..." : "Atualizar análise"}
                </span>
            </button>
        </div>
    );
};
