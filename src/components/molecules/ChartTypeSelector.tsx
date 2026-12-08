import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { ChartType } from "@/types/sales";

const TYPES: { label: string; value: ChartType; icon: React.ReactNode }[] = [
  { label: "Bar", value: "bar", icon: <BarChart3 className="w-4 h-4" /> },
  { label: "Line", value: "line", icon: <LineChartIcon className="w-4 h-4" /> },
  { label: "Pie", value: "pie", icon: <PieChartIcon className="w-4 h-4" /> },
];

export function ChartTypeSelector({
  chartType,
  onSelect,
}: {
  chartType: ChartType;
  onSelect: (type: ChartType) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {TYPES.map((t) => (
        <Button
          key={t.value}
          active={chartType === t.value}
          onClick={() => onSelect(t.value)}
        >
          {t.icon}
          {t.label}
        </Button>
      ))}
    </div>
  );
}
