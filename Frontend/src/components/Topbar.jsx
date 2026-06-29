function Topbar() {
    return (
        <nav className="navbar navbar-light bg-white shadow-sm px-4">

            <h4 className="mb-0">
                Payroll Management System
            </h4>

            <div className="d-flex align-items-center">

                <span className="me-3">
                    Welcome, Admin
                </span>

                <img
                    src="https://via.placeholder.com/40"
                    alt="Profile"
                    className="rounded-circle"
                />

            </div>

        </nav>
    );
}

export default Topbar;