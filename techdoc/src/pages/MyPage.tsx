import { useUserStore } from "../store/userStore";

export default function MyPage() {
  const user = useUserStore((state) => state.user);

  return (
    <div>
      <h1>MyPage</h1>
      {user && (
        <div>
          <p>이름: {user.name}</p>
          <p>이메일: {user.email}</p>
        </div>
      )}
    </div>
  );
}
