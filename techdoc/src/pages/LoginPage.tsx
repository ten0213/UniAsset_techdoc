import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

export default function LoginPage() {
    const navigate = useNavigate();
    const setUser = useUserStore((state) => state.setUser);

    const handleLogin = () => {
        const userData = {
            id: 1,
            name: "홍길동",
            email: "hong@example.com",
        };

        setUser(userData);
        navigate("/mypage");
    };

    return (
        <div>
            <h1>로그인 페이지</h1>
            <button onClick={handleLogin}>로그인</button>
        </div>
    );
}
// 백엔드가 준비완료 된 경우의 통신할 수 있는 코드
// const handleLogin = async () => {
//   const userData = await loginApi(email, password);
//   setUser(userData);
//   navigate("/mypage");
// };
