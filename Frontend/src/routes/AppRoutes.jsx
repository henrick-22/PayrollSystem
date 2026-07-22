import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
    RouterProvider
} from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";
import ProtectedRoute from "@/components/ProtectedRoute";

// Login
import Login from "@/pages/login/Login";

// Dashboard
import Dashboard from "@/pages/Dashboard";

// Human Resource
import Employees from "@/pages/humanresources/employee/Employees";
import EmployeeForm from "@/pages/humanresources/employee/EmployeeForm";

import Departments from "@/pages/humanresources/department/Departments";
import DepartmentForm from "@/pages/humanresources/department/DepartmentForm";

import Positions from "@/pages/humanresources/position/Positions";
import PositionForm from "@/pages/humanresources/position/PositionForm";

import Genders from "@/pages/humanresources/gender/Genders";
import GenderForm from "@/pages/humanresources/gender/GenderForm";

// Reports
import AuditTrailReport from "@/pages/reports/auditTrail/AuditTrailReport";

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route>

            {/* =========================
                Login
            ========================= */}
            <Route path="/" element={<Login />} />

            <Route element={<MainLayout />}>

                {/* =========================
                    Dashboard
                ========================= */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* =========================
                    Human Resource
                ========================= */}

                {/* Employees */}
                <Route
                    path="/employees"
                    element={
                        <ProtectedRoute>
                            <Employees />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees/new"
                    element={
                        <ProtectedRoute>
                            <EmployeeForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees/:id"
                    element={
                        <ProtectedRoute>
                            <EmployeeForm />
                        </ProtectedRoute>
                    }
                />

                {/* Departments */}
                <Route
                    path="/departments"
                    element={
                        <ProtectedRoute>
                            <Departments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/departments/new"
                    element={
                        <ProtectedRoute>
                            <DepartmentForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/departments/:id"
                    element={
                        <ProtectedRoute>
                            <DepartmentForm />
                        </ProtectedRoute>
                    }
                />

                {/* Positions */}
                <Route
                    path="/positions"
                    element={
                        <ProtectedRoute>
                            <Positions />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/positions/new"
                    element={
                        <ProtectedRoute>
                            <PositionForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/positions/:id"
                    element={
                        <ProtectedRoute>
                            <PositionForm />
                        </ProtectedRoute>
                    }
                />

                {/* Genders */}
                <Route
                    path="/genders"
                    element={
                        <ProtectedRoute>
                            <Genders />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/genders/new"
                    element={
                        <ProtectedRoute>
                            <GenderForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/genders/:id"
                    element={
                        <ProtectedRoute>
                            <GenderForm />
                        </ProtectedRoute>
                    }
                />

                {/* =========================
                    Attendance
                ========================= */}

                {/* Attendance routes go here */}

                {/* =========================
                    Payroll
                ========================= */}

                {/* Payroll routes go here */}

                {/* =========================
                    Reports
                ========================= */}

                <Route
                    path="/reports/audit-trail"
                    element={
                        <ProtectedRoute>
                            <AuditTrailReport />
                        </ProtectedRoute>
                    }
                />

                {/* =========================
                    Administration
                ========================= */}

                {/* Administration routes go here */}

            </Route>

        </Route>
    )
);

function AppRoutes() {
    return <RouterProvider router={router} />;
}

export default AppRoutes;