import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateLogin } from "../validations/auth/loginValidation";
import { login } from "../api/authApi";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleLogin = async (e) => {
    e.preventDefault();

    const tempErrors = validateLogin({ username, password });
    setErrors(tempErrors);

    if (Object.keys(tempErrors).length !== 0) {
      return;
    }

    try {
      const res = await login({ username, password });

      console.log("LOGIN RESPONSE:", res.data);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/dashboard");
      } else {
        alert("Invalid username or password");
      }
    } catch (err) {
      console.log("FULL ERROR:", err);
      console.log("RESPONSE:", err.response?.data);
      console.log("STATUS:", err.response?.status);

      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center min-vh-100">
      <div className="login-container">
        <div className="card login-card border-0 shadow-lg p-4 p-sm-5">
          
          {/* Mas malinis na HTML/JSX structure */}
        <div className="text-center mb-4">
            <div className="brand-logo-box mb-3 mx-auto d-flex align-items-center justify-content-center shadow-sm">
                <span>PS</span>
            </div>
                <h3 className="fw-bold text-dark mb-1">PayFlow</h3>
                <p className="text-muted small">Modern Payroll & HR Solutions</p>
        </div>

          <form onSubmit={handleLogin} noValidate>
            <div className="mb-3">
              <label className="form-label small fw-semibold text-secondary">Username</label>
              <input
                type="text"
                className={`form-control form-control-lg custom-input ${errors.username ? "is-invalid" : ""}`}
                placeholder="Enter your username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errors.username) {
                    setErrors((prev) => ({ ...prev, username: "" }));
                  }
                }}
              />
              {errors.username && (
                <div className="invalid-feedback align-items-center mt-1">{errors.username}</div>
              )}
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="form-label small fw-semibold text-secondary mb-0">Password</label>
                <a href="#" className="small text-decoration-none text-primary fw-medium">Forgot?</a>
              </div>
              <input
                type="password"
                className={`form-control form-control-lg custom-input ${errors.password ? "is-invalid" : ""}`}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: "" }));
                  }
                }}
              />
              {errors.password && (
                <div className="invalid-feedback align-items-center mt-1">{errors.password}</div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100 fw-semibold shadow-sm login-btn">
              Sign In
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-muted small mb-0">
              &copy; {new Date().getFullYear()} PayFlow. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;