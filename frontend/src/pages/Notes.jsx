
import { Link } from "react-router-dom";

function Notes() {
  return (
    <main className="login-page">
      <section className="login-card">
        <h1 className="brand-name">Your Notes</h1>
        <p className="login-subtitle">
          Your notes workspace will live here.
        </p>
        <Link className="signup-link" to="/dashboard">
          Back to Dashboard
        </Link>
      </section>
    </main>
  );
}

export default Notes;
