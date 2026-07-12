import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";

import Login from "@/pages/login/Login";
import Dashboard from "@/pages/Dashboard";
import Employees from "@/pages/humanresources/employee/Employees";
import EmployeeForm from "@/pages/humanresources/employee/EmployeeForm";
import MainLayout from "@/layouts/MainLayout";
import ProtectedRoute from "@/components/ProtectedRoute";

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route>
            <Route path="/" element={<Login />} />

            <Route element={<MainLayout />}>
                
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                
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

            </Route>
        </Route>
    )
);

function AppRoutes() {
    return <RouterProvider router={router} />;
}

export default AppRoutes;