import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAppStore } from "@/store";
import MainLayout from "@/components/layout/MainLayout";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Horses from "@/pages/Horses";
import Coaches from "@/pages/Coaches";
import Bookings from "@/pages/Bookings";
import Inventory from "@/pages/Inventory";
import Members from "@/pages/Members";
import Competitions from "@/pages/Competitions";
import Reports from "@/pages/Reports";
import StableMap from "@/pages/StableMap";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAppStore();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="horses" element={<Horses />} />
          <Route path="coaches" element={<Coaches />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="members" element={<Members />} />
          <Route path="competitions" element={<Competitions />} />
          <Route path="reports" element={<Reports />} />
          <Route path="stable-map" element={<StableMap />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
