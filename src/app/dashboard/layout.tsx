import Sidebar from "@/components/layouts/Sidebar";
import Topbar from "@/components/layouts/Topbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <div className="flex-1 overflow-y-auto p-5 space-y-5" style={{ height: "calc(100vh - 60px)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
