import { Input } from "@/components/atoms/Input";

export function ThresholdFilter({
  threshold,
  onChange,
}: {
  threshold: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-end gap-2">
      <Input
        type="number"
        min={0}
        step={1000}
        label="Min Sales Threshold ($)"
        placeholder="e.g. 25000"
        value={threshold || ""}
        onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
        className="w-48"
      />
      {threshold > 0 && (
        <button
          onClick={() => onChange(0)}
          className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          Reset
        </button>
      )}
    </div>
  );
}
