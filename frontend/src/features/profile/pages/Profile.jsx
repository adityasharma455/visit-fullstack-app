
import { useNavigate } from "react-router-dom";
import { PageShell, TopBar, Card, PrimaryButton } from "../../../components/ui";

function Profile() {
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    const handleLogOut = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <PageShell maxWidth="max-w-xl">
            <TopBar backTo="/home" title="My Profile" subtitle="Manage your account information" />

            <Card className="overflow-hidden">
                {/* Cover + avatar */}
                <div className="h-28 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600" />
                <div className="px-6 sm:px-8 pb-8">
                    <div className="-mt-12 mb-4 w-24 h-24 rounded-full bg-white p-1 shadow-lg">
                        <div className="w-full h-full rounded-full bg-linear-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-4xl font-bold">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900">{user?.name || "Not available"}</h2>
                    <p className="text-gray-500 break-all">{user?.email || "Not available"}</p>

                    {/* User Information */}
                    <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-gray-50 rounded-2xl p-4">
                            <dt className="text-xs uppercase tracking-wide text-gray-500 mb-1">Full name</dt>
                            <dd className="text-gray-800 font-semibold">{user?.name || "Not available"}</dd>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-4">
                            <dt className="text-xs uppercase tracking-wide text-gray-500 mb-1">Email address</dt>
                            <dd className="text-gray-800 font-semibold break-all">{user?.email || "Not available"}</dd>
                        </div>
                    </dl>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <PrimaryButton onClick={() => navigate("/home")} className="w-full sm:flex-1">
                            Go to Home
                        </PrimaryButton>
                        <button
                            type="button"
                            onClick={handleLogOut}
                            className="w-full sm:flex-1 rounded-xl bg-red-50 text-red-600 py-3 font-semibold ring-1 ring-red-100 hover:bg-red-100 transition"
                        >
                            Sign out
                        </button>
                    </div>
                </div>
            </Card>
        </PageShell>
    );
}

export default Profile;
