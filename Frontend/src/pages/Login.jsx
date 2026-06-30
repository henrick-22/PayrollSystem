import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    username,
                    password
                }
            );

            

            console.log("LOGIN RESPONSE:", res.data);

            if (res.data.success) {
                localStorage.setItem("token", res.data.token);
                
                localStorage.setItem(
                    "user",
                    JSON.stringify(res.data.user)
                );
                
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

        <div className="container">

            <div className="row justify-content-center align-items-center min-vh-100">

                <div className="col-md-4">

                    <div className="card shadow p-4">

                        <h3 className="text-center mb-4">
                            Payroll System
                        </h3>

                        <form onSubmit={handleLogin}>

                            <input
                                className="form-control mb-3"
                                placeholder="Username"
                                value={username}
                                onChange={(e)=>setUsername(e.target.value)}
                            />

                            <input
                                type="password"
                                className="form-control mb-3"
                                placeholder="Password"
                                value={password}
                                onChange={(e)=>setPassword(e.target.value)}
                            />

                            <button
                                className="btn btn-primary w-100"
                            >
                                Login
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;