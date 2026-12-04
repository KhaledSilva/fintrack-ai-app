
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { TRANSACTION_CATEGORY_LABELS } from "../../_constants/transaction";
import type { TransactionCategory } from "@prisma/client";

const MONTH_NAMES: Record<string, string> = {
    "01": "Janeiro",
    "02": "Fevereiro",
    "03": "Março",
    "04": "Abril",
    "05": "Maio",
    "06": "Junho",
    "07": "Julho",
    "08": "Agosto",
    "09": "Setembro",
    "10": "Outubro",
    "11": "Novembro",
    "12": "Dezembro",
};

interface CategorySummary {
    category: TransactionCategory;
    totalAmount: number;
    percentageOfTotal: number;
}

interface Body {
    month: string;
    year: number;
    depositsTotal: number;
    expensesTotal: number;
    investmentsTotal: number;
    balance: number;
    totalExpensePerCategory: CategorySummary[];
}

function formatBRL(value: number) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);
}

export async function POST(req: Request) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        return NextResponse.json(
            { error: "GEMINI_API_KEY não configurada." },
            { status: 500 }
        );
    }

    let body: Body;

    try {
        body = await req.json();
    } catch {
        return NextResponse.json(
            { error: "Corpo da requisição inválido." },
            { status: 400 }
        );
    }

    const {
        month,
        year,
        depositsTotal = 0,
        expensesTotal = 0,
        investmentsTotal = 0,
        balance = 0,
        totalExpensePerCategory = [],
    } = body;

    if (!month || !year) {
        return NextResponse.json(
            { error: "Mês e ano são obrigatórios." },
            { status: 400 }
        );
    }

    try {
        const monthName = MONTH_NAMES[month] ?? month;

        const categoryLabels = totalExpensePerCategory
            .map((item: CategorySummary) => {
                const label =
                    TRANSACTION_CATEGORY_LABELS[item.category] ??
                    item.category;

                return `${label}: ${formatBRL(item.totalAmount)} (${item.percentageOfTotal}% do total de despesas)`;
            })
            .join("\n");

        const ai = new GoogleGenAI({
            apiKey,
        });

        const prompt = `
Você é um consultor financeiro pessoal especializado em educação financeira.

Analise os dados financeiros do mês de ${monthName} de ${year}.

DADOS FINANCEIROS:

- Ganhos (entradas/depósitos): ${formatBRL(depositsTotal)}
- Gastos (despesas): ${formatBRL(expensesTotal)}
- Investimentos: ${formatBRL(investmentsTotal)}
- Saldo do mês: ${formatBRL(balance)}

GASTOS POR CATEGORIA:

${categoryLabels || "Nenhum gasto por categoria registrado."}

INSTRUÇÕES:

Responda em português do Brasil, utilizando um texto direto, amigável e profissional.

Sua resposta deve conter de 2 a 4 parágrafos.

Inclua obrigatoriamente:

1. Uma análise breve do equilíbrio entre ganhos, gastos e investimentos.
2. Identifique a categoria que mais pesa nos gastos e explique como reduzir essas despesas.
3. Apresente duas ou três dicas práticas para economizar no próximo mês.

Utilize exclusivamente os dados financeiros fornecidos.
Não invente valores ou transações.
Se não houver despesas registradas, informe isso claramente.
Não apresente sugestões como garantias de retorno financeiro.
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
        });

        const suggestion =
            response.text?.trim() ||
            "Não foi possível gerar a análise no momento. Tente novamente.";

        const topCategory = totalExpensePerCategory.length
            ? totalExpensePerCategory.reduce((a, b) =>
                  a.totalAmount >= b.totalAmount ? a : b
              )
            : null;

        const topCategoryLabel = topCategory
            ? TRANSACTION_CATEGORY_LABELS[topCategory.category] ??
              topCategory.category
            : null;

        return NextResponse.json({
            suggestion,
            topCategory: topCategoryLabel,
            topCategoryAmount: topCategory
                ? formatBRL(topCategory.totalAmount)
                : null,
        });
    } catch (err) {
        console.error("Gemini API error:", err);

        return NextResponse.json(
            {
                error:
                    err instanceof Error
                        ? err.message
                        : "Erro ao gerar insights com Gemini.",
            },
            { status: 500 }
        );
    }
}
