import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

function MainLayout() {

    const [collapsed, setCollapsed] = useState(false);

    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    return (
        <div className="d-flex">

            <Sidebar
                collapsed={collapsed}
                setCollapsed={setCollapsed}
            />

            <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>

                <Topbar
                    searchInput={searchInput}
                    setSearchInput={setSearchInput}
                    onSearch={() => setSearch(searchInput)}
                />

                <div className="p-4 flex-grow-1 overflow-hidden">
                    <Outlet
                        context={{
                            search,
                            setSearch,
                            setSearchInput
                        }}
                    />
                </div>

            </div>

        </div>
    );
}

export default MainLayout;