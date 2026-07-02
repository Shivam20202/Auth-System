import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../AuthContext";

function UserDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-5xl mx-auto py-8 px-4">
        {/* Header */}

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold">User Dashboard</h1>

          <p className="text-gray-500 mt-2">Welcome, {user?.name}</p>
        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-5 mb-6">
          <div className="bg-blue-500 text-white rounded-lg shadow p-5 flex justify-between items-center">
            <div>
              <p className="text-sm">My Tasks</p>

              <h2 className="text-4xl font-bold mt-2">5</h2>
            </div>

            <div className="text-4xl">📄</div>
          </div>

          <div className="bg-green-500 text-white rounded-lg shadow p-5 flex justify-between items-center">
            <div>
              <p className="text-sm">Notifications</p>

              <h2 className="text-4xl font-bold mt-2">3</h2>
            </div>

            <div className="text-4xl">🔔</div>
          </div>
        </div>

        {/* Information */}

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-5">Your Information</h2>

          <div className="py-2 border-b border-gray-200 flex items-center">
            <span className="w-20 font-medium text-gray-600">Name</span>
            <span className="text-gray-800">{user?.name}</span>
          </div>

          <div className="py-2 border-b border-gray-200 flex items-center">
            <span className="w-20 font-medium text-gray-600">Email</span>
            <span className="text-gray-800">{user?.email}</span>
          </div>

          <div className="py-2 flex items-center">
            <span className="w-20 font-medium text-gray-600">Role</span>

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              {user?.role}
            </span>
          </div>
        </div>

        {/* Alert */}

        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <p className="text-yellow-700">
            User Access Level: You have basic access to view your profile and
            tasks.
          </p>
        </div>

        {/* Buttons */}

        <div className="flex gap-4 mt-6">
          {/* Manager and Admin can open manager dashboard */}

          {(user?.role === "Manager" || user?.role === "Admin") && (
            <Link
              to="/manager"
              className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded"
            >
              Go to Manager Dashboard
            </Link>
          )}

          {/* Only Admin */}

          {user?.role === "Admin" && (
            <Link
              to="/admin"
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded"
            >
              Go to Admin Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
