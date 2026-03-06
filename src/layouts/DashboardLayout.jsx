import { useTheme } from "../context/ThemeContext";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function DashboardLayout({ children }) {
  
  const { logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  // Temporary mock data (later from backend)
  const { user } = useAuth();
  const role = user?.role || "BANK";
  const [organization, setOrganization] = useState("Global Bank Ltd");

  const orgOptions = [
    "Global Bank Ltd",
    "Trade Corp Pvt Ltd",
    "Audit & Co"
  ];

  const menuItems = {
    ADMIN: [
      { name: "Dashboard", path: "/dashboard" },
      { name: "Profile", path: "/profile" },
      { name: "Users", path: "#" },
      { name: "Audit Logs", path: "#" }
    ],
    BANK: [
      { name: "Dashboard", path: "/dashboard" },
      { name: "Profile", path: "/profile" },
      { name: "Documents", path: "#" }
    ],
    CORPORATE: [
      { name: "Dashboard", path: "/dashboard" },
      { name: "Profile", path: "/profile" },
      { name: "Transactions", path: "#" }
    ],
    AUDITOR: [
      { name: "Dashboard", path: "/dashboard" },
      { name: "Profile", path: "/profile" },
      { name: "Reports", path: "#" }
    ],
  };

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-900">

      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg p-6 flex flex-col">

        <h2 className="text-xl font-bold text-gray-800 mb-8">
          Trade Explorer
        </h2>

        <nav className="space-y-3 flex-1">
          {menuItems[role].map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="text-sm text-gray-500 mt-6">
          Role: <span className="font-medium text-gray-700">{role}</span>
        </div>

      </div>

      {/* Main Section */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm px-8 py-4 flex justify-between items-center">

          <div>
            <h1 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
              {role} Dashboard
            </h1>
          </div>

          {/* Org Switcher */}
          <div className="flex items-center space-x-4">

            <select
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {orgOptions.map((org) => (
                <option key={org} value={org}>
                  {org}
                </option>
              ))}
            </select>
            
            <button
              onClick={toggleTheme}
              className="px-4 py-2 border rounded-lg dark:border-gray-600"
            >
              {darkMode ? "☀ Light" : "🌙 Dark"}
            </button>
            
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            > 
              Logout
            </button>

          </div>

        </div>

        {/* Page Content */}
        <div className="p-8">
          {children}
        </div>

      </div>

    </div>
  );
}