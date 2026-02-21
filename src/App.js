import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserDetailsPage from "./UserDetailsPage";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase();
    return (
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  });

  function handleAddUser(e) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim()) {
      setError("Name and Email are required.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      company: { name: "Local User" },
      phone: "-",
      website: "-",
      address: {
        street: "-",
        suite: "-",
        city: "-",
        zipcode: "-",
      },
    };

    setUsers((prev) => [newUser, ...prev]); 
    setName("");
    setEmail("");
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-5xl mx-auto p-6">
          <div className="bg-white rounded-xl shadow p-6 mb-6">
            <h1 className="text-3xl font-bold">User Management App</h1>
            <p className="text-gray-600 mt-1">Fetch • Search • Details • Add User</p>
          </div>

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <div className="grid gap-4 lg:grid-cols-2 mb-6">
                    <form
                      onSubmit={handleAddUser}
                      className="bg-white p-5 rounded-xl shadow"
                    >
                      <h2 className="font-semibold text-lg mb-3">Add new user</h2>

                      {error && <p className="text-red-600 mb-3">{error}</p>}

                      <div className="grid gap-3 md:grid-cols-3">
                        <input
                          className="p-3 rounded border"
                          placeholder="Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                        <input
                          className="p-3 rounded border"
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <button className="p-3 rounded bg-black text-white">
                          Add
                        </button>
                      </div>

                      <p className="text-xs text-gray-500 mt-3">
                        New users are added locally (no backend).
                      </p>
                    </form>

                    <div className="bg-white p-5 rounded-xl shadow">
                      <h2 className="font-semibold text-lg mb-3">Search</h2>
                      <input
                        className="w-full p-3 rounded border"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                      <p className="text-sm text-gray-600 mt-2">
                        Showing {filteredUsers.length} of {users.length} users
                      </p>
                    </div>
                  </div>

                  {loading ? (
                    <div className="bg-white p-5 rounded-xl shadow">
                      <p>Loading users...</p>
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {filteredUsers.map((user) => (
                        <div
                          key={user.id}
                          className="bg-white p-5 rounded-xl shadow hover:shadow-md transition"
                        >
                          <Link
                            to={`/users/${user.id}`}
                            className="font-semibold text-lg text-blue-600 hover:underline"
                          >
                            {user.name}
                          </Link>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-gray-500">
                            {user.company?.name}
                          </p>
                          <p className="text-xs text-gray-400 mt-2">
                            Click name for details
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              }
            />

            <Route
              path="/users/:id"
              element={<UserDetailsPage users={users} />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}