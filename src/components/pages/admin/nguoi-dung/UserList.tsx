"use client";

import { useState } from "react";
import { UserCheck, Clock, XCircle, Eye, CheckCircle2, Ban, Wallet, Mail, Calendar } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  walletAddress: string;
  status: "active" | "pending" | "rejected";
  ekycStatus: "verified" | "pending" | "rejected";
  joinedAt: string;
  blockchain: string;
}

const users: User[] = [
  {
    id: "1",
    name: "Nguyễn Văn An",
    email: "nguyenvanan@example.com",
    walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    status: "active",
    ekycStatus: "verified",
    joinedAt: "2024-01-15",
    blockchain: "Ethereum",
  },
  {
    id: "2",
    name: "Trần Thị Bình",
    email: "tranthibinh@example.com",
    walletAddress: "0x8ba1f109551bD432803012645Hac136c22C9",
    status: "pending",
    ekycStatus: "pending",
    joinedAt: "2024-01-16",
    blockchain: "BSC",
  },
  {
    id: "3",
    name: "Lê Văn Cường",
    email: "levancuong@example.com",
    walletAddress: "0x3Cd5A46139d0e4B5e3B5e3B5e3B5e3B5e3B5e3B5",
    status: "active",
    ekycStatus: "verified",
    joinedAt: "2024-01-14",
    blockchain: "Polygon",
  },
  {
    id: "4",
    name: "Phạm Thị Dung",
    email: "phamthidung@example.com",
    walletAddress: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
    status: "pending",
    ekycStatus: "verified",
    joinedAt: "2024-01-17",
    blockchain: "Ethereum",
  },
  {
    id: "5",
    name: "Hoàng Văn Em",
    email: "hoangvanem@example.com",
    walletAddress: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0",
    status: "rejected",
    ekycStatus: "rejected",
    joinedAt: "2024-01-13",
    blockchain: "Ethereum",
  },
];

export default function UserList() {
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const handleApprove = (id: string) => {
    // TODO: Approve user
    console.log("Approving user:", id);
  };

  const handleReject = (id: string) => {
    // TODO: Reject user
    console.log("Rejecting user:", id);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <span className="px-2 py-0.5 rounded-md bg-green-50 text-green-600 text-[10px] font-medium flex items-center gap-1">
            <UserCheck className="w-3 h-3" />
            Đã phê duyệt
          </span>
        );
      case "pending":
        return (
          <span className="px-2 py-0.5 rounded-md bg-yellow-50 text-yellow-600 text-[10px] font-medium flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Chờ phê duyệt
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-600 text-[10px] font-medium flex items-center gap-1">
            <XCircle className="w-3 h-3" />
            Đã từ chối
          </span>
        );
    }
  };

  const getEkycBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <span className="px-2 py-0.5 rounded-md bg-green-50 text-green-600 text-[10px] font-medium">
            Đã xác thực
          </span>
        );
      case "pending":
        return (
          <span className="px-2 py-0.5 rounded-md bg-yellow-50 text-yellow-600 text-[10px] font-medium">
            Chờ xác thực
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-600 text-[10px] font-medium">
            Từ chối
          </span>
        );
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Danh sách người dùng</h2>
          <p className="text-xs text-slate-400 mt-0.5">Tổng cộng {users.length} người dùng</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">Người dùng</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">Ví blockchain</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">eKYC</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">Trạng thái</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">Ngày tham gia</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-slate-500">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="py-4 px-4">
                  <div>
                    <div className="text-sm font-medium text-slate-900">{user.name}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3" />
                      {user.email}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-mono text-slate-600">
                      {user.walletAddress.slice(0, 20)}...
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">{getEkycBadge(user.ekycStatus)}</td>
                <td className="py-4 px-4">{getStatusBadge(user.status)}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar className="w-3 h-3" />
                    {user.joinedAt}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setSelectedUser(user.id)}
                      className="px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      Xem
                    </button>
                    {user.status === "pending" && user.ekycStatus === "verified" && (
                      <>
                        <button
                          onClick={() => handleApprove(user.id)}
                          className="px-2 py-1 text-xs font-medium text-white bg-green-500 hover:bg-green-600 rounded transition-colors flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          Duyệt
                        </button>
                        <button
                          onClick={() => handleReject(user.id)}
                          className="px-2 py-1 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded transition-colors flex items-center gap-1"
                        >
                          <Ban className="w-3 h-3" />
                          Từ chối
                        </button>
                      </>
                    )}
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
