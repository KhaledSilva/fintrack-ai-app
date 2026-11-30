import {
    TransactionType,
    TransactionCategory,
    TransactionPaymentMethod,
} from "@prisma/client";

import { z } from "zod";

export const createTransactionFormSchema = z.object({
    name: z.string().trim().nonempty("O nome é obrigatório."),
    amount: z.preprocess(
        (value) => value === "" ? undefined : value,
        z.coerce
            .number({ error: "O valor é obrigatório." })
            .positive({ error: "O valor deve ser positivo." })
    ),

    type: z.union([z.enum(TransactionType), z.literal("")]).pipe(
        z.enum(TransactionType, {
            error: "O tipo é obrigatório.",
        })
    ),

    category: z.union([z.enum(TransactionCategory), z.literal("")]).pipe(
        z.enum(TransactionCategory, {
            error: "A categoria é obrigatória.",
        })
    ),

    paymentMethod: z
        .union([z.enum(TransactionPaymentMethod), z.literal("")])
        .pipe(
            z.enum(TransactionPaymentMethod, {
                error: "O método de pagamento é obrigatório.",
            })
        ),

    date: z.coerce.date(),
});

export type CreateTransactionFormInput = z.input<
    typeof createTransactionFormSchema
>;

export type CreateTransactionFormData = z.output<
    typeof createTransactionFormSchema
>;
