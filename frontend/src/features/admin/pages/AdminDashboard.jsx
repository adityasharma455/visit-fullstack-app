import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const actions = [
        {
            title: "Create Manager",
            description: "Add a new territory manager.",
            icon: "👨‍💼",
            path: "/admin/create-manager",
            color: "from-blue-500 to-blue-700"
        },
        {
            title: "Create Salesperson",
            description: "Add a salesperson and assign a manager.",
            icon: "🤝",
            path: "/admin/create-salesperson",
            color: "from-violet-500 to-purple-700"
        },
        {
            title: "All Users",
            description: "View managers and salespeople.",
            icon: "👥",
            path: "/admin/users",
            color: "from-emerald-500 to-teal-700"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            <div className="max-w-6xl mx-auto">

                <header className="flex justify-between items-center mb-10">
                    <div>
                        <p className="text-gray-500">Admin Panel</p>
                        <h1 className="text-3xl font-bold">
                            Welcome, {user?.name}
                        </h1>
                    </div>

                    <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
                        ADMIN
                    </span>
                </header>

                <h2 className="text-xl font-semibold mb-5">
                    User Management
                </h2>

                <div className="grid md:grid-cols-3 gap-6">

                    {actions.map((action) => (
                        <button
                            key={action.path}
                            onClick={() => navigate(action.path)}
                            className={`text-left rounded-2xl p-6 text-white bg-gradient-to-br ${action.color} shadow-lg hover:-translate-y-1 transition`}
                        >
                            <div className="text-4xl mb-5">
                                {action.icon}
                            </div>

                            <h3 className="text-xl font-bold">
                                {action.title}
                            </h3>

                            <p className="text-white/80 text-sm mt-2">
                                {action.description}
                            </p>

                            <p className="mt-6 font-semibold">
                                Open →
                            </p>
                        </button>
                    ))}

                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;