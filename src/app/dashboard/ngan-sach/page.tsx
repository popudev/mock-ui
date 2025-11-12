import BudgetOverview from "@/components/pages/ngan-sach/BudgetOverview";
import BudgetCategoryList from "@/components/pages/ngan-sach/BudgetCategoryList";
import BudgetProgressChart from "@/components/pages/ngan-sach/BudgetProgressChart";
import BudgetComparison from "@/components/pages/ngan-sach/BudgetComparison";
import AIAnalysis from "@/components/pages/ngan-sach/AIAnalysis";
import AIRecommendations from "@/components/pages/ngan-sach/AIRecommendations";
import AIRiskAssessment from "@/components/pages/ngan-sach/AIRiskAssessment";
import AIGrowthPrediction from "@/components/pages/ngan-sach/AIGrowthPrediction";

export default function NganSachPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan ngân sách */}
      <BudgetOverview />

      {/* Main grid: Biểu đồ và danh sách */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5">
        <BudgetProgressChart />
        <BudgetCategoryList />
      </div>

      {/* So sánh ngân sách */}
      <BudgetComparison />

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
