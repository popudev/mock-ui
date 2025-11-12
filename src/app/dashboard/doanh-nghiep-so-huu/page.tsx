import BusinessOverview from "@/components/pages/doanh-nghiep-so-huu/BusinessOverview";
import BusinessList from "@/components/pages/doanh-nghiep-so-huu/BusinessList";
import BusinessPerformance from "@/components/pages/doanh-nghiep-so-huu/BusinessPerformance";
import BusinessFinancials from "@/components/pages/doanh-nghiep-so-huu/BusinessFinancials";
import AIAnalysis from "@/components/pages/doanh-nghiep-so-huu/AIAnalysis";
import AIRecommendations from "@/components/pages/doanh-nghiep-so-huu/AIRecommendations";
import AIRiskAssessment from "@/components/pages/doanh-nghiep-so-huu/AIRiskAssessment";
import AIGrowthPrediction from "@/components/pages/doanh-nghiep-so-huu/AIGrowthPrediction";

export default function DoanhNghiepSoHuuPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan doanh nghiệp */}
      <BusinessOverview />

      {/* Main grid: Danh sách và Hiệu suất */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-5">
        <BusinessList />
        <BusinessPerformance />
      </div>

      {/* Tài chính doanh nghiệp */}
      <BusinessFinancials />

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
