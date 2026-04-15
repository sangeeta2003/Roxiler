import { useEffect, useState } from "react";
import api from "../api";

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const { data } = await api.get("/stores", { params: { q, sortBy, order } });
      setStores(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch stores");
    }
  };

  useEffect(() => {
    load();
  }, [sortBy, order]);

  const rate = async (storeId, rating) => {
    await api.post(`/stores/${storeId}/rating`, { rating: Number(rating) });
    load();
  };

  return (
    <div className="grid">
      <h2>Stores</h2>
      <div className="card">
        <input placeholder="Search by store name or address" value={q} onChange={(e) => setQ(e.target.value)} />
        <button onClick={load}>Search</button>
        <div className="inline-controls">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Sort by Name</option>
            <option value="address">Sort by Address</option>
          </select>
          <select value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <table>
        <thead><tr><th>Store Name</th><th>Address</th><th>Overall Rating</th><th>Your Rating</th><th>Action</th></tr></thead>
        <tbody>
          {stores.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>{Number(s.overallRating || 0).toFixed(2)}</td>
              <td>{s.myRating || "Not rated"}</td>
              <td>
                <select defaultValue={s.myRating || 1} onChange={(e) => rate(s.id, e.target.value)}>
                  {[1, 2, 3, 4, 5].map((x) => (
                    <option key={x} value={x}>
                      {x}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserDashboard;
