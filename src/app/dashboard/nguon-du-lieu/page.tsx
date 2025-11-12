import DataSourceOverview from "@/components/pages/nguon-du-lieu/DataSourceOverview";
import DataSourceList from "@/components/pages/nguon-du-lieu/DataSourceList";
import ConnectedDataSources from "@/components/pages/nguon-du-lieu/ConnectedDataSources";

export default function NguonDuLieuPage() {
  return (
    <div className="flex flex-col gap-5 h-full">
      {/* Tổng quan nguồn dữ liệu */}
      <div className="shrink-0">
        <DataSourceOverview />
      </div>

      {/* Grid: Danh sách nguồn có sẵn và Nguồn đã kết nối */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5 flex-1 min-h-0">
        <DataSourceList />
        <ConnectedDataSources />
      </div>
    </div>
  );
}
