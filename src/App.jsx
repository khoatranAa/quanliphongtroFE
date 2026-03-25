import { useEffect, useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Ktra session trên localStorage khi f5
    const token = localStorage.getItem('stayhub_token');
    const exp = localStorage.getItem('stayhub_token_exp');
    if (token && exp && Date.now() < Number(exp)) return true;
    return false;
  });
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Hẹn giờ kiểm tra token hết hạn (mỗi 1 giây)
    let interval;
    if (isLoggedIn) {
      interval = setInterval(() => {
        const exp = localStorage.getItem('stayhub_token_exp');
        if (exp && Date.now() > Number(exp)) {
          alert("Phiên đăng nhập đã hết hạn (Sau 60s Mock)! Hệ thống tự động đẩy ra ngoài.");
          handleLogout();
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  useEffect(() => {
    // Only fetch if logged in to save unnecessary API calls
    if (!isLoggedIn) return;

    fetch("http://localhost:3000/room")
      .then((res) => {
        if (!res.ok) throw new Error("Fetch thất bại");
        return res.json();
      })
      .then((data) => {
        setRooms(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [isLoggedIn]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('stayhub_token');
    localStorage.removeItem('stayhub_token_exp');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Dashboard
      rooms={rooms}
      loading={loading}
      error={error}
      onLogout={handleLogout}
    />
  );
}
