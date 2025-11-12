import FinancialAssetsOverview from "@/components/pages/tai-san-tai-chinh/FinancialAssetsOverview";
import AssetPortfolio from "@/components/pages/tai-san-tai-chinh/AssetPortfolio";
import AssetPerformance from "@/components/pages/tai-san-tai-chinh/AssetPerformance";
import AssetAllocation from "@/components/pages/tai-san-tai-chinh/AssetAllocation";
import AssetTransactions from "@/components/pages/tai-san-tai-chinh/AssetTransactions";

export default function TaiSanTaiChinhPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan tài sản tài chính */}
      <FinancialAssetsOverview />

      {/* Main grid: Danh mục và Hiệu suất */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-5">
        <AssetPortfolio />
        <AssetPerformance />
      </div>

      {/* Bottom grid: Phân bổ và Giao dịch */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5">
        <AssetAllocation />
        <AssetTransactions />
      </div>
    </div>
  );
}
