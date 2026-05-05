import { useEffect, useState, useCallback } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import Loader from "../components/Loader";
import api from "../services/axios";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Fetch tasks (reusable)
  const fetchTasks = useCallback(async () => {
    try {
      setError("");
      setLoading(true);

      const res = await api.get("/tasks/");
      setTasks(res.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to load tasks."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Initial load
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // ✅ Manual refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  };

  // ✅ Delete task
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this task?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);

      // Optimistic UI update
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert(
        err.response?.data?.detail || "Failed to delete task."
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-6 bg-gray-100">

          {/* ✅ Header Section */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-700">
              My Tasks
            </h2>

            <button
              onClick={handleRefresh}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {/* ✅ Loading State */}
          {loading && (
            <div className="flex justify-center">
              <Loader />
            </div>
          )}

          {/* ✅ Error State */}
          {!loading && error && (
            <div className="bg-red-100 text-red-600 p-3 rounded mb-4 flex justify-between items-center">
              <span>{error}</span>
              <button
                onClick={fetchTasks}
                className="text-sm underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* ✅ Empty State */}
          {!loading && !error && tasks.length === 0 && (
            <div className="text-center text-gray-500 mt-10">
              <p className="mb-2">No tasks yet</p>
              <p className="text-sm">
                Create your first task to get started 🚀
              </p>
            </div>
          )}

          {/* ✅ Task Grid */}
          {!loading && !error && tasks.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;