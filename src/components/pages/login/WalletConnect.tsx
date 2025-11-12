"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Wallet, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function WalletConnect() {
  const router = useRouter();
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Mock: Giả lập kết nối ví blockchain
      // Trong thực tế, đây sẽ là logic kết nối với MetaMask, WalletConnect, etc.
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock: Lấy địa chỉ ví (trong thực tế sẽ lấy từ wallet provider)
      const mockWalletAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";

      // Lưu địa chỉ ví vào sessionStorage/localStorage
      if (typeof window !== "undefined") {
        sessionStorage.setItem("walletAddress", mockWalletAddress);
      }

      // Chuyển đến trang eKYC
      router.push("/ekyc");
    } catch (err) {
      setError("Không thể kết nối ví. Vui lòng thử lại.");
      setIsConnecting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center">
            <Wallet className="w-10 h-10 text-blue-500" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Kết nối ví blockchain</h2>
          <p className="text-sm text-slate-600">
            Kết nối ví của bạn để đăng nhập vào hệ thống. Sau đó bạn sẽ cần hoàn tất xác thực eKYC.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Connect Button */}
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {isConnecting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Đang kết nối...</span>
            </>
          ) : (
            <>
              <Wallet className="w-5 h-5" />
              <span>Kết nối ví</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Info */}
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700">
              <p className="font-medium mb-1">Bảo mật và quyền riêng tư</p>
              <p className="text-slate-600">
                Chúng tôi chỉ yêu cầu quyền đọc địa chỉ ví của bạn. Bạn hoàn toàn kiểm soát ví và tài sản của
                mình.
              </p>
            </div>
          </div>
        </div>

        {/* Supported Wallets */}
        <div className="pt-4 border-t border-gray-100">
          <p className="text-xs text-slate-500 text-center mb-3">Hỗ trợ các ví phổ biến:</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <span className="text-xs px-3 py-1.5 bg-gray-100 rounded-full text-slate-600">MetaMask</span>
            <span className="text-xs px-3 py-1.5 bg-gray-100 rounded-full text-slate-600">WalletConnect</span>
            <span className="text-xs px-3 py-1.5 bg-gray-100 rounded-full text-slate-600">
              Coinbase Wallet
            </span>
            <span className="text-xs px-3 py-1.5 bg-gray-100 rounded-full text-slate-600">Trust Wallet</span>
          </div>
        </div>
      </div>
    </div>
  );
}
