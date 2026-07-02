import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../AuthContext";

function ManagerDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}

        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold">Manager Dashboard</h1>

          <p className="mt-2 text-blue-100">
            Welcome, {user?.name}! Manage your team efficiently.
          </p>
        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-5 mb-6">
          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-blue-500">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Team Members</p>

                <h2 className="text-4xl font-bold mt-2">10</h2>
              </div>

              <span className="text-4xl">👥</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-green-400">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Active Projects</p>

                <h2 className="text-4xl font-bold mt-2">8</h2>
              </div>

              <span className="text-4xl">📊</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-yellow-400">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Pending Approvals</p>

                <h2 className="text-4xl font-bold mt-2">4</h2>
              </div>

              <span className="text-4xl">⏳</span>
            </div>
          </div>
        </div>

        {/* Two Cards */}

        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Activities */}

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">📋 Recent Activities</h2>

            <ul className="space-y-3 text-gray-700">
              <li>• Approved project proposal from Team A</li>

              <li>• Reviewed performance reports</li>

              <li>• Scheduled team meeting for next week</li>

              <li>• Assigned new tasks to team members</li>
            </ul>
          </div>

          {/* Manager Info */}

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">
              👤 Manager Information
            </h2>

            <div className="py-2 border-b border-gray-200 flex items-center">
              <span className="w-20 font-medium">Name</span>
              <span>{user?.name}</span>
            </div>

            <div className="py-2 border-b border-gray-200 flex items-center">
              <span className="w-20 font-medium">Email</span>
              <span>{user?.email}</span>
            </div>

            <div className="py-2 flex items-center">
              <span className="w-20 font-medium">Role</span>

              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Access Alert */}

        <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-700">Manager Access Level</h3>

          <p className="text-blue-600 mt-1">
            You can manage team members, approve requests and monitor projects.
          </p>
        </div>

        {/* Navigation Buttons */}

        <div className="flex flex-wrap gap-4 mt-6">
          <Link
            to="/user"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            View User Dashboard
          </Link>

          {user?.role === "Admin" && (
            <Link
              to="/admin"
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
            >
              Go to Admin Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
