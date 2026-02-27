import { TrendingUp, DollarSign, BarChart2 } from 'lucide-react';
import { useSummaryStats } from '@/hooks/useQueries';
import { formatCurrency } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export function SummaryDashboard() {
  const { data, isLoading } = useSummaryStats();

  const stats = [
    {
      label: 'Total Pickles Sales',
      value: data?.totalSalesRevenue ?? 0n,
      icon: DollarSign,
      description: 'Revenue from all pickle sales',
      color: 'text-emerald-700',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Total Investment',
      value: data?.totalInvested ?? 0n,
      icon: BarChart2,
      description: 'Total amount invested',
      color: 'text-amber-700',
      bg: 'bg-amber-50',
    },
    {
      label: 'Total Returns / Profit',
      value: data?.totalReturns ?? 0n,
      icon: TrendingUp,
      description: 'Cumulative returns & profit',
      color: 'text-teal-700',
      bg: 'bg-teal-50',
    },
  ];

  return (
    <section className="w-full">
      <div className="mb-5">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">Overview</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Your business at a glance</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-card rounded-lg border border-border shadow-card p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                <span className={`inline-flex items-center justify-center w-8 h-8 rounded-md ${stat.bg} ${stat.color}`}>
                  <Icon size={16} strokeWidth={2} />
                </span>
              </div>
              {isLoading ? (
                <Skeleton className="h-8 w-32" />
              ) : (
                <span className="text-2xl font-semibold tracking-tight text-foreground">
                  {formatCurrency(stat.value)}
                </span>
              )}
              <span className="text-xs text-muted-foreground">{stat.description}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
