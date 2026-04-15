import { useEffect, useState } from "react";
import api from "../api";

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    api.get("/stores/owner/dashboard").then((res) => setData(res.data));
  }, []);

  if (!data) return <p>Loading dashboard...</p>;

  const sortedUsers = [...data.ratedUsers].sort((a, b) => {
    const left = String(a[sortBy] ?? "");
    const right = String(b[sortBy] ?? "");
    const compare = left.localeCompare(right, undefined, { sensitivity: "base" });
    return order === "asc" ? compare : -compare;
  });

  return (
    <div className="grid">
      <h2>Store Owner Dashboard</h2>
      <div className="stats">
        <p>Store: {data.store.name}</p>
        <p>Average Rating: {Number(data.averageRating || 0).toFixed(2)}</p>
      </div>
      <div className="inline-controls card">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="email">Sort by Email</option>
          <option value="address">Sort by Address</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      <table>
        <thead><tr><th>User Name</th><th>Email</th><th>Address</th><th>Rating</th></tr></thead>
        <tbody>
          {sortedUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OwnerDashboard;
