import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search } from "react-bootstrap-icons";
import { ROUTES } from "@/config/routes";

function Topbar({ searchInput, setSearchInput, onSearch }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setSearchInput("");
  }, [location.pathname, setSearchInput]);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const activeRoute = ROUTES.find((route) =>
    location.pathname.includes(route.path)
  );

  const isSearchActive = !!activeRoute;

  const isAuditTrail =
    location.pathname.includes("audit") ||
    location.pathname.includes("audit-trail");

  const placeholder = isAuditTrail
    ? "Search audit modules..."
    : isSearchActive
    ? `Search ${activeRoute.name}...`
    : "Search disabled";

  const handleLogout = () => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    if (storedUser?.id) {
      localStorage.removeItem(`employee_columns_${storedUser.id}`);
      localStorage.removeItem(`department_columns_${storedUser.id}`);
      localStorage.removeItem(`position_columns_${storedUser.id}`);
      localStorage.removeItem(`gender_columns_${storedUser.id}`);
    }

    navigate("/");
  };

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    user?.username || "User"
  )}&background=0D6EFD&color=fff&bold=true`;

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm px-4 py-2">
      <div className="container-fluid p-0 d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2 me-3">
          <div className="brand-logo-sm d-flex align-items-center justify-content-center shadow-sm">
            <span>PF</span>
          </div>
          <h5 className="mb-0 fw-bold text-dark">PayFlow</h5>
        </div>

        <div
          className="d-flex align-items-center my-2 my-lg-0"
          style={{ maxWidth: "400px", flex: 1 }}
        >
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder={placeholder}
              value={isSearchActive || isAuditTrail ? searchInput : ""}
              disabled={!isSearchActive && !isAuditTrail}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && isSearchActive && !isAuditTrail) {
                  onSearch();
                }
              }}
            />

            {!isAuditTrail && (
              <button
                className="btn btn-primary d-flex align-items-center gap-1"
                type="button"
                disabled={!isSearchActive}
                onClick={onSearch}
              >
                <Search size={14} /> Search
              </button>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          <div className="text-end d-none d-sm-block">
            <div className="fw-semibold text-dark lh-sm">
              {user?.username || "Guest"}
            </div>
            <small className="badge bg-light text-secondary border fw-normal">
              {user?.role_name || "User"}
            </small>
          </div>

          <img
            src={avatarUrl}
            alt="Profile"
            width="38"
            height="38"
            className="rounded-circle border border-2 border-primary-subtle"
          />

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Topbar;