import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

/** A form that allows users to register for a new account */
export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);
  // const [loading, setLoading] = useState(false); // might need this later

  const tryRegister = async (formData) => {
    setError(null);

    const username = formData.get("username");
    const password = formData.get("password");
    
    // Basic validation
    if (!username || !password) {
      setError("Please fill in all fields");
      return;
    }
    
    try {
      console.log("Attempting to register user:", username);
      await register({ username, password });
      navigate("/activities");
    } catch (e) {
      console.error("Registration failed:", e);
      setError(e.message);
    }
  };

  return (
    <div>
      <h1>Register for an account</h1>
      <form action={tryRegister}>
        <label>
          Username
          <input type="text" name="username" required />
        </label>
        <br />
        <label>
          Password
          <input type="password" name="password" required />
        </label>
        <br />
        <button>Register</button>
        {error && <p style={{color: 'red'}}>{error}</p>}
      </form>
      <br />
      <Link to="/login">
        Already have an account? Log in here.
      </Link>
    </div>
  );
}
