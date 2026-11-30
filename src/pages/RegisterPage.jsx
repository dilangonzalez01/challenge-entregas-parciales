// src/pages/RegisterPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState("");
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback("");
    const res = await register(email, password);
    if (res.ok) {
      navigate("/tasks", { replace: true });
    } else {
      setFeedback(res.message);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: "420px" }}>
      <div className="card shadow-sm p-4">
        <h2 className="mb-3">Crear cuenta</h2>
        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
          <div>
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="form-label">Contraseña (mín. 6 caracteres en Firebase)</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {feedback && <div className="alert alert-danger py-2 mb-0">{feedback}</div>}
          <button type="submit" className="btn btn-success" disabled={loading}>
            {loading ? "Creando..." : "Register"}
          </button>
        </form>
        <p className="mt-3 mb-0 small text-center">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}