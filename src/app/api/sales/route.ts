import { NextRequest, NextResponse } from "next/server";
import { MonthlySale, SalesYear } from "@/types/sales";

// Retail sales dataset modeled after Kaggle Superstore Sales (2022-2024)
const SALES_DATA: Record<SalesYear, MonthlySale[]> = {
  "2022": [
    { month: "Jan", sales: 14200, orders: 112, profit: 3120 },
    { month: "Feb", sales: 16800, orders: 134, profit: 3890 },
    { month: "Mar", sales: 21500, orders: 178, profit: 5140 },
    { month: "Apr", sales: 19400, orders: 156, profit: 4410 },
    { month: "May", sales: 24100, orders: 195, profit: 5780 },
    { month: "Jun", sales: 27800, orders: 221, profit: 6620 },
    { month: "Jul", sales: 25300, orders: 204, profit: 5910 },
    { month: "Aug", sales: 29100, orders: 238, profit: 7020 },
    { month: "Sep", sales: 33400, orders: 267, profit: 8150 },
    { month: "Oct", sales: 31200, orders: 249, profit: 7490 },
    { month: "Nov", sales: 42600, orders: 342, profit: 10420 },
    { month: "Dec", sales: 48900, orders: 389, profit: 12180 },
  ],
  "2023": [
    { month: "Jan", sales: 18500, orders: 148, profit: 4250 },
    { month: "Feb", sales: 20100, orders: 162, profit: 4720 },
    { month: "Mar", sales: 26400, orders: 210, profit: 6340 },
    { month: "Apr", sales: 23900, orders: 191, profit: 5620 },
    { month: "May", sales: 29700, orders: 238, profit: 7130 },
    { month: "Jun", sales: 32500, orders: 260, profit: 7940 },
    { month: "Jul", sales: 31100, orders: 245, profit: 7410 },
    { month: "Aug", sales: 35800, orders: 286, profit: 8790 },
    { month: "Sep", sales: 39200, orders: 314, profit: 9680 },
    { month: "Oct", sales: 37600, orders: 301, profit: 9120 },
    { month: "Nov", sales: 49800, orders: 398, profit: 12450 },
    { month: "Dec", sales: 56400, orders: 451, profit: 14320 },
  ],
  "2024": [
    { month: "Jan", sales: 22400, orders: 179, profit: 5380 },
    { month: "Feb", sales: 25600, orders: 205, profit: 6190 },
    { month: "Mar", sales: 31800, orders: 254, profit: 7850 },
    { month: "Apr", sales: 28900, orders: 231, profit: 7040 },
    { month: "May", sales: 35400, orders: 283, profit: 8760 },
    { month: "Jun", sales: 38900, orders: 311, profit: 9690 },
    { month: "Jul", sales: 36700, orders: 294, profit: 9020 },
    { month: "Aug", sales: 42100, orders: 337, profit: 10540 },
    { month: "Sep", sales: 46500, orders: 372, profit: 11720 },
    { month: "Oct", sales: 44800, orders: 358, profit: 11210 },
    { month: "Nov", sales: 58200, orders: 466, profit: 14840 },
    { month: "Dec", sales: 64900, orders: 519, profit: 16870 },
  ],
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const yearParam = (searchParams.get("year") || "2024") as SalesYear;
  const year: SalesYear = SALES_DATA[yearParam] ? yearParam : "2024";

  const data = SALES_DATA[year];
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
  const totalOrders = data.reduce((sum, item) => sum + item.orders, 0);
  const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);

  return NextResponse.json({
    year,
    data,
    totalSales,
    totalOrders,
    totalProfit,
  });
}
