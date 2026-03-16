import { Bell } from "lucide-react";

export const NotificationDropdown = () => (
  <button className="card flex items-center gap-2 px-4 py-2 text-sm text-zinc-600">
    <Bell className="h-4 w-4" />
    3 updates
  </button>
);
