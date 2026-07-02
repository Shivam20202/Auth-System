import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../AuthContext";

function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-5xl mx-auto py-5 px-4">
        {/* Header */}

        <div className="bg-gradient-to-r from-red-600 via-pink-600 to-pink-500 rounded-xl shadow-lg p-6 text-white mb-8">
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>

          <p className="mt-3 text-red-100">
            Welcome, <strong>{user?.name}</strong>! You have full system
            control.
          </p>
        </div>

        {/* Statistics */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-5">
          {/* Users */}

          <div className="bg-white rounded-xl shadow-md border-l-4 border-blue-500 p-4 hover:shadow-lg transition">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total Users</p>

                <h2 className="text-3xl font-bold mt-2">100</h2>
              </div>

              <span className="text-5xl text-purple-700">♟</span>
            </div>
          </div>

          {/* Managers */}

          <div className="bg-white rounded-xl shadow-md border-l-4 border-purple-500 p-5 hover:shadow-lg transition">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total Managers</p>

                <h2 className="text-3xl font-bold mt-2">15</h2>
              </div>

              <span className="text-5xl text-purple-700">👥</span>
            </div>
          </div>

          {/* Admin */}

          <div className="bg-white rounded-xl shadow-md border-l-4 border-red-500 p-5 hover:shadow-lg transition">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total Admins</p>

                <h2 className="text-3xl font-bold mt-2">3</h2>
              </div>

              <span className="text-5xl text-orange-500">⚡</span>
            </div>
          </div>

          {/* Health */}

          <div className="bg-white rounded-xl shadow-md border-l-4 border-green-500 p-5 hover:shadow-lg transition">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">System Health</p>

                <h2 className="text-2xl font-bold text-green-600 mt-2">Good</h2>
              </div>

              <span className="text-5xl text-green-500">☑</span>
            </div>
          </div>
        </div>

        {/* Admin Sections */}

        <div className="grid md:grid-cols-2 gap-6">
          {/* Admin Actions */}

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
              🔧 Admin Actions
            </h2>

            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 hover:bg-blue-100 transition cursor-pointer">
                <h3 className="font-semibold text-blue-700">Manage Users</h3>

                <p className="text-gray-500 text-sm mt-1">
                  Add, edit or remove users
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-100 rounded-lg p-3 hover:bg-purple-100 transition cursor-pointer">
                <h3 className="font-semibold text-purple-700">
                  System Settings
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Configure system preferences
                </p>
              </div>

              <div className="bg-green-50 border border-green-100 rounded-lg p-3 hover:bg-green-100 transition cursor-pointer">
                <h3 className="font-semibold text-green-700">View Logs</h3>

                <p className="text-gray-500 text-sm mt-1">
                  Access system audit logs
                </p>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-lg p-3 hover:bg-red-100 transition cursor-pointer">
                <h3 className="font-semibold text-red-700">
                  Security Settings
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Manage security configurations
                </p>
              </div>
            </div>
          </div>

          {/* Recent Admin Activities */}

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
              📊 Recent Admin Activities
            </h2>

            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 mt-2"></span>

                  <div>
                    <p className="font-medium">User account created</p>

                    <span className="text-xs text-gray-400">2 hours ago</span>
                  </div>
                </div>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <div className="flex gap-3">
                  <span className="w-2 h-2 rounded-full bg-blue-500 mt-2"></span>

                  <div>
                    <p className="font-medium">System backup completed</p>

                    <span className="text-xs text-gray-400">5 hours ago</span>
                  </div>
                </div>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <div className="flex gap-3">
                  <span className="w-2 h-2 rounded-full bg-yellow-500 mt-2"></span>

                  <div>
                    <p className="font-medium">Security patch applied</p>

                    <span className="text-xs text-gray-400">1 day ago</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-purple-500 mt-2"></span>

                <div>
                  <p className="font-medium">Database optimized</p>

                  <span className="text-xs text-gray-400">2 days ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Information */}

        <div className="bg-white rounded-lg shadow-md mt-5 p-5">
          <h2 className="text-lg font-bold mb-5">Admin Information</h2>

          <div className="grid grid-cols-4 gap-5 text-sm">
            <div>
              <p className="text-gray-500 mb-2">Name</p>

              <p className="font-medium">{user?.name}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-2">Email</p>

              <p className="font-medium break-all">{user?.email}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-2">Role</p>

              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
                {user?.role}
              </span>
            </div>
          </div>
        </div>
        {/* Access Alert */}

        <div className="mt-5 bg-red-50 border-l-4 border-red-500 rounded-lg p-3">
          <div className="flex items-start gap-3">
            <span className="text-red-600 text-2xl">⚠️</span>

            <div>
              <h3 className="font-bold text-red-700">Admin Access Level</h3>

              <p className="text-red-600 mt-1">
                You have complete access to all system features, user
                management, reports and system configurations. Use this power
                responsibly.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}

        <div className="flex gap-4 mt-6">
          <Link
            to="/user"
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2 rounded-lg shadow"
          >
            View User Dashboard
          </Link>

          <Link
            to="/manager"
            className="bg-purple-600 hover:bg-purple-700 transition text-white px-6 py-2 rounded-lg shadow"
          >
            View Manager Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
