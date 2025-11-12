"use client";

import { UserCheck, Clock, XCircle, Search } from "lucide-react";

interface RecentUser {
  id: string;
  name: string;
  email: string;
  walletAddress: string;
  status: "active" | "pending" | "rejected";
  joinedAt: string;
}

const recentUsers: RecentUser[] = [
  {
    id: "1",
    name: "Nguyễn Văn An",
    email: "nguyenvanan@example.com",
    walletAddress: "0x742d35...5f0bEb",
    status: "active",
    joinedAt: "2 giờ trước",
  },
  {
    id: "2",
    name: "Trần Thị Bình",
    email: "tranthibinh@example.com",
    walletAddress: "0x8ba1f1...ac136c",
    status: "pending",
    joinedAt: "5 giờ trước",
  },
  {
    id: "3",
    name: "Lê Văn Cường",
    email: "levancuong@example.com",
    walletAddress: "0x3Cd5A4...e3B5e3",
    status: "active",
    joinedAt: "1 ngày trước",
  },
  {
    id: "4",
    name: "Phạm Thị Dung",
    email: "phamthidung@example.com",
    walletAddress: "0x9fE467...a6e0",
    status: "pending",
    joinedAt: "2 ngày trước",
  },
  {
    id: "5",
    name: "Hoàng Văn Em",
    email: "hoangvanem@example.com",
    walletAddress: "0x1a2b3c...d4e5f6",
    status: "active",
    joinedAt: "3 ngày trước",
  },
];

export default function RecentUsers() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <UserCheck className="w-4 h-4 text-green-500" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Hoạt động";
      case "pending":
        return "Chờ duyệt";
      case "rejected":
        return "Từ chối";
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Người dùng gần đây</h2>
          <p className="text-xs text-slate-400 mt-0.5">Danh sách người dùng mới đăng ký</p>
        </div>
        <button className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2">
          <Search className="w-3.5 h-3.5" />
          Tìm kiếm
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 px-3 text-xs font-medium text-slate-500">Người dùng</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-slate-500">Ví blockchain</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-slate-500">Trạng thái</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-slate-500">Tham gia</th>
              <th className="text-right py-2 px-3 text-xs font-medium text-slate-500">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {recentUsers.map((user) => (
              <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-3">
                  <div>
                    <div className="text-sm font-medium text-slate-900">{user.name}</div>
                    <div className="text-xs text-slate-500">{user.email}</div>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <span className="text-xs font-mono text-slate-600">{user.walletAddress}</span>
                </td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-1.5">
                    {getStatusIcon(user.status)}
                    <span className="text-xs text-slate-600">{getStatusLabel(user.status)}</span>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <span className="text-xs text-slate-500">{user.joinedAt}</span>
                </td>
                <td className="py-3 px-3">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors">
                      Xem
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
