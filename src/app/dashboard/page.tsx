import { DashboardTemplate } from "@/components/templates/DashboardTemplate";
import { SalesChartWidget } from "@/components/organisms/SalesChartWidget";

export default function DashboardPage() {
  return (
    <DashboardTemplate
      title="Sales Analytics Dashboard"
      subtitle="Interactive 2022–2024 retail sales performance built with Next.js 15, TypeScript, Tailwind CSS, and Atomic Design."
    >
      <SalesChartWidget />
    </DashboardTemplate>
  );
}
