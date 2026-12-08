import { DonutChart } from "./donut-chart";
import { MonthSelect } from "./month-select";

export interface DonutChartProps {
    depositsTotal: number;
    expensesTotal: number;
    investmentsTotal: number;
    balance: number;
}

export const ChartCard = ({
    depositsTotal,
    expensesTotal,
    investmentsTotal,
    balance,
}: DonutChartProps) => {
    return (
        <div className="min-w-0 rounded-3xl bg-[#161B26] px-4 py-6 text-white sm:px-8 sm:py-9">
            <div className="flex items-center justify-between gap-3">
                <h3>Gráficos</h3>
                <MonthSelect />
            </div>

            <div>
                <DonutChart
                    depositsTotal={depositsTotal}
                    expensesTotal={expensesTotal}
                    investmentsTotal={investmentsTotal}
                    balance={balance}
                />
            </div>
        </div>
    );
};
