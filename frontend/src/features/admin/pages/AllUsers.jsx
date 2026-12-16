import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsersApi } from "../../users/services/userApi";

function AllUsers() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadUsers = async () => {
            try {
                const response = await getAllUsersApi();
                setUsers(response.users || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to fetch users."
                );
            } finally {
                setLoading(false);
            }
        };

        loadUsers();

    }, []);

    const roleColor = (role) => {
        switch (role) {
            case "ADMIN":
                return "bg-red-100 text-red-700";

            case "MANAGER":
                return "bg-amber-100 text-amber-700";

            default:
                return "bg-green-100 text-green-700";
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            <div className="max-w-6xl mx-auto">

                <button
                    onClick={() => navigate("/admin/dashboard")}
                    className="text-blue-600 mb-6"
                >
                    ← Dashboard
                </button>

                <h1 className="text-3xl font-bold mb-2">
                    All Users
                </h1>

                <p className="text-gray-500 mb-8">
                    Manage users across the organization.
                </p>

                {loading && <p>Loading users...</p>}

                {error && (
                    <p className="text-red-600">{error}</p>
                )}

                {!loading && !error && (
                    <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Role</th>
                                    <th className="p-4">Territory</th>
                                    <th className="p-4">Created</th>
                                </tr>
                            </thead>

                            <tbody>

                                {users.map((person) => (
                                    <tr
                                        key={person._id}
                                        className="border-t"
                                    >
                                        <td className="p-4 font-medium">
                                            {person.name}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {person.email}
                                        </td>

                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${roleColor(person.role)}`}>
                                                {person.role}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            {person.territory || "—"}
                                        </td>

                                        <td className="p-4 text-gray-500 text-sm">
                                            {new Date(person.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}

                            </tbody>

                        </table>

                        {users.length === 0 && (
                            <p className="p-6 text-center text-gray-500">
                                No users found.
                            </p>
                        )}

                    </div>
                )}

            </div>
        </div>
    );
}

export default AllUsers;