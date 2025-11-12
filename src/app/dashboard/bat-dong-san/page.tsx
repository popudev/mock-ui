import RealEstateOverview from "@/components/pages/bat-dong-san/RealEstateOverview";
import RealEstateList from "@/components/pages/bat-dong-san/RealEstateList";
import RealEstateValue from "@/components/pages/bat-dong-san/RealEstateValue";
import RealEstateIncome from "@/components/pages/bat-dong-san/RealEstateIncome";
import AIAnalysis from "@/components/pages/bat-dong-san/AIAnalysis";
import AIRecommendations from "@/components/pages/bat-dong-san/AIRecommendations";
import AIRiskAssessment from "@/components/pages/bat-dong-san/AIRiskAssessment";
import AIGrowthPrediction from "@/components/pages/bat-dong-san/AIGrowthPrediction";

export default function BatDongSanPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan bất động sản */}
      <RealEstateOverview />

      {/* Main grid: Danh sách và Định giá */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-5">
        <RealEstateList />
        <RealEstateValue />
      </div>

      {/* Thu nhập từ bất động sản */}
      <RealEstateIncome />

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
