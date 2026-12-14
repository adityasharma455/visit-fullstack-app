import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNote } from "../../notes/hooks/useNote";
import { useVisit } from "../../vists/hooks/useVisit";

// Greeting based on the time of day
function getGreeting(){
    const hour = new Date().getHours();
    if(hour < 12) return "Good morning";
    if(hour < 17) return "Good afternoon";
    return "Good evening";
}

function Home(){
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const firstName = user?.name?.split(" ")[0] || "there";

    const { getAllLocalNotes } = useNote();
    const { getAllLocalVisit } = useVisit();

    // Counts shown on the cards (null = still loading)
    const [stats, setStats] = useState({
        notes: null,
        visits: null,
        pendingSync: null,
    });

    useEffect(() => {
        const loadStats = async () => {
            try{
                const [notes, visits] = await Promise.all([
                    getAllLocalNotes(),
                    getAllLocalVisit(),
                ]);
                const noteList = Array.isArray(notes) ? notes : [];
                const visitList = Array.isArray(visits) ? visits : [];

                // Anything not yet synced to the server
                const pending = [...noteList, ...visitList].filter(
                    (item) => item.syncStatus?.toUpperCase() === "PENDING"
                ).length;

                setStats({
                    notes: noteList.length,
                    visits: visitList.length,
                    pendingSync: pending,
                });
            }catch(err){
                console.log("Failed to load home stats:", err);
                setStats({ notes: 0, visits: 0, pendingSync: 0 });
            }
        };
        loadStats();
    }, []);

    const showCount = (value) => (value === null ? "…" : value);

    return(
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100 px-5 py-8">
            <div className="max-w-4xl mx-auto">

                {/* Top bar: app name + profile */}
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg font-bold shadow-md">
                            N
                        </div>
                        <span className="text-lg font-bold text-gray-800">Notes & Visits</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/profile")}
                        title="Profile"
                        className="w-11 h-11 rounded-full bg-white text-blue-700 font-bold shadow-md hover:shadow-lg hover:scale-105 transition flex items-center justify-center"
                    >
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                    </button>
                </div>

                {/* Greeting */}
                <div className="mb-8">
                    <p className="text-gray-500">{getGreeting()},</p>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                        {firstName} 👋
                    </h1>
                    <p className="text-gray-500 mt-2">What would you like to work on today?</p>
                </div>

                {/* Sync status banner */}
                {stats.pendingSync > 0 && (
                    <div className="mb-8 flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-4 py-3">
                        <span className="text-xl">⏳</span>
                        <p className="text-sm">
                            <span className="font-semibold">{stats.pendingSync}</span>{" "}
                            {stats.pendingSync === 1 ? "item is" : "items are"} saved on this device and waiting to sync.
                        </p>
                    </div>
                )}
                {stats.pendingSync === 0 && (
                    <div className="mb-8 flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl px-4 py-3">
                        <span className="text-xl">✅</span>
                        <p className="text-sm">Everything is synced.</p>
                    </div>
                )}

                {/* Main feature cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    {/* Notes card */}
                    <button
                        type="button"
                        onClick={() => navigate("/notes")}
                        className="group text-left relative overflow-hidden rounded-3xl p-6 bg-linear-to-br from-blue-500 to-blue-700 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300"
                    >
                        {/* Decorative circle */}
                        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 group-hover:scale-125 transition duration-500" />

                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl mb-6">
                            📝
                        </div>
                        <h2 className="text-2xl font-bold">Notes</h2>
                        <p className="text-blue-100 text-sm mt-1">
                            Capture ideas and keep your thoughts organized.
                        </p>

                        <div className="flex items-end justify-between mt-8">
                            <div>
                                <p className="text-4xl font-extrabold">{showCount(stats.notes)}</p>
                                <p className="text-blue-100 text-xs uppercase tracking-wide">Total notes</p>
                            </div>
                            <span className="text-2xl group-hover:translate-x-1 transition">→</span>
                        </div>
                    </button>

                    {/* Visits card */}
                    <button
                        type="button"
                        onClick={() => navigate("/visits")}
                        className="group text-left relative overflow-hidden rounded-3xl p-6 bg-linear-to-br from-violet-500 to-purple-700 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300"
                    >
                        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 group-hover:scale-125 transition duration-500" />

                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl mb-6">
                            🤝
                        </div>
                        <h2 className="text-2xl font-bold">Visits</h2>
                        <p className="text-purple-100 text-sm mt-1">
                            Record customer meetings and track follow-ups.
                        </p>

                        <div className="flex items-end justify-between mt-8">
                            <div>
                                <p className="text-4xl font-extrabold">{showCount(stats.visits)}</p>
                                <p className="text-purple-100 text-xs uppercase tracking-wide">Total visits</p>
                            </div>
                            <span className="text-2xl group-hover:translate-x-1 transition">→</span>
                        </div>
                    </button>
                </div>

                {/* Quick actions */}
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mt-10 mb-4">
                    Quick actions
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/createNotes")}
                        className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
                    >
                        <span className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">+</span>
                        <span className="font-medium text-gray-800">New Note</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/createVisit")}
                        className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
                    >
                        <span className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl font-bold">+</span>
                        <span className="font-medium text-gray-800">New Visit</span>
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Home;
