import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/axios";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      };

      if (!payload.name || !payload.email || !payload.password) {
        setError("All fields are required");
        setLoading(false);
        return;
      }

      await api.post("/auth/register", payload);
      navigate("/login");

    } catch (err) {
      const data = err.response?.data;

      let msg = "Registration failed";

      if (typeof data?.detail === "string") {
        msg = data.detail;
      } else if (Array.isArray(data?.detail)) {
        msg = data.detail.map((e) => e.msg).join(", ");
      }

      setError(msg);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Left Branding Panel */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-600 to-blue-700 text-white items-center justify-center p-10">
        <div>
          <h1 className="text-4xl font-bold mb-4">Task Manager</h1>
          <p className="text-blue-100 text-sm leading-relaxed max-w-sm">
            Create an account and start organizing your tasks efficiently with a clean workflow system.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-50 p-6">

        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-gray-100">

          {/* Header */}
          <h2 className="text-2xl font-bold text-center text-gray-800">
            Create Account
          </h2>
          <p className="text-sm text-center text-gray-500 mt-1 mb-6">
            Start managing your tasks in seconds
          </p>

          {/* Error */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-2 rounded mb-4">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="name"
              type="text"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium
                         hover:bg-blue-700 active:scale-[0.98]
                         transition-all duration-150 disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-sm text-center mt-5 text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium hover:underline">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;