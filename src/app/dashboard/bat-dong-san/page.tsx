import RealEstateOverview from "@/components/pages/bat-dong-san/RealEstateOverview";
import RealEstateList from "@/components/pages/bat-dong-san/RealEstateList";
import RealEstateValue from "@/components/pages/bat-dong-san/RealEstateValue";
import RealEstateIncome from "@/components/pages/bat-dong-san/RealEstateIncome";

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
    </div>
  );
}
