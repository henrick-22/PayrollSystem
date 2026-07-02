import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { ROUTES } from "../config/routes";
import useSearchStore from "../store/useSearchStore";

function Topbar() {

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const location = useLocation();

    const activeRoute = ROUTES.find(route =>
        location.pathname.includes(route.path)
    );

    const isSearchActive = !!activeRoute;

    const placeholder = isSearchActive
    ? `Search ${activeRoute.name}...`
    : "Search disabled";

    const search = useSearchStore((state) => state.search);
    const setSearch = useSearchStore((state) => state.setSearch);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <nav className="navbar navbar-light bg-white shadow-sm px-4">

            <h4 className="mb-0">
                Payroll Management System
            </h4>

            {/* GLOBAL SEARCH */}
            <input
                type="text"
                className="form-control w-25 mx-3"
                placeholder={placeholder}
                value={isSearchActive ? search : ""}
                onChange={(e) => {
                    if (isSearchActive) setSearch(e.target.value);
                }}
                disabled={!isSearchActive}
            />

            <div className="d-flex align-items-center">

                <span className="me-3">
                    Welcome, <strong>{user?.username}</strong>
                </span>

                <span className="text-muted me-3">
                    {user?.role_name}
                </span>

                <img
                    src="https://ui-avatars.com/api/?name=User&background=0D6EFD&color=fff"
                    alt="Profile"
                    className="rounded-circle me-3"
                />

                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Topbar;