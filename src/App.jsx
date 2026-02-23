import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load users");
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="app-container" style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Loading users...</h2>
      </div>
    );
  if (error)
    return (
      <div style={{ color: "red", textAlign: "center" }}>
        <h2>{error}</h2>
      </div>
    );

  return (
    <div>
      <h1>User Dashboard</h1>

      <input
        className="search-input"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Total Users: {users.length}</p>

      {users
        .filter(user =>
          user.name.toLowerCase().includes(search.toLowerCase())
        )
        .map(user => (
          <UserCard
            key={user.id}
            user={user}
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
          />
        ))}
    </div>
  );
}

export default App;