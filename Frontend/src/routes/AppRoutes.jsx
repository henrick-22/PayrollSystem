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

                {/* Report routes go here */}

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