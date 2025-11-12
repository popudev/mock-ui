"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Eye, Clock, Wallet } from "lucide-react";

interface PendingUser {
  id: string;
  walletAddress: string;
  name: string;
  email: string;
  ekycStatus: "pending" | "verified" | "rejected";
  submittedAt: string;
  blockchain: string;
}

const pendingUsers: PendingUser[] = [
  {
    id: "1",
    walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    name: "Nguyễn Văn An",
    email: "nguyenvanan@example.com",
    ekycStatus: "verified",
    submittedAt: "2 giờ trước",
    blockchain: "Ethereum",
  },
  {
    id: "2",
    walletAddress: "0x8ba1f109551bD432803012645Hac136c22C9",
    name: "Trần Thị Bình",
    email: "tranthibinh@example.com",
    ekycStatus: "pending",
    submittedAt: "5 giờ trước",
    blockchain: "BSC",
  },
  {
    id: "3",
    walletAddress: "0x3Cd5A46139d0e4B5e3B5e3B5e3B5e3B5e3B5e3B5",
    name: "Lê Văn Cường",
    email: "levancuong@example.com",
    ekycStatus: "verified",
    submittedAt: "1 ngày trước",
    blockchain: "Polygon",
  },
  {
    id: "4",
    walletAddress: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
    name: "Phạm Thị Dung",
    email: "phamthidung@example.com",
    ekycStatus: "pending",
    submittedAt: "2 ngày trước",
    blockchain: "Ethereum",
  },
];

export default function PendingApprovals() {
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
          <h2 className="text-base font-semibold text-slate-900">Hồ sơ chờ phê duyệt</h2>
          <p className="text-xs text-slate-400 mt-0.5">{pendingUsers.length} hồ sơ đang chờ</p>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        {pendingUsers.map((user) => (
          <div
            key={user.id}
            className="border border-gray-100 rounded-lg p-3 hover:border-blue-200 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5 text-blue-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">{user.name}</h3>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                  {getStatusBadge(user.ekycStatus)}
                </div>

                <div className="flex items-center gap-2 mt-2 mb-2">
                  <span className="text-[10px] text-slate-400 font-mono">{user.walletAddress}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Nộp: {user.submittedAt}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedUser(user.id)}
                      className="px-2 py-1 text-xs font-medium text-slate-600 hover:bg-gray-100 rounded transition-colors flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      Xem
                    </button>
                    {user.ekycStatus === "verified" && (
                      <>
                        <button
                          onClick={() => handleApprove(user.id)}
                          className="px-2 py-1 text-xs font-medium text-white bg-green-500 hover:bg-green-600 rounded transition-colors flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          Phê duyệt
                        </button>
                        <button
                          onClick={() => handleReject(user.id)}
                          className="px-2 py-1 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded transition-colors flex items-center gap-1"
                        >
                          <XCircle className="w-3 h-3" />
                          Từ chối
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
