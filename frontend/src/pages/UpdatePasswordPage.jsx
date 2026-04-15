import { useState } from "react";
import api from "../api";

const UpdatePasswordPage = () => {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api.patch("/auth/password", { password });
      setMessage("Password updated successfully.");
      setPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update password");
    }
  };

  return (
    <form onSubmit={submit} className="card">
      <h3>Update Password</h3>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      <input
        placeholder="New password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        pattern="^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$"
        required
      />
      <button type="submit">Update</button>
    </form>
  );
};

export default UpdatePasswordPage;
