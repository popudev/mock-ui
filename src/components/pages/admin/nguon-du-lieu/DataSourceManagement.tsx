"use client";

import { useState } from "react";
import {
  Building2,
  Wallet,
  TrendingUp,
  CreditCard,
  Coins,
  FileText,
  Globe,
  Zap,
  Power,
  PowerOff,
  Settings,
  Users,
} from "lucide-react";

interface DataSource {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  enabled: boolean;
  userCount: number;
}

const dataSources: DataSource[] = [
  {
    id: "bank-api",
    name: "Ngân hàng",
    description: "Kết nối với API ngân hàng để đồng bộ tài khoản và giao dịch",
    icon: Building2,
    category: "Tài chính",
    enabled: true,
    userCount: 245,
  },
  {
    id: "e-wallet",
    name: "Ví điện tử",
    description: "Kết nối với ví điện tử như Momo, ZaloPay, VNPay",
    icon: Wallet,
    category: "Thanh toán",
    enabled: true,
    userCount: 189,
  },
  {
    id: "stock-exchange",
    name: "Sàn giao dịch chứng khoán",
    description: "Kết nối với sàn chứng khoán để theo dõi danh mục đầu tư",
    icon: TrendingUp,
    category: "Đầu tư",
    enabled: true,
    userCount: 156,
  },
  {
    id: "credit-card",
    name: "Thẻ tín dụng",
    description: "Kết nối với ngân hàng phát hành thẻ để theo dõi chi tiêu",
    icon: CreditCard,
    category: "Tài chính",
    enabled: true,
    userCount: 312,
  },
  {
    id: "crypto-wallet",
    name: "Ví tiền điện tử",
    description: "Kết nối với ví crypto hoặc sàn giao dịch tiền điện tử",
    icon: Coins,
    category: "Đầu tư",
    enabled: true,
    userCount: 98,
  },
  {
    id: "accounting-software",
    name: "Phần mềm kế toán",
    description: "Kết nối với phần mềm kế toán như MISA, Fast, Bravo",
    icon: FileText,
    category: "Kế toán",
    enabled: true,
    userCount: 67,
  },
  {
    id: "open-banking",
    name: "Open Banking API",
    description: "Kết nối với các dịch vụ Open Banking để truy cập dữ liệu tài chính",
    icon: Globe,
    category: "Tài chính",
    enabled: false,
    userCount: 0,
  },
  {
    id: "custom-api",
    name: "API tùy chỉnh",
    description: "Kết nối với API tùy chỉnh của bạn",
    icon: Zap,
    category: "Khác",
    enabled: false,
    userCount: 0,
  },
];

export default function DataSourceManagement() {
  const [sources, setSources] = useState<DataSource[]>(dataSources);

  const toggleSource = (id: string) => {
    setSources((prev) =>
      prev.map((source) => (source.id === id ? { ...source, enabled: !source.enabled } : source))
    );
    // TODO: Update backend
    console.log("Toggling source:", id);
  };

  // Nhóm theo category
  const groupedSources = sources.reduce((acc, source) => {
    if (!acc[source.category]) {
      acc[source.category] = [];
    }
    acc[source.category].push(source);
    return acc;
  }, {} as Record<string, DataSource[]>);

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Quản lý nguồn dữ liệu</h2>
          <p className="text-xs text-slate-400 mt-0.5">Bật/tắt các nguồn dữ liệu cho người dùng</p>
        </div>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {Object.entries(groupedSources).map(([category, categorySources]) => (
          <div key={category} className="space-y-2">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider px-2">{category}</div>
            {categorySources.map((source) => {
              const Icon = source.icon;
              return (
                <div
                  key={source.id}
                  className="border border-gray-100 rounded-lg p-4 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm font-medium text-slate-900">{source.name}</h3>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Users className="w-3.5 h-3.5" />
                            {source.userCount} người dùng
                          </div>
                          <button
                            onClick={() => toggleSource(source.id)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                              source.enabled
                                ? "bg-green-50 text-green-600 hover:bg-green-100"
                                : "bg-gray-100 text-slate-600 hover:bg-gray-200"
                            }`}
                          >
                            {source.enabled ? (
                              <>
                                <Power className="w-3.5 h-3.5" />
                                Đang bật
                              </>
                            ) : (
                              <>
                                <PowerOff className="w-3.5 h-3.5" />
                                Đã tắt
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{source.description}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button className="px-2 py-1 text-xs font-medium text-slate-600 hover:bg-gray-100 rounded transition-colors flex items-center gap-1">
                          <Settings className="w-3 h-3" />
                          Cấu hình
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
