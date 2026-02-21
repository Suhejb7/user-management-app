import { Link, useParams } from "react-router-dom";

export default function UserDetailsPage({ users }) {
  const { id } = useParams();
  const user = users.find((u) => String(u.id) === String(id));

  if (!user) {
    return (
      <div className="bg-white p-4 rounded shadow">
        <p className="mb-3">User not found.</p>
        <Link className="text-blue-600 hover:underline" to="/">
          ← Back
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <Link className="text-blue-600 hover:underline" to="/">
        ← Back
      </Link>

      <h2 className="text-2xl font-bold mt-3">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>

      <div className="mt-4 space-y-2">
        <p>
          <span className="font-semibold">Phone:</span> {user.phone}
        </p>
        <p>
          <span className="font-semibold">Website:</span> {user.website}
        </p>
        <p>
          <span className="font-semibold">Address:</span>{" "}
          {user.address.street}, {user.address.suite}, {user.address.city},{" "}
          {user.address.zipcode}
        </p>
      </div>
    </div>
  );
}