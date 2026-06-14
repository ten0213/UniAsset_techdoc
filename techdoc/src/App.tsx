import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import LogoutButton from "./components/LogoutButton";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import MyPage from "./pages/MyPage";

export default function App() {
  return (
    <>
      <Header />
      <LogoutButton />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/mypage"
          element={
            <ProtectedRoute>
              <MyPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
