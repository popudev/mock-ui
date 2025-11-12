import DebtOverview from "@/components/pages/cong-no/DebtOverview";
import DebtPayableList from "@/components/pages/cong-no/DebtPayableList";
import DebtReceivableList from "@/components/pages/cong-no/DebtReceivableList";
import DebtTimeline from "@/components/pages/cong-no/DebtTimeline";
import DebtAnalysis from "@/components/pages/cong-no/DebtAnalysis";
import AIAnalysis from "@/components/pages/cong-no/AIAnalysis";
import AIRecommendations from "@/components/pages/cong-no/AIRecommendations";
import AIRiskAssessment from "@/components/pages/cong-no/AIRiskAssessment";
import AIGrowthPrediction from "@/components/pages/cong-no/AIGrowthPrediction";

export default function CongNoPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan công nợ */}
      <DebtOverview />

      {/* Main grid: Nợ phải trả và Nợ phải thu */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DebtPayableList />
        <DebtReceivableList />
      </div>

      {/* Bottom grid: Lịch trả nợ và Phân tích */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5">
        <DebtTimeline />
        <DebtAnalysis />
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
