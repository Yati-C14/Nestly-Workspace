
import { Link } from "react-router-dom";

function Register() {
  return (
    <main className="login-page">
      <section className="login-card">
        <h1 className="brand-name">Join Nestly</h1>
        <p className="login-subtitle">
          Create your collaborative workspace.
        </p>

        <p className="signup-prompt">
          Registration form coming next.
        </p>

        <Link className="signup-link" to="/login">
          Back to Sign In
        </Link>
      </section>
    </main>
  );
}

export default Register;
