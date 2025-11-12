"use client";

import { useState } from "react";
import IncomeTab from "@/components/pages/thu-nhap-chi-tieu/IncomeTab";
import ExpenseTab from "@/components/pages/thu-nhap-chi-tieu/ExpenseTab";

export default function ThuNhapChiTieuPage() {
  // Component name matches route: /dashboard/thu-nhap-chi-tieu
  const [activeTab, setActiveTab] = useState<"income" | "expense">("income");

  return (
    <div className="flex flex-col gap-5">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("income")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "income"
              ? "text-blue-500 border-b-2 border-blue-500"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Thu nhập
        </button>
        <button
          onClick={() => setActiveTab("expense")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "expense"
              ? "text-blue-500 border-b-2 border-blue-500"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Chi tiêu
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "income" ? <IncomeTab /> : <ExpenseTab />}
    </div>
  );
}
