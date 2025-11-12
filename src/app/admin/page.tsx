import AdminStatsGrid from "@/components/pages/admin/AdminStatsGrid";
import PendingApprovals from "@/components/pages/admin/PendingApprovals";
import RecentUsers from "@/components/pages/admin/RecentUsers";
import SystemHealth from "@/components/pages/admin/SystemHealth";

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Stats Cards */}
      <AdminStatsGrid />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5">
        <PendingApprovals />
        <SystemHealth />
      </div>

      {/* Recent Users */}
      <RecentUsers />
    </div>
  );
}
