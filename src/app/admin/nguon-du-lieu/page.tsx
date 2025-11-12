import DataSourceManagement from "@/components/pages/admin/nguon-du-lieu/DataSourceManagement";
import DataSourceStats from "@/components/pages/admin/nguon-du-lieu/DataSourceStats";

export default function AdminNguonDuLieuPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Stats */}
      <DataSourceStats />

      {/* Data Source Management */}
      <DataSourceManagement />
    </div>
  );
}
