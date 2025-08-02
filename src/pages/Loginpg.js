import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Loginpg = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [store, setStore] = useState(() => {
        const users = localStorage.getItem("users");
        return users ? JSON.parse(users) : [];
    });
    const [form, setForm] = useState({ username: "", password: "", role: "user" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const loggedInUser = localStorage.getItem("loggedInUser");
        if (loggedInUser) {
            navigate("/");
        }
    }, [navigate]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const handleRegister = (e) => {
        e.preventDefault();
        const { username, password, role } = form;
        if (!username || !password || !role) {
            setError("Please fill all fields.");
            return;
        }
        if (store.find((u) => u.username === username)) {
            setError("Username already exists.");
            return;
        }
        const newStore = [...store, { username, password, role }];
        setStore(newStore);
        localStorage.setItem("users", JSON.stringify(newStore));
        setError("Registration successful! Please login.");
        setIsRegister(false);
        setForm({ username: "", password: "", role: "user" });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const { username, password } = form;
        const user = store.find(
            (u) => u.username === username && u.password === password
        );
        if (user) {
            localStorage.setItem("loggedInUser", username);
            localStorage.setItem("role", user.role);
            navigate("/");
        } else {
            setError("Invalid credentials.");
        }
    };

    return (
        <div style={{
            backgroundImage: "url('https://tse3.mm.bing.net/th/id/OIP.2nQH-8Nlp4-arbWtJAm6tAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <div style={{
                maxWidth: 400,
                width: "100%",
                background: "rgba(255, 255, 255, 0.95)",
                padding: 30,
                borderRadius: 10,
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
            }}>
                <h2 style={{ textAlign: "center", marginBottom: 20 }}>
                    {isRegister ? "Register" : "Login"}
                </h2>
                <form onSubmit={isRegister ? handleRegister : handleLogin}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                    {isRegister && (
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            style={inputStyle}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    )}
                    {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}
                    <button type="submit" style={buttonStyle}>
                        {isRegister ? "Register" : "Login"}
                    </button>
                </form>
                <div style={{ marginTop: 15, textAlign: "center" }}>
                    {isRegister ? (
                        <>
                            Already have an account?{" "}
                            <button
                                onClick={() => { setIsRegister(false); setError(""); }}
                                style={linkStyle}
                            >
                                Login
                            </button>
                        </>
                    ) : (
                        <>
                            Don't have an account?{" "}
                            <button
                                onClick={() => { setIsRegister(true); setError(""); }}
                                style={linkStyle}
                            >
                                Register
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const inputStyle = {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 5,
    border: "1px solid #ccc",
    fontSize: 16
};

const buttonStyle = {
    width: "100%",
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    fontSize: 16,
    cursor: "pointer"
};

const linkStyle = {
    color: "#007bff",
    background: "none",
    border: "none",
    cursor: "pointer",
    textDecoration: "underline",
    fontSize: 14
};

export default Loginpg;
