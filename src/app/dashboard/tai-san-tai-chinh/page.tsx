import FinancialAssetsOverview from "@/components/pages/tai-san-tai-chinh/FinancialAssetsOverview";
import AssetPortfolio from "@/components/pages/tai-san-tai-chinh/AssetPortfolio";
import AssetPerformance from "@/components/pages/tai-san-tai-chinh/AssetPerformance";
import AssetTransactions from "@/components/pages/tai-san-tai-chinh/AssetTransactions";
import FinancialAssetStructure from "@/components/pages/tai-san-tai-chinh/FinancialAssetStructure";
import AIAnalysis from "@/components/pages/tai-san-tai-chinh/AIAnalysis";
import AIRecommendations from "@/components/pages/tai-san-tai-chinh/AIRecommendations";
import AIRiskAssessment from "@/components/pages/tai-san-tai-chinh/AIRiskAssessment";
import AIGrowthPrediction from "@/components/pages/tai-san-tai-chinh/AIGrowthPrediction";

export default function TaiSanTaiChinhPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan tài sản tài chính */}
      <FinancialAssetsOverview />

      {/* Cơ cấu tài sản tài chính */}
      <FinancialAssetStructure />

      {/* Main grid: Danh mục và Hiệu suất */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-5">
        <AssetPortfolio />
        <AssetPerformance />
      </div>

      {/* Bottom grid: Phân bổ và Giao dịch */}
      <div className="grid grid-cols-1 gap-5">
        <AssetTransactions />
      </div>

      {/* AI Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <AIAnalysis />
        <AIRiskAssessment />
      </div>

      {/* AI Recommendations and Growth Prediction */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5">
        <AIRecommendations />
        <AIGrowthPrediction />
      </div>
    </div>
  );
}
