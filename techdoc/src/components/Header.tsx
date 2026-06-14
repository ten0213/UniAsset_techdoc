import { useUserStore } from "../store/userStore";

export default function Header() {
  const user = useUserStore((state) => state.user);

  return (
    <header>
      {user ? (
        <p>환영합니다, {user.name}.</p>
      ) : (
        <p>로그인이 필요합니다.</p>
      )}
    </header>
  );
}
