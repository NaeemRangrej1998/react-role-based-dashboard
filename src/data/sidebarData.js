import { Home, Users, Settings } from "lucide-react";

export const sidebarItems = [
  {
    label: "Dashboard",
    icon: Home,
    path: "/",
    roles: ["admin", "user"],
  },
  {
    label: "Users",
    icon: Users,
    path: "/users",
    roles: ["admin"],
  },
  {
    label: "Settings",
    icon: Settings,
    roles: ["admin"],
    children: [
      { label: "General", path: "/settings/general", roles: ["admin"] },
      { label: "Profile", path: "/settings/profile", roles: ["admin", "user"] },
    ],
  },
];