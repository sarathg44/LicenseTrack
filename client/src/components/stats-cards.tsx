import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, AlertTriangle, DollarSign, XCircle } from "lucide-react";
import { formatCurrency } from "@/lib/currency-utils";

interface StatsData {
  totalLicenses: number;
  expiringSoon: number;
  expired: number;
  monthlyCost: number;
}

export function StatsCards() {
  const { data: stats, isLoading } = useQuery<StatsData>({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading || !stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-12 bg-slate-200 rounded mb-4"></div>
              <div className="h-8 bg-slate-200 rounded mb-2"></div>
              <div className="h-4 bg-slate-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Total Licenses",
      value: stats.totalLicenses,
      icon: Shield,
      color: "blue",
      change: "+2 from last month",
      changeType: "positive" as const,
    },
    {
      title: "Expiring Soon",
      value: stats.expiringSoon,
      icon: AlertTriangle,
      color: "amber",
      change: "Within 90 days",
      changeType: "neutral" as const,
    },
    {
      title: "Monthly Cost",
      value: formatCurrency(stats.monthlyCost, "AED"),
      icon: DollarSign,
      color: "green",
      change: "+15% from last month",
      changeType: "negative" as const,
    },
    {
      title: "Expired",
      value: stats.expired,
      icon: XCircle,
      color: "red",
      change: "Action needed",
      changeType: "negative" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <Card key={index} className="border border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">{card.title}</p>
                <p className={`text-3xl font-bold mt-2 ${
                  card.color === 'amber' ? 'text-amber-600' :
                  card.color === 'red' ? 'text-red-600' :
                  'text-slate-900'
                }`}>
                  {card.value}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                card.color === 'blue' ? 'bg-blue-100' :
                card.color === 'amber' ? 'bg-amber-100' :
                card.color === 'green' ? 'bg-green-100' :
                'bg-red-100'
              }`}>
                <card.icon className={`h-6 w-6 ${
                  card.color === 'blue' ? 'text-blue-600' :
                  card.color === 'amber' ? 'text-amber-600' :
                  card.color === 'green' ? 'text-green-600' :
                  'text-red-600'
                }`} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className={`font-medium ${
                card.changeType === 'positive' ? 'text-green-600' :
                card.changeType === 'negative' ? 'text-red-600' :
                'text-amber-600'
              }`}>
                {card.changeType === 'positive' ? '+' : ''}
                {card.change.split(' ')[0]}
              </span>
              <span className="text-slate-600 ml-1">
                {card.change.split(' ').slice(1).join(' ')}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
