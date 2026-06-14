import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

export default function LogoutButton() {
  const navigate = useNavigate();
  const clearUser = useUserStore((state) => state.clearUser);

  const handleLogout = () => {
    clearUser();
    navigate("/login");
  };

  return <button onClick={handleLogout}>로그아웃</button>;
}
