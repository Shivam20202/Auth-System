import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
     
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

    
      <Route
        path="/user"
        element={
          <ProtectedRoute allowedRoles={["User", "Manager", "Admin"]}>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

     
      <Route
        path="/manager"
        element={
          <ProtectedRoute allowedRoles={["Manager", "Admin"]}>
            <ManagerDashboard />
          </ProtectedRoute>
        }
      />

    
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;