import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setOk("");

    if (password !== confirm) {
      setErr("Passwords don't match");
      return;
    }

    setBusy(true);
    try {
      const data = await register(email.trim(), password);
      setOk(data.message || "Registered — you can log in now");
      setTimeout(() => navigate("/login"), 1200);
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-box" onSubmit={onSubmit}>
        <h1>Register</h1>

        {err && <p className="form-error">{err}</p>}
        {ok && <p className="form-ok">{ok}</p>}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </label>

        <label>
          Confirm
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </label>

        <button type="submit" disabled={busy}>
          {busy ? "..." : "Create account"}
        </button>

        <p className="auth-foot">
          Already have one? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
