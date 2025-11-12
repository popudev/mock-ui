"use client";

import { Activity, Server, Database, Zap, CheckCircle2, AlertCircle } from "lucide-react";

interface HealthMetric {
  label: string;
  value: string;
  status: "healthy" | "warning" | "error";
  icon: React.ComponentType<{ className?: string }>;
}

const metrics: HealthMetric[] = [
  {
    label: "API Server",
    value: "99.9%",
    status: "healthy",
    icon: Server,
  },
  {
    label: "Database",
    value: "99.8%",
    status: "healthy",
    icon: Database,
  },
  {
    label: "Blockchain Sync",
    value: "98.5%",
    status: "warning",
    icon: Zap,
  },
  {
    label: "eKYC Service",
    value: "99.2%",
    status: "healthy",
    icon: Activity,
  },
];

export default function SystemHealth() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "text-green-600";
      case "warning":
        return "text-yellow-600";
      case "error":
        return "text-red-600";
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Tình trạng hệ thống</h2>
          <p className="text-xs text-slate-400 mt-0.5">Giám sát sức khỏe hệ thống</p>
        </div>
      </div>

      <div className="space-y-3">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="flex items-center justify-between p-3 border border-gray-100 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-900">{metric.label}</div>
                  <div className="text-xs text-slate-500">Uptime</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-semibold ${getStatusColor(metric.status)}`}>
                  {metric.value}
                </span>
                {getStatusIcon(metric.status)}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Tổng thể</span>
          <span className="font-semibold text-green-600">99.1%</span>
        </div>
      </div>
    </div>
  );
}
