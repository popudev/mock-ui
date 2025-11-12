"use client";

import { Activity, Server, Database, Zap, Users, TrendingUp } from "lucide-react";

interface Metric {
  label: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const metrics: Metric[] = [
  {
    label: "CPU Usage",
    value: "45%",
    change: "-2%",
    icon: Activity,
    color: "text-blue-500",
  },
  {
    label: "Memory",
    value: "62%",
    change: "+5%",
    icon: Server,
    color: "text-purple-500",
  },
  {
    label: "Database",
    value: "38%",
    change: "-1%",
    icon: Database,
    color: "text-green-500",
  },
  {
    label: "Network",
    value: "1.2 GB/s",
    change: "+0.3",
    icon: Zap,
    color: "text-yellow-500",
  },
  {
    label: "Active Users",
    value: "1,245",
    change: "+12",
    icon: Users,
    color: "text-indigo-500",
  },
  {
    label: "Requests/min",
    value: "2,456",
    change: "+234",
    icon: TrendingUp,
    color: "text-red-500",
  },
];

export default function SystemMetrics() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col gap-2 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">{metric.label}</div>
              <Icon className={`w-4 h-4 ${metric.color}`} />
            </div>
            <div className="text-xl font-semibold">{metric.value}</div>
            <div className="text-[11px] text-slate-400">{metric.change}</div>
          </div>
        );
      })}
    </div>
  );
}
