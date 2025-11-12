"use client";

import { Shield, CheckCircle2 } from "lucide-react";

export default function EKYCHeader() {
  return (
    <div className="text-center mb-6">
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
          <Shield className="w-8 h-8 text-blue-500" />
        </div>
      </div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Xác thực eKYC</h1>
      <p className="text-sm text-slate-600 mb-4">
        Vui lòng cung cấp thông tin để hoàn tất quá trình xác thực danh tính
      </p>
      <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
        <CheckCircle2 className="w-4 h-4 text-green-500" />
        <span>Thông tin của bạn được mã hóa và bảo mật</span>
      </div>
    </div>
  );
}
