import SystemMetrics from "@/components/pages/admin/giam-sat/SystemMetrics";
import ActivityLog from "@/components/pages/admin/giam-sat/ActivityLog";
import PerformanceChart from "@/components/pages/admin/giam-sat/PerformanceChart";

export default function GiamSatPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* System Metrics */}
      <SystemMetrics />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <PerformanceChart />
        <ActivityLog />
      </div>
    </div>
  );
}
