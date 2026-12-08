export const instant = false;
import { Sidebar } from "./_components/sidebar";
import { Header } from "./_components/header";
import BalanceCard from "./_components/balance-card";
import { FinancialMetricCard } from "./_components/financial-metric-card";
import { ChartCard } from "./_components/chart-card";
import { AiInsights } from "./_components/ai-insights";
import { RecentTransactions } from "./_components/recent-transactions";
import { getDashboard } from "./_data/get-dashboard";
import dayjs from "dayjs";

interface DashboardPageProps {
    searchParams: Promise<{
        month?: string;
    }>;
}

export default async function Home({ searchParams }: DashboardPageProps) {
    const { month } = await searchParams;

    const currentMonth = month ?? dayjs().format("MM");

    const data = await getDashboard(currentMonth);

    return (
        <div className="min-h-screen bg-[#0F111A]">
            <Sidebar />
            <div className="ml-0 flex min-h-screen min-w-0 flex-col md:ml-64">
                <Header userName={data.session.user.name} date={new Date()} />
                <main className="min-w-0 space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
                    <section className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
                        <div className="min-w-0 lg:col-span-2">
                            <BalanceCard
                                balance={data.balance}
                                revenues={data.depositsTotal}
                                expenses={data.expensesTotal}
                            />
                        </div>
                        <FinancialMetricCard
                            difference={data.difference}
                            percentage={data.percentage}
                        />
                    </section>

                    <section className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2 xl:gap-8">
                        <div className="min-w-0">
                            <ChartCard
                                depositsTotal={data.depositsTotal}
                                expensesTotal={data.expensesTotal}
                                investmentsTotal={data.investmentsTotal}
                                balance={data.balance}
                            />
                        </div>

                        <div className="min-w-0">
                            <AiInsights
                                month={currentMonth}
                                year={dayjs().year()}
                                depositsTotal={data.depositsTotal}
                                expensesTotal={data.expensesTotal}
                                investmentsTotal={data.investmentsTotal}
                                balance={data.balance}
                                totalExpensePerCategory={
                                    data.totalExpensePerCategory
                                }
                            />
                        </div>
                    </section>

                    <section>
                        <RecentTransactions />
                    </section>
                </main>
            </div>
        </div>
    );
}
