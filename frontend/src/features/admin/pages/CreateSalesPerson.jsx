import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    createSalespersonApi,
    getAllUsersApi
} from "../../users/services/userApi";

function CreateSalesperson() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const isAdmin = user?.role === "ADMIN";

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        managerId: ""
    });

    const [managers, setManagers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingManagers, setLoadingManagers] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {

        if (!isAdmin) return;

        const loadManagers = async () => {
            try {
                setLoadingManagers(true);

                const response = await getAllUsersApi();

                const managerList = response.users.filter(
                    (item) => item.role === "MANAGER"
                );

                setManagers(managerList);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load managers."
                );
            } finally {
                setLoadingManagers(false);
            }
        };

        loadManagers();

    }, [isAdmin]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");
        setSuccess("");

        if (
            !form.name.trim() ||
            !form.email.trim() ||
            !form.password
        ) {
            setError("Please fill all required fields.");
            return;
        }

        if (isAdmin && !form.managerId) {
            setError("Please select a manager.");
            return;
        }

        const payload = {
            name: form.name,
            email: form.email,
            password: form.password
        };

        // Only Admin sends managerId.
        if (isAdmin) {
            payload.managerId = form.managerId;
        }

        try {
            setLoading(true);

            const response = await createSalespersonApi(payload);

            setSuccess(response.message);

            setForm({
                name: "",
                email: "",
                password: "",
                managerId: ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create salesperson."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            <div className="max-w-xl mx-auto">

                <button
                    onClick={() => navigate(
                        isAdmin
                            ? "/admin/dashboard"
                            : "/manager/dashboard"
                    )}
                    className="text-blue-600 mb-6 font-medium"
                >
                    ← Back to Dashboard
                </button>

                <div className="bg-white rounded-2xl shadow-sm p-7">

                    <h1 className="text-2xl font-bold">
                        Create Salesperson
                    </h1>

                    <p className="text-gray-500 text-sm mt-2 mb-7">
                        Add a salesperson to your sales organization.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Salesperson name"
                            className="w-full border rounded-xl p-3"
                        />

                        <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Email address"
                            className="w-full border rounded-xl p-3"
                        />

                        <input
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Temporary password (minimum 8 characters)"
                            className="w-full border rounded-xl p-3"
                        />

                        {isAdmin && (
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Assign Manager
                                </label>

                                <select
                                    name="managerId"
                                    value={form.managerId}
                                    onChange={handleChange}
                                    disabled={loadingManagers}
                                    className="w-full border rounded-xl p-3 bg-white"
                                >
                                    <option value="">
                                        {loadingManagers
                                            ? "Loading managers..."
                                            : "Select a manager"}
                                    </option>

                                    {managers.map((manager) => (
                                        <option
                                            key={manager._id}
                                            value={manager._id}
                                        >
                                            {manager.name} - {manager.territory}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {!isAdmin && (
                            <div className="bg-blue-50 text-blue-800 rounded-xl p-3 text-sm">
                                This salesperson will automatically be assigned to your team and territory.
                            </div>
                        )}

                        {error && (
                            <p className="text-red-600 text-sm">{error}</p>
                        )}

                        {success && (
                            <p className="text-green-600 text-sm">{success}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading || (isAdmin && loadingManagers)}
                            className="w-full bg-blue-600 text-white rounded-xl py-3 font-semibold disabled:opacity-60"
                        >
                            {loading ? "Creating..." : "Create Salesperson"}
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default CreateSalesperson;