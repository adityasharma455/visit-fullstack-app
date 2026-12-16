import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createManagerApi } from "../../users/services/userApi";

function CreateManager() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        territory: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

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
            !form.password ||
            !form.territory.trim()
        ) {
            setError("Please fill all fields.");
            return;
        }

        try {
            setLoading(true);

            const response = await createManagerApi(form);

            setSuccess(response.message);

            setForm({
                name: "",
                email: "",
                password: "",
                territory: ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create manager."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            <div className="max-w-xl mx-auto">

                <button
                    onClick={() => navigate("/admin/dashboard")}
                    className="text-blue-600 mb-6 font-medium"
                >
                    ← Back to Dashboard
                </button>

                <div className="bg-white rounded-2xl shadow-sm p-7">

                    <h1 className="text-2xl font-bold">
                        Create Manager
                    </h1>

                    <p className="text-gray-500 text-sm mt-2 mb-7">
                        Create a manager and assign a territory.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Manager name"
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

                        <input
                            name="territory"
                            value={form.territory}
                            onChange={handleChange}
                            placeholder="Territory e.g. North"
                            className="w-full border rounded-xl p-3"
                        />

                        {error && (
                            <p className="text-red-600 text-sm">{error}</p>
                        )}

                        {success && (
                            <p className="text-green-600 text-sm">{success}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white rounded-xl py-3 font-semibold disabled:opacity-60"
                        >
                            {loading ? "Creating..." : "Create Manager"}
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default CreateManager;