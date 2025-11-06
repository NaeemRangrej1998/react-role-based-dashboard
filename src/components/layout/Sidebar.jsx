import { NavLink } from "react-router-dom";
import { sidebarItems } from "../../data/sidebarData";
import { useAuth } from "./context/AuthContext";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

const Sidebar = () => {
  const { user } = useAuth();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (label) =>
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));

  const hasAccess = (roles) => !roles || roles.includes(user.role);

  return (
    <aside className="w-64 bg-gray-900 text-gray-200 h-screen p-3 flex flex-col">
      <h1 className="text-xl font-bold mb-6 text-center">MyApp</h1>
      <nav className="flex-1">
        {sidebarItems.map(
          (item) =>
            hasAccess(item.roles) && (
              <div key={item.label}>
                <div
                  className="flex items-center justify-between p-2 hover:bg-gray-700 rounded cursor-pointer"
                  onClick={() => item.children && toggleMenu(item.label)}
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  {item.children &&
                    (openMenus[item.label] ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    ))}
                </div>

                {item.children && openMenus[item.label] && (
                  <div className="ml-6 mt-1">
                    {item.children.map(
                      (child) =>
                        hasAccess(child.roles) && (
                          <NavLink
                            key={child.label}
                            to={child.path}
                            className={({ isActive }) =>
                              clsx(
                                "block py-1.5 px-2 rounded hover:bg-gray-700",
                                isActive && "bg-gray-700"
                              )
                            }
                          >
                            {child.label}
                          </NavLink>
                        )
                    )}
                  </div>
                )}
              </div>
            )
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
