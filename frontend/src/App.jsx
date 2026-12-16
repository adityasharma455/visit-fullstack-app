import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

import Login from "./features/auth/pages/LogIn";
import Home from "./features/home/pages/Home";

// Admin
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import CreateManager from "./features/admin/pages/CreateMnager";
import CreateSalesperson from "./features/admin/pages/CreateSalesPerson";
import AllUsers from "./features/admin/pages/AllUsers";

// Manager
import ManagerDashboard from "./features/manager/pages/ManagerDashboard";
import MyTeam from "./features/manager/pages/MyTeam";

// Salesperson
import SalesDashboard from "./features/salesPerson/pages/SalesDashboard";

function App() {
    return (
        <Routes>

            <Route path="/login" element={<Login />} />

            {/* All authenticated users */}
            <Route element={<ProtectedRoute />}>

                {/* Admin routes */}
                <Route element={
                    <RoleRoute allowedRoles={["ADMIN"]} />
                }>
                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/create-manager"
                        element={<CreateManager />}
                    />

                    <Route
                        path="/admin/create-salesperson"
                        element={<CreateSalesperson />}
                    />

                    <Route
                        path="/admin/users"
                        element={<AllUsers />}
                    />
                </Route>

                {/* Manager routes */}
                <Route element={
                    <RoleRoute allowedRoles={["MANAGER"]} />
                }>
                    <Route
                        path="/manager/dashboard"
                        element={<ManagerDashboard />}
                    />

                    <Route
                        path="/manager/my-team"
                        element={<MyTeam />}
                    />

                    <Route
                        path="/manager/create-salesperson"
                        element={<CreateSalesperson />}
                    />
                </Route>

                {/* Salesperson routes */}
                <Route element={
                    <RoleRoute allowedRoles={["SALESPERSON"]} />
                }>
                    <Route
                        path="/sales/dashboard"
                        element={<SalesDashboard />}
                    />

                    {/* Add your existing Notes and Visits pages here */}
                </Route>

            </Route>

            <Route
                path="/unauthorized"
                element={<h1>403 - Access denied</h1>}
            />

            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    );
}

export default App;