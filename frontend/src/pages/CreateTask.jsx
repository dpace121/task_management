import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TaskForm from "../components/TaskForm";
import api from "../services/axios";

const CreateTask = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
    due_date: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // ✅ clean payload (prevents 422 error)
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status || "pending",
        due_date: form.due_date || null,
      };

      // ⚠️ IMPORTANT: backend route is /tasks/
      await api.post("/tasks/", payload);

      // ✅ Option 1: stay on page (reset form)
      setForm({
        title: "",
        description: "",
        status: "pending",
        due_date: "",
      });

      // OR Option 2 (uncomment if you want redirect)
      navigate("/dashboard");

    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        "Failed to create task.";

      setError(msg);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-6 bg-gray-100">

          <div className="bg-white p-6 rounded shadow max-w-lg mx-auto">

            <h2 className="text-xl font-bold mb-4 text-gray-700">
              Create Task
            </h2>

            {error && (
              <p className="text-red-500 text-sm mb-4">
                {error}
              </p>
            )}

            <TaskForm
              form={form}
              onChange={handleChange}
              onSubmit={handleSubmit}
              loading={loading}
              submitLabel={loading ? "Creating..." : "Create Task"}
            />

          </div>

        </main>
      </div>
    </div>
  );
};

export default CreateTask;