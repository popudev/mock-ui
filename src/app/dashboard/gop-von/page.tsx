import EquityOverview from "@/components/pages/gop-von/EquityOverview";
import EquityList from "@/components/pages/gop-von/EquityList";
import EquityPerformance from "@/components/pages/gop-von/EquityPerformance";
import EquityDistribution from "@/components/pages/gop-von/EquityDistribution";

export default function GopVonPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan góp vốn */}
      <EquityOverview />

      {/* Main grid: Danh sách và Hiệu suất */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-5">
        <EquityList />
        <EquityPerformance />
      </div>

      {/* Phân bổ cổ phần */}
      <EquityDistribution />
    </div>
  );
}
