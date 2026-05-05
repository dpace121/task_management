import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TaskForm from "../components/TaskForm";
import Loader from "../components/Loader";
import api from "../services/axios";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", status: "pending", due_date: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await api.get(`/tasks/${id}`);
        setForm(res.data);
      } catch {
        setError("Failed to load task.");
      } finally {
        setFetching(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/tasks/${id}`, form);
      navigate("/dashboard");
    } catch {
      setError("Failed to update task.");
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
            <h2 className="text-xl font-bold mb-4 text-gray-700">Edit Task</h2>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            {fetching ? <Loader /> : (
              <TaskForm
                form={form}
                onChange={handleChange}
                onSubmit={handleSubmit}
                loading={loading}
                submitLabel="Update Task"
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default EditTask;