import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyTeamApi } from "../../users/services/userApi";

function ManagerDashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const [teamCount, setTeamCount] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadTeam = async () => {
            try {
                const response = await getMyTeamApi();
                setTeamCount(response.count);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load team."
                );
            }
        };

        loadTeam();

    }, []);

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            <div className="max-w-6xl mx-auto">

                <header className="flex justify-between items-center mb-10">

                    <div>
                        <p className="text-gray-500">Manager Panel</p>

                        <h1 className="text-3xl font-bold">
                            Welcome, {user?.name}
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Territory: {user?.territory || "Not assigned"}
                        </p>
                    </div>

                    <span className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold">
                        MANAGER
                    </span>

                </header>

                <div className="grid sm:grid-cols-2 gap-6 mb-8">

                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <p className="text-gray-500 text-sm">
                            My Sales Team
                        </p>

                        <h2 className="text-4xl font-bold mt-3">
                            {teamCount === null ? "…" : teamCount}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <p className="text-gray-500 text-sm">
                            My Territory
                        </p>

                        <h2 className="text-3xl font-bold mt-3">
                            {user?.territory || "Not assigned"}
                        </h2>
                    </div>

                </div>

                {error && (
                    <p className="text-red-600 mb-4">{error}</p>
                )}

                <div className="grid sm:grid-cols-2 gap-6">

                    <button
                        onClick={() => navigate("/manager/my-team")}
                        className="text-left bg-gradient-to-br from-blue-500 to-blue-700 text-white p-7 rounded-2xl shadow-lg"
                    >
                        <div className="text-4xl mb-4">👥</div>

                        <h2 className="text-xl font-bold">
                            My Team
                        </h2>

                        <p className="text-blue-100 text-sm mt-2">
                            View your assigned salespeople.
                        </p>
                    </button>

                    <button
                        onClick={() => navigate("/manager/create-salesperson")}
                        className="text-left bg-gradient-to-br from-violet-500 to-purple-700 text-white p-7 rounded-2xl shadow-lg"
                    >
                        <div className="text-4xl mb-4">➕</div>

                        <h2 className="text-xl font-bold">
                            Create Salesperson
                        </h2>

                        <p className="text-purple-100 text-sm mt-2">
                            Add a new salesperson to your team.
                        </p>
                    </button>

                </div>

            </div>
        </div>
    );
}

export default ManagerDashboard;