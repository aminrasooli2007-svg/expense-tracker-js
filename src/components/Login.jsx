
import { useState } from "react";
import {
  Lock,
  User,
  Wallet,
  Eye,
  EyeOff,
  LogIn,
  Mail,
  UserPlus,
} from "lucide-react";
import { api } from "../lib/api";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !email.trim() ||
      !password ||
      (isRegister &&
        (!firstName.trim() || !lastName.trim()))
    ) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      if (isRegister) {
        await api.auth.register({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          password,
        });
      }

      const response = await api.auth.login({
        email: email.trim(),
        password,
      });

      onLogin(response.data.user);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister((current) => !current);
    setError("");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">
            <Wallet size={25} />
          </div>
          <span>ExpenseFlow</span>
        </div>

        <div className="login-header">
          <h1>
            {isRegister ? "Create account" : "Welcome back"}
          </h1>
          <p>
            {isRegister
              ? "Create your account to get started"
              : "Enter your details to access your account"}
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="login-name-row">
              <div className="login-field">
                <label>First Name</label>
                <div className="login-input">
                  <User size={17} />
                  <input
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
              </div>

              <div className="login-field">
                <label>Last Name</label>
                <div className="login-input">
                  <User size={17} />
                  <input
                    type="text"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="login-field">
            <label>Email</label>
            <div className="login-input">
              <Mail size={17} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="login-field">
            <label>Password</label>
            <div className="login-input">
              <Lock size={17} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {isRegister ? (
              <UserPlus size={18} />
            ) : (
              <LogIn size={18} />
            )}
            {loading
              ? "Please wait..."
              : isRegister
                ? "Create Account"
                : "Login"}
          </button>

          <p className="login-switch">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}{" "}
            <button type="button" onClick={switchMode}>
              {isRegister ? "Login" : "Register"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
