
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/auth";

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    logoutUser();
    navigate("/login", { replace: true });
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <h1 className="brand-name">Your Nestly</h1>
        <p className="login-subtitle">
          Your ideas, notes, and workspace belong here.
        </p>

        <button className="sign-in-button" onClick={handleLogout}>
          Sign Out
        </button>
      </section>
    </main>
  );
}

export default Dashboard;
