import { useEffect, useState } from "react";

function UsersFromAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p className="status-text">Loading users...</p>;
  if (error) return <p className="error-text">Error: {error}</p>;

  return (
    <ul className="item-list scroll-list">
      {users.map((u) => (
        <li key={u.id} className="item-row item-stack">
          <strong>{u.name}</strong>
          <span className="muted">
            {u.email} · City: {u.address.city} <br/>
			Street : {u.address.street} <br/>
			zipcode : {u.address.zipcode} 
          </span>
        </li>
      ))}
    </ul>
  );
}

export default UsersFromAPI;
