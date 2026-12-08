export interface MonthlySale {
  month: string;
  sales: number;
  orders: number;
  profit: number;
}

export type SalesYear = "2022" | "2023" | "2024";
export type ChartType = "bar" | "line" | "pie";

export interface SalesResponse {
  year: SalesYear;
  data: MonthlySale[];
  totalSales: number;
  totalOrders: number;
  totalProfit: number;
}
