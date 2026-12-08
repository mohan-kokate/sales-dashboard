import { Button } from "@/components/atoms/Button";
import { SalesYear } from "@/types/sales";

const YEARS: SalesYear[] = ["2022", "2023", "2024"];

export function YearSelector({
  selectedYear,
  onSelect,
}: {
  selectedYear: SalesYear;
  onSelect: (year: SalesYear) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {YEARS.map((year) => (
        <Button
          key={year}
          active={selectedYear === year}
          onClick={() => onSelect(year)}
        >
          {year}
        </Button>
      ))}
    </div>
  );
}
