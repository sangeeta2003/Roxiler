import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const getApiError = (err, fallback) => {
  const data = err.response?.data;
  if (data?.errors?.length) return data.errors.join(", ");
  return data?.message || fallback;
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState("");
  const [userSortBy, setUserSortBy] = useState("name");
  const [userOrder, setUserOrder] = useState("asc");
  const [storeSortBy, setStoreSortBy] = useState("name");
  const [storeOrder, setStoreOrder] = useState("asc");
  const [userForm, setUserForm] = useState({ name: "", email: "", address: "", password: "", role: "USER" });
  const [storeForm, setStoreForm] = useState({ name: "", email: "", address: "", ownerId: "" });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const [statsRes, usersRes, storesRes] = await Promise.all([
        api.get("/admin/dashboard"),
        api.get("/admin/users", { params: { q, sortBy: userSortBy, order: userOrder } }),
        api.get("/admin/stores", { params: { q, sortBy: storeSortBy, order: storeOrder } }),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setStores(storesRes.data);
    } catch (err) {
      setError(getApiError(err, "Failed to load dashboard data"));
    }
  };

  useEffect(() => {
    load();
  }, [userSortBy, userOrder, storeSortBy, storeOrder]);

  const createUser = async () => {
    try {
      setError("");
      await api.post("/admin/users", { ...userForm });
      setUserForm({ name: "", email: "", address: "", password: "", role: "USER" });
      await load();
    } catch (err) {
      setError(getApiError(err, "Failed to create user"));
    }
  };

  const createStore = async () => {
    try {
      setError("");
      await api.post("/admin/stores", { ...storeForm, ownerId: Number(storeForm.ownerId) });
      setStoreForm({ name: "", email: "", address: "", ownerId: "" });
      await load();
    } catch (err) {
      setError(getApiError(err, "Failed to create store"));
    }
  };

  return (
    <div className="grid">
      <h2>Admin Dashboard</h2>
      {stats && (
        <div className="stats">
          <p>Total users: {stats.totalUsers}</p>
          <p>Total stores: {stats.totalStores}</p>
          <p>Total ratings: {stats.totalRatings}</p>
        </div>
      )}
      {error && <p className="error">{error}</p>}
      <div className="card">
        <input placeholder="Filter by name/email/address/role" value={q} onChange={(e) => setQ(e.target.value)} />
        <button onClick={load}>Apply</button>
      </div>
      <div className="card">
        <h3>Add User</h3>
        <input placeholder="Name (20-60)" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} />
        <input placeholder="Email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
        <textarea placeholder="Address" value={userForm.address} onChange={(e) => setUserForm({ ...userForm, address: e.target.value })} />
        <input placeholder="Password" type="password" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
        <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
          <option value="USER">Normal User</option>
          <option value="ADMIN">Admin</option>
          <option value="OWNER">Store Owner</option>
        </select>
        <button onClick={createUser}>Create User</button>
      </div>
      <div className="card">
        <h3>Add Store</h3>
        <input placeholder="Store Name" value={storeForm.name} onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })} />
        <input placeholder="Store Email" value={storeForm.email} onChange={(e) => setStoreForm({ ...storeForm, email: e.target.value })} />
        <textarea placeholder="Store Address" value={storeForm.address} onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })} />
        <input placeholder="Owner User ID" value={storeForm.ownerId} onChange={(e) => setStoreForm({ ...storeForm, ownerId: e.target.value })} />
        <button onClick={createStore}>Create Store</button>
      </div>
      <div className="card">
        <h3>Users</h3>
        <div className="inline-controls">
          <select value={userSortBy} onChange={(e) => setUserSortBy(e.target.value)}>
            <option value="name">Sort by Name</option>
            <option value="email">Sort by Email</option>
            <option value="address">Sort by Address</option>
            <option value="role">Sort by Role</option>
          </select>
          <select value={userOrder} onChange={(e) => setUserOrder(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th><th>Action</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.address}</td>
                <td>{u.role}</td>
                <td><Link to={`/admin/users/${u.id}`}>View Details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card">
        <h3>Stores</h3>
        <div className="inline-controls">
          <select value={storeSortBy} onChange={(e) => setStoreSortBy(e.target.value)}>
            <option value="name">Sort by Name</option>
            <option value="email">Sort by Email</option>
            <option value="address">Sort by Address</option>
          </select>
          <select value={storeOrder} onChange={(e) => setStoreOrder(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Address</th><th>Rating</th></tr></thead>
          <tbody>
            {stores.map((s) => <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{s.address}</td><td>{Number(s.avgRating || 0).toFixed(2)}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
