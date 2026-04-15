import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";

const AdminUserDetailsPage = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/admin/users/${userId}`)
      .then((res) => setUser(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to fetch user details"));
  }, [userId]);

  if (error) return <p className="error">{error}</p>;
  if (!user) return <p>Loading user details...</p>;

  return (
    <div className="card">
      <h2>User Details</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Address:</strong> {user.address}</p>
      <p><strong>Role:</strong> {user.role}</p>
      {user.role === "OWNER" && (
        <>
          <p><strong>Store Name:</strong> {user.ownedStore?.name || "No store assigned"}</p>
          <p><strong>Owner Rating:</strong> {Number(user.ownerRating || 0).toFixed(2)}</p>
        </>
      )}
      <Link to="/admin">Back to Admin Dashboard</Link>
    </div>
  );
};

export default AdminUserDetailsPage;
