import { Route, Routes } from "react-router-dom";
import AppLayout from "../Layout/AppLayout";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import PositionMainPage from "../pages/Position/PositionMainPage";
import EditPositionPage from "../pages/Position/EditPositionPage";
import DeletePositionPage from "../pages/Position/DeletePositionPage";
import TrashPositionPage from "../pages/Position/TrashPositionPage";
import UserMainPage from "../pages/User/component/UserMainPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import LoginPage from "../pages/Auth/LogInPage";
import { AuthProvider } from "../context/AuthContext";
import ProtectedRoute from "../routes/ProtectedRoutes";

const AppRoutes = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/positions" element={<PositionMainPage />} />
          <Route path="/position/edit/:position_id" element={<EditPositionPage />} />
          <Route path="/position/delete/:position_id" element={<DeletePositionPage />} />
          <Route path="/positions/trash" element={<TrashPositionPage />} />
          <Route path="/users" element={<UserMainPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
};

export default AppRoutes;
