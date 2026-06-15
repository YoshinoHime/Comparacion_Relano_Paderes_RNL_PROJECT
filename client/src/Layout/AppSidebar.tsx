import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";

const sidebarItems = [
  { path: "/dashboard", text: "Dashboard", icon: "☕" },
  { path: "/positions", text: "Positions", icon: "📋" },
  { path: "/positions/trash", text: "Trash", icon: "🗑️" },
  { path: "/users", text: "Users", icon: "👥" },
  { path: "/profile", text: "Profile", icon: "👤" },
];

const AppSidebar = () => {
  const { isOpen, toggleSidebar } = useSidebar();
  const location = useLocation();

  return (
    <>
      {!isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 sm:hidden"
          onClick={toggleSidebar}
        />
      )}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform ${
          isOpen ? "-translate-x-full" : "translate-x-0"
        } bg-coffee-dark sm:translate-x-0`}
        aria-label="Sidebar"
      >
        <div className="h-full px-3 pb-4 overflow-y-auto">
          <div className="px-3 py-4 mb-2 border-b border-coffee-latte/30">
            <p className="text-coffee-cream text-xs uppercase tracking-wider font-semibold">
              Cornelia Cafe
            </p>
            <p className="text-white text-sm font-medium">Position Management</p>
          </div>
          <ul className="space-y-1 font-medium">
            {sidebarItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center p-2.5 rounded-lg transition-colors ${
                      isActive
                        ? "bg-coffee-primary text-white"
                        : "text-coffee-cream hover:bg-coffee-primary/60 hover:text-white"
                    }`}
                  >
                    <span className="mr-3 text-lg">{item.icon}</span>
                    <span>{item.text}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default AppSidebar;
