import AssetTypeOverview from "@/components/pages/tai-san-tai-chinh/AssetTypeOverview";
import AssetTypeList from "@/components/pages/tai-san-tai-chinh/AssetTypeList";
import AssetTypePerformance from "@/components/pages/tai-san-tai-chinh/AssetTypePerformance";
import AssetTypeTransactions from "@/components/pages/tai-san-tai-chinh/AssetTypeTransactions";
import AssetTypeAIAnalysis from "@/components/pages/tai-san-tai-chinh/AssetTypeAIAnalysis";
import AssetTypeAIRecommendations from "@/components/pages/tai-san-tai-chinh/AssetTypeAIRecommendations";
import AssetTypeAIRiskAssessment from "@/components/pages/tai-san-tai-chinh/AssetTypeAIRiskAssessment";
import AssetTypeAIGrowthPrediction from "@/components/pages/tai-san-tai-chinh/AssetTypeAIGrowthPrediction";

export default async function AssetTypeDetailPage({
  params,
}: {
  params: Promise<{ "loai-tai-san": string }> | { "loai-tai-san": string };
}) {
  // Xử lý cả Promise và object thường
  const resolvedParams = params instanceof Promise ? await params : params;
  const assetType = resolvedParams["loai-tai-san"] || "";

  // Đảm bảo assetType có giá trị
  if (!assetType) {
    return <div>Không tìm thấy loại tài sản</div>;
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Tổng quan loại tài sản */}
      <AssetTypeOverview assetType={assetType} />

      {/* Main grid: Danh sách và Hiệu suất */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-5">
        <AssetTypeList assetType={assetType} />
        <AssetTypePerformance assetType={assetType} />
      </div>

      {/* Giao dịch */}
      <div className="grid grid-cols-1 gap-5">
        <AssetTypeTransactions assetType={assetType} />
      </div>

      {/* AI Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <AssetTypeAIAnalysis assetType={assetType} />
        <AssetTypeAIRiskAssessment assetType={assetType} />
      </div>

      {/* AI Recommendations and Growth Prediction */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5">
        <AssetTypeAIRecommendations assetType={assetType} />
        <AssetTypeAIGrowthPrediction assetType={assetType} />
      </div>
    </div>
  );
}
