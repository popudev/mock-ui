import StatsGrid from "@/components/pages/dashboard/StatsGrid";
import AssetStructure from "@/components/pages/dashboard/AssetStructure";
import InvestmentPerformance from "@/components/pages/dashboard/InvestmentPerformance";
import Recommendations from "@/components/pages/dashboard/Recommendations";
import RiskAssessment from "@/components/pages/dashboard/RiskAssessment";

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
    </>
  );
}
