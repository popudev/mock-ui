import AdminSidebar from "@/components/layouts/AdminSidebar";
import AdminTopbar from "@/components/layouts/AdminTopbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopbar />
        <div className="flex-1 overflow-y-auto p-5 space-y-5" style={{ height: "calc(100vh - 60px)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
