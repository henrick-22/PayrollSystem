import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function MainLayout() {
    const [collapsed, setCollapsed] = useState(false);
    return (
        <div className="d-flex">

            <Sidebar
                collapsed={collapsed}
                setCollapsed={setCollapsed}
            />

            <div className="flex-grow-1">

                <Topbar />

                <div className="p-4">
                    <Outlet />
                </div>

            </div>

        </div>
    );
}

export default MainLayout;