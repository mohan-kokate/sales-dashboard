"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Card } from "@/components/atoms/Card";
import { Badge } from "@/components/atoms/Badge";
import { YearSelector } from "@/components/molecules/YearSelector";
import { ChartTypeSelector } from "@/components/molecules/ChartTypeSelector";
import { ThresholdFilter } from "@/components/molecules/ThresholdFilter";
import { StatCard } from "@/components/molecules/StatCard";
import { ChartType, MonthlySale, SalesResponse, SalesYear } from "@/types/sales";

const PIE_COLORS = [
  "#2563eb",
  "#3b82f6",
  "#60a5fa",
  "#0ea5e9",
  "#06b6d4",
  "#14b8a6",
  "#10b981",
  "#22c55e",
  "#84cc16",
  "#eab308",
  "#f97316",
  "#ef4444",
];

export function SalesChartWidget() {
  const [year, setYear] = useState<SalesYear>("2024");
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number>(0);
  const [data, setData] = useState<MonthlySale[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function fetchSales() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/sales?year=${year}`);
        if (!res.ok) throw new Error("Failed to load sales data");
        const json: SalesResponse = await res.json();
        if (active) {
          setData(json.data);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    fetchSales();
    return () => {
      active = false;
    };
  }, [year]);

  const filteredData = data.filter((item) => item.sales >= threshold);
  const filteredTotalSales = filteredData.reduce((sum, item) => sum + item.sales, 0);
  const filteredTotalOrders = filteredData.reduce((sum, item) => sum + item.orders, 0);
  const filteredTotalProfit = filteredData.reduce((sum, item) => sum + item.profit, 0);

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Select Year
          </p>
          <YearSelector selectedYear={year} onSelect={setYear} />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Chart Type
          </p>
          <ChartTypeSelector chartType={chartType} onSelect={setChartType} />
        </div>

        <ThresholdFilter threshold={threshold} onChange={setThreshold} />
      </Card>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Filtered Sales"
          value={`$${filteredTotalSales.toLocaleString()}`}
          highlight
        />
        <StatCard
          label="Total Profit"
          value={`$${filteredTotalProfit.toLocaleString()}`}
        />
        <StatCard
          label="Total Orders"
          value={filteredTotalOrders.toLocaleString()}
        />
        <StatCard
          label="Months Matching Filter"
          value={`${filteredData.length} / ${data.length}`}
        />
      </div>

      {/* Main Chart Container */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <h2 className="text-lg font-semibold text-slate-800">
            {year} Monthly Sales Overview
          </h2>
          <div className="flex items-center gap-2">
            <Badge>API: /api/sales?year={year}</Badge>
            {threshold > 0 && (
              <Badge>Threshold: ≥ ${threshold.toLocaleString()}</Badge>
            )}
          </div>
        </div>

        {loading ? (
          <div className="h-96 flex items-center justify-center text-slate-500">
            Loading {year} sales data...
          </div>
        ) : error ? (
          <div className="h-96 flex items-center justify-center text-red-600">
            {error}
          </div>
        ) : filteredData.length === 0 ? (
          <div className="h-96 flex items-center justify-center text-slate-500">
            No months match the threshold of ${threshold.toLocaleString()}.
          </div>
        ) : (
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === "bar" ? (
                <BarChart data={filteredData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    formatter={(value) => [
                      `$${Number(value).toLocaleString()}`,
                      "Amount",
                    ]}
                  />
                  <Legend />
                  <Bar
                    dataKey="sales"
                    name="Sales ($)"
                    fill="#2563eb"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="profit"
                    name="Profit ($)"
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              ) : chartType === "line" ? (
                <LineChart data={filteredData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    formatter={(value) => [
                      `$${Number(value).toLocaleString()}`,
                      "Amount",
                    ]}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    name="Sales ($)"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    name="Profit ($)"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              ) : (
                <PieChart>
                  <Pie
                    data={filteredData}
                    dataKey="sales"
                    nameKey="month"
                    cx="50%"
                    cy="50%"
                    outerRadius={130}
                    label={({ name, percent }) =>
                      `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
                    }
                  >
                    {filteredData.map((entry, idx) => (
                      <Cell
                        key={entry.month}
                        fill={PIE_COLORS[idx % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [
                      `$${Number(value).toLocaleString()}`,
                      "Sales",
                    ]}
                  />
                  <Legend />
                </PieChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </Card>
    </div>
  );
}
