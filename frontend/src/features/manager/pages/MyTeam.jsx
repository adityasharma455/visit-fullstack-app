import { useEffect, useState } from "react";
import { getMyTeamApi } from "../../users/services/userApi";
import { useNavigate } from "react-router-dom";

function MyTeam() {

    const navigate = useNavigate();

    const [salespeople, setSalespeople] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadTeam = async () => {
            try {
                const response = await getMyTeamApi();
                setSalespeople(response.salespeople || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to fetch team."
                );
            } finally {
                setLoading(false);
            }
        };

        loadTeam();

    }, []);

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            <div className="max-w-5xl mx-auto">

                <button
                    onClick={() => navigate("/manager/dashboard")}
                    className="text-blue-600 mb-6"
                >
                    ← Dashboard
                </button>

                <h1 className="text-3xl font-bold mb-2">
                    My Team
                </h1>

                <p className="text-gray-500 mb-8">
                    Salespeople assigned to your territory.
                </p>

                {loading && <p>Loading team...</p>}

                {error && (
                    <p className="text-red-600">{error}</p>
                )}

                {!loading && !error && salespeople.length === 0 && (
                    <div className="bg-white rounded-2xl p-8 text-center">
                        <p className="text-gray-500">
                            No salespeople assigned yet.
                        </p>
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">

                    {salespeople.map((person) => (

                        <div
                            key={person._id}
                            className="bg-white rounded-2xl p-5 shadow-sm"
                        >

                            <div className="flex items-center gap-4">

                                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-lg">
                                    {person.name?.charAt(0).toUpperCase()}
                                </div>

                                <div>
                                    <h2 className="font-bold text-lg">
                                        {person.name}
                                    </h2>

                                    <p className="text-gray-500 text-sm">
                                        {person.email}
                                    </p>
                                </div>

                            </div>

                            <div className="mt-5 border-t pt-4">
                                <p className="text-sm text-gray-500">
                                    Territory
                                </p>

                                <p className="font-semibold">
                                    {person.territory || "Not assigned"}
                                </p>
                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </div>
    );
}

export default MyTeam;