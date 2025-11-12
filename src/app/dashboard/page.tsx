import StatsGrid from "@/components/pages/dashboard/StatsGrid";
import AssetStructure from "@/components/pages/dashboard/AssetStructure";
import InvestmentPerformance from "@/components/pages/dashboard/InvestmentPerformance";
import Recommendations from "@/components/pages/dashboard/Recommendations";
import RiskAssessment from "@/components/pages/dashboard/RiskAssessment";
import AIAnalysis from "@/components/pages/dashboard/AIAnalysis";
import AIRecommendations from "@/components/pages/dashboard/AIRecommendations";
import AIRiskAssessment from "@/components/pages/dashboard/AIRiskAssessment";
import AIGrowthPrediction from "@/components/pages/dashboard/AIGrowthPrediction";

export default function DashboardPage() {
  return (
    <>
      {/* Stats Cards */}
      <StatsGrid />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5 min-h-[280px]">
        <AssetStructure />
        <InvestmentPerformance />
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Recommendations />
        <RiskAssessment />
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
    </>
  );
}
