// src/UserListScaffhold.jsx
import { useState, useEffect } from "react";

function UserList() {
  // State variables
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch user data using useEffect
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  // Filtering logic based on searchTerm
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Clear handler
  const handleClear = () => {
    setSearchTerm("");
  };

  // Loading state
  if (isLoading) return <p className="status-msg">Loading users...</p>;

  // Error state
  if (error) return <p className="status-msg error">{error}</p>;

  return (
    <div className="user-list-container">
      <h1>User Directory</h1>

      {/* Filter Section */}
      <div className="filter-container">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-input search-input"
        />
        <button onClick={handleClear} className="btn-clear">
          Clear Filter
        </button>
      </div>

      {/* Count of filtered users */}
      <p className="results-count">Showing {filteredUsers.length} users</p>

      <div className="user-grid">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div key={user.id} className="user-card">
              <h2>{user.name}</h2>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Company:</strong> {user.company.name}
              </p>
            </div>
          ))
        ) : (
          <p className="status-msg">No users found.</p>
        )}
      </div>
    </div>
  );
}

export default UserList;