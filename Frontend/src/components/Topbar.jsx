import { useNavigate } from "react-router-dom";

function Topbar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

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

            <div className="d-flex align-items-center">

                <span className="me-3">
                    Welcome, <strong>{user?.username}</strong>
                </span>

                <span className="text-muted">
                    {user?.role_name}
                </span>

                <img
                    src="https://via.placeholder.com/40"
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