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
  Plus,
  ChevronRight,
} from "lucide-react";
import DataSourceConfig from "./DataSourceConfig";

interface DataSource {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  fields: {
    name: string;
    label: string;
    type: string;
    required: boolean;
    placeholder?: string;
  }[];
}

const availableDataSources: DataSource[] = [
  {
    id: "bank-api",
    name: "Ngân hàng",
    description: "Kết nối với API ngân hàng để đồng bộ tài khoản và giao dịch",
    icon: Building2,
    category: "Tài chính",
    fields: [
      {
        name: "bankName",
        label: "Tên ngân hàng",
        type: "text",
        required: true,
        placeholder: "VD: Vietcombank",
      },
      { name: "apiKey", label: "API Key", type: "password", required: true },
      { name: "apiSecret", label: "API Secret", type: "password", required: true },
      {
        name: "endpoint",
        label: "Endpoint URL",
        type: "url",
        required: false,
        placeholder: "https://api.bank.com",
      },
    ],
  },
  {
    id: "e-wallet",
    name: "Ví điện tử",
    description: "Kết nối với ví điện tử như Momo, ZaloPay, VNPay",
    icon: Wallet,
    category: "Thanh toán",
    fields: [
      { name: "walletType", label: "Loại ví", type: "select", required: true, placeholder: "Chọn loại ví" },
      { name: "phoneNumber", label: "Số điện thoại", type: "tel", required: true },
      { name: "apiKey", label: "API Key", type: "password", required: true },
      { name: "merchantId", label: "Merchant ID", type: "text", required: false },
    ],
  },
  {
    id: "stock-exchange",
    name: "Sàn giao dịch chứng khoán",
    description: "Kết nối với sàn chứng khoán để theo dõi danh mục đầu tư",
    icon: TrendingUp,
    category: "Đầu tư",
    fields: [
      { name: "exchangeName", label: "Tên sàn", type: "text", required: true, placeholder: "VD: HOSE, HNX" },
      { name: "accountNumber", label: "Số tài khoản", type: "text", required: true },
      { name: "username", label: "Tên đăng nhập", type: "text", required: true },
      { name: "password", label: "Mật khẩu", type: "password", required: true },
      { name: "apiKey", label: "API Key", type: "password", required: false },
    ],
  },
  {
    id: "credit-card",
    name: "Thẻ tín dụng",
    description: "Kết nối với ngân hàng phát hành thẻ để theo dõi chi tiêu",
    icon: CreditCard,
    category: "Tài chính",
    fields: [
      {
        name: "cardNumber",
        label: "Số thẻ",
        type: "text",
        required: true,
        placeholder: "**** **** **** ****",
      },
      { name: "bankName", label: "Ngân hàng phát hành", type: "text", required: true },
      { name: "apiKey", label: "API Key", type: "password", required: true },
    ],
  },
  {
    id: "crypto-wallet",
    name: "Ví tiền điện tử",
    description: "Kết nối với ví crypto hoặc sàn giao dịch tiền điện tử",
    icon: Coins,
    category: "Đầu tư",
    fields: [
      { name: "walletAddress", label: "Địa chỉ ví", type: "text", required: true, placeholder: "0x..." },
      {
        name: "network",
        label: "Mạng lưới",
        type: "select",
        required: true,
        placeholder: "Ethereum, BSC, ...",
      },
      { name: "apiKey", label: "API Key (nếu có)", type: "password", required: false },
    ],
  },
  {
    id: "accounting-software",
    name: "Phần mềm kế toán",
    description: "Kết nối với phần mềm kế toán như MISA, Fast, Bravo",
    icon: FileText,
    category: "Kế toán",
    fields: [
      { name: "softwareName", label: "Tên phần mềm", type: "text", required: true },
      { name: "companyCode", label: "Mã công ty", type: "text", required: true },
      { name: "username", label: "Tên đăng nhập", type: "text", required: true },
      { name: "password", label: "Mật khẩu", type: "password", required: true },
      { name: "apiEndpoint", label: "API Endpoint", type: "url", required: false },
    ],
  },
  {
    id: "open-banking",
    name: "Open Banking API",
    description: "Kết nối với các dịch vụ Open Banking để truy cập dữ liệu tài chính",
    icon: Globe,
    category: "Tài chính",
    fields: [
      {
        name: "providerName",
        label: "Nhà cung cấp",
        type: "text",
        required: true,
        placeholder: "VD: Plaid, Yodlee",
      },
      { name: "clientId", label: "Client ID", type: "text", required: true },
      { name: "clientSecret", label: "Client Secret", type: "password", required: true },
      {
        name: "environment",
        label: "Môi trường",
        type: "select",
        required: true,
        placeholder: "Sandbox, Production",
      },
    ],
  },
  {
    id: "custom-api",
    name: "API tùy chỉnh",
    description: "Kết nối với API tùy chỉnh của bạn",
    icon: Zap,
    category: "Khác",
    fields: [
      { name: "apiName", label: "Tên API", type: "text", required: true },
      { name: "baseUrl", label: "Base URL", type: "url", required: true },
      { name: "apiKey", label: "API Key", type: "password", required: true },
      {
        name: "authType",
        label: "Loại xác thực",
        type: "select",
        required: true,
        placeholder: "Bearer, Basic, OAuth",
      },
    ],
  },
];

export default function DataSourceList() {
  const [selectedSource, setSelectedSource] = useState<DataSource | null>(null);
  const [showConfig, setShowConfig] = useState(false);

  const handleConnect = (source: DataSource) => {
    setSelectedSource(source);
    setShowConfig(true);
  };

  const handleCloseConfig = () => {
    setShowConfig(false);
    setSelectedSource(null);
  };

  const handleSaveConfig = (data: Record<string, string>) => {
    // TODO: Lưu cấu hình vào backend
    console.log("Saving config for:", selectedSource?.name, data);
    handleCloseConfig();
  };

  // Nhóm theo category
  const groupedSources = availableDataSources.reduce((acc, source) => {
    if (!acc[source.category]) {
      acc[source.category] = [];
    }
    acc[source.category].push(source);
    return acc;
  }, {} as Record<string, DataSource[]>);

  return (
    <>
      <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col h-full">
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Nguồn dữ liệu có sẵn</h2>
            <p className="text-xs text-slate-400 mt-0.5">Chọn nguồn dữ liệu để kết nối</p>
          </div>
        </div>

        <div className="space-y-4 flex-1 overflow-y-auto min-h-0">
          {Object.entries(groupedSources).map(([category, sources]) => (
            <div key={category} className="space-y-2">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider px-2">
                {category}
              </div>
              {sources.map((source) => {
                const Icon = source.icon;
                return (
                  <div
                    key={source.id}
                    className="border border-gray-100 rounded-lg p-3 hover:border-blue-200 hover:bg-blue-50/30 transition-colors cursor-pointer group"
                    onClick={() => handleConnect(source)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                        <Icon className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-medium text-slate-900">{source.name}</h3>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors shrink-0" />
                        </div>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{source.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {showConfig && selectedSource && (
        <DataSourceConfig source={selectedSource} onClose={handleCloseConfig} onSave={handleSaveConfig} />
      )}
    </>
  );
}
