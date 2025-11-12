"use client";

import { Clock, User, Database, Shield, AlertCircle } from "lucide-react";

interface Activity {
  id: string;
  type: "user" | "system" | "security" | "error";
  message: string;
  time: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const activities: Activity[] = [
  {
    id: "1",
    type: "user",
    message: "Người dùng mới đăng ký: Nguyễn Văn An",
    time: "2 phút trước",
    icon: User,
    color: "text-blue-500",
  },
  {
    id: "2",
    type: "system",
    message: "Đồng bộ dữ liệu từ nguồn Ngân hàng hoàn tất",
    time: "15 phút trước",
    icon: Database,
    color: "text-green-500",
  },
  {
    id: "3",
    type: "security",
    message: "Phê duyệt hồ sơ eKYC: Trần Thị Bình",
    time: "1 giờ trước",
    icon: Shield,
    color: "text-purple-500",
  },
  {
    id: "4",
    type: "error",
    message: "Lỗi kết nối với nguồn dữ liệu Open Banking",
    time: "2 giờ trước",
    icon: AlertCircle,
    color: "text-red-500",
  },
  {
    id: "5",
    type: "user",
    message: "Người dùng kết nối ví blockchain mới",
    time: "3 giờ trước",
    icon: User,
    color: "text-blue-500",
  },
  {
    id: "6",
    type: "system",
    message: "Sao lưu dữ liệu tự động hoàn tất",
    time: "4 giờ trước",
    icon: Database,
    color: "text-green-500",
  },
];

export default function ActivityLog() {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Nhật ký hoạt động</h2>
          <p className="text-xs text-slate-400 mt-0.5">Các sự kiện gần đây</p>
        </div>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className={`w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0`}>
                <Icon className={`w-4 h-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900">{activity.message}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span className="text-xs text-slate-400">{activity.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
