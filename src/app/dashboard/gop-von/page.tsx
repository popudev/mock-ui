import EquityOverview from "@/components/pages/gop-von/EquityOverview";
import EquityList from "@/components/pages/gop-von/EquityList";
import EquityPerformance from "@/components/pages/gop-von/EquityPerformance";
import EquityDistribution from "@/components/pages/gop-von/EquityDistribution";
import AIAnalysis from "@/components/pages/gop-von/AIAnalysis";
import AIRecommendations from "@/components/pages/gop-von/AIRecommendations";
import AIRiskAssessment from "@/components/pages/gop-von/AIRiskAssessment";
import AIGrowthPrediction from "@/components/pages/gop-von/AIGrowthPrediction";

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
