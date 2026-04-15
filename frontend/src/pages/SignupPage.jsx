import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const SignupPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/signup", form);
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>Signup</h2>
      {error && <p className="error">{error}</p>}
      <input placeholder="Name (20-60 chars)" required minLength={20} maxLength={60} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <textarea
        placeholder="Address (max 400 chars)"
        maxLength={400}
        required
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <input
        placeholder="Password (8-16, uppercase + special)"
        type="password"
        required
        pattern="^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit">Create account</button>
    </form>
  );
};

export default SignupPage;
