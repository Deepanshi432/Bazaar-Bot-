import { salesData, recentSales } from "@/lib/mock-data";
import StatsCard from "@/components/dashboard/stats-card";
import SalesChart from "@/components/dashboard/sales-chart";
import RecentSales from "@/components/dashboard/recent-sales";
import { DollarSign, ShoppingBag, Users, Activity } from "lucide-react";

export default function DashboardPage() {
  const totalSales = salesData.reduce((acc, item) => acc + item.sales, 0);
  const totalOrders = recentSales.length + 150; // mock more orders
  const avgSale = totalSales / totalOrders;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={`$${(totalSales / 1000).toFixed(1)}k`}
          icon={DollarSign}
          change="+20.1% from last month"
        />
        <StatsCard
          title="Total Orders"
          value={`+${totalOrders}`}
          icon={ShoppingBag}
          change="+180.1% from last month"
        />
        <StatsCard
          title="Average Sale"
          value={`$${avgSale.toFixed(2)}`}
          icon={Users}
          change="+19% from last month"
        />
        <StatsCard
          title="Conversion Rate"
          value="5.4%"
          icon={Activity}
          change="+1.4% from last month"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="col-span-1 lg:col-span-3">
          <SalesChart data={salesData} />
        </div>
        <div className="col-span-1 lg:col-span-2">
          <RecentSales sales={recentSales} />
        </div>
      </div>
    </div>
  );
}
