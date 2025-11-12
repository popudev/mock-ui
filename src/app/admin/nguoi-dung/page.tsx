import UserList from "@/components/pages/admin/nguoi-dung/UserList";
import UserFilters from "@/components/pages/admin/nguoi-dung/UserFilters";
import UserStats from "@/components/pages/admin/nguoi-dung/UserStats";

export default function NguoiDungPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Stats */}
      <UserStats />

      {/* Filters */}
      <UserFilters />

      {/* User List */}
      <UserList />
    </div>
  );
}
