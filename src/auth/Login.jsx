import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

/** A form that allows users to log into an existing account. */
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [err, setErr] = useState(null); // shorter variable name
  
  const handleLogin = async (formData) => {
    setErr(null);

    const username = formData.get("username");
    const password = formData.get("password");
    
    console.log("Login attempt for:", username);
    
    try {
      await login({ username, password });
      console.log("Login successful!");
      navigate("/activities");
    } catch (e) {
      console.log("Login error:", e.message);
      setErr(e.message);
    }
  };

  return (
    <>
      <h1>Log in to your account</h1>
      <form action={handleLogin}>
        <label>
          Username
          <input type="text" name="username" required />
        </label>

        <label>
          Password
          <input type="password" name="password" required />
        </label>

        <button>Login</button>
        {err && <p style={{ color: "red" }}>{err}</p>}
      </form>
      <Link to="/register">Need an account? Register here.</Link>
    </>
  );
}
