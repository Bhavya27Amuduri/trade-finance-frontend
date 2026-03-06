import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  if (!user) {
    return <p className="text-gray-500">No user data available</p>;
  }

  return (
    <div className="max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold mb-6 dark:text-white">
        User Profile
      </h1>

      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8">

        <div className="space-y-6">

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Email
            </p>
            <p className="text-lg font-medium dark:text-white">
              {user.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Role
            </p>
            <p className="text-lg font-medium dark:text-white">
              {user.role}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Organization
            </p>
            <p className="text-lg font-medium dark:text-white">
              {user.organization}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}