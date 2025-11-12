"use client";

import { useState } from "react";
import {
  Building2,
  Wallet,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Clock,
  MoreVertical,
  RefreshCw,
  Trash2,
  Settings,
} from "lucide-react";

interface ConnectedSource {
  id: string;
  name: string;
  type: string;
  icon: React.ComponentType<{ className?: string }>;
  status: "connected" | "syncing" | "error";
  lastSync: string;
  dataCount: number;
}

const connectedSources: ConnectedSource[] = [
  {
    id: "1",
    name: "Vietcombank",
    type: "Ngân hàng",
    icon: Building2,
    status: "connected",
    lastSync: "2 phút trước",
    dataCount: 156,
  },
  {
    id: "2",
    name: "MoMo Wallet",
    type: "Ví điện tử",
    icon: Wallet,
    status: "syncing",
    lastSync: "Đang đồng bộ...",
    dataCount: 89,
  },
  {
    id: "3",
    name: "HOSE Trading",
    type: "Sàn chứng khoán",
    icon: TrendingUp,
    status: "error",
    lastSync: "1 giờ trước",
    dataCount: 234,
  },
];

const statusConfig = {
  connected: {
    icon: CheckCircle2,
    color: "text-green-500",
    bgColor: "bg-green-50",
    label: "Đã kết nối",
  },
  syncing: {
    icon: Clock,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    label: "Đang đồng bộ",
  },
  error: {
    icon: AlertCircle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    label: "Lỗi",
  },
};

export default function ConnectedDataSources() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleSync = (id: string) => {
    // TODO: Trigger sync
    console.log("Syncing source:", id);
  };

  const handleDelete = (id: string) => {
    // TODO: Delete connection
    console.log("Deleting source:", id);
  };

  const handleSettings = (id: string) => {
    // TODO: Open settings
    console.log("Opening settings for:", id);
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Nguồn đã kết nối</h2>
          <p className="text-xs text-slate-400 mt-0.5">{connectedSources.length} nguồn đang hoạt động</p>
        </div>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto min-h-0">
        {connectedSources.map((source) => {
          const Icon = source.icon;
          const status = statusConfig[source.status];
          const StatusIcon = status.icon;

          return (
            <div
              key={source.id}
              className="border border-gray-100 rounded-lg p-3 hover:border-blue-200 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-blue-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-medium text-slate-900">{source.name}</h3>
                      <p className="text-xs text-slate-500">{source.type}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-md ${status.bgColor}`}>
                        <StatusIcon className={`w-3 h-3 ${status.color}`} />
                        <span className={`text-[10px] font-medium ${status.color}`}>{status.label}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="text-xs text-slate-400">
                      Đồng bộ: {source.lastSync} • {source.dataCount} bản ghi
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleSync(source.id)}
                        className="w-7 h-7 rounded-md hover:bg-gray-100 flex items-center justify-center transition-colors"
                        title="Đồng bộ lại"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                      </button>
                      <button
                        onClick={() => handleSettings(source.id)}
                        className="w-7 h-7 rounded-md hover:bg-gray-100 flex items-center justify-center transition-colors"
                        title="Cài đặt"
                      >
                        <Settings className="w-3.5 h-3.5 text-slate-500" />
                      </button>
                      <button
                        onClick={() => handleDelete(source.id)}
                        className="w-7 h-7 rounded-md hover:bg-red-50 flex items-center justify-center transition-colors"
                        title="Xóa kết nối"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {connectedSources.length === 0 && (
          <div className="text-center py-8 text-slate-400">
            <p className="text-sm">Chưa có nguồn dữ liệu nào được kết nối</p>
            <p className="text-xs mt-1">Chọn nguồn từ danh sách bên trái để bắt đầu</p>
          </div>
        )}
      </div>
    </div>
  );
}
