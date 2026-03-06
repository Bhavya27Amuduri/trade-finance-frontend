import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    {
      title: "Documents",
      value: 24,
      color: "bg-blue-500",
    },
    {
      title: "Transactions",
      value: 8,
      color: "bg-green-500",
    },
    {
      title: "Organizations",
      value: 3,
      color: "bg-purple-500",
    },
  ];

  return (
    <DashboardLayout>

      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold dark:text-white">
          Welcome back 👋
        </h1>

        <p className="text-gray-500 dark:text-gray-400">
          Logged in as: {user?.email}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 flex items-center justify-between"
          >
            <div>
              <p className="text-gray-500 dark:text-gray-400">
                {stat.title}
              </p>

              <h2 className="text-2xl font-bold dark:text-white">
                {stat.value}
              </h2>
            </div>

            <div
              className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-white`}
            >
              📊
            </div>

          </div>
        ))}

      </div>

    </DashboardLayout>
  );
}