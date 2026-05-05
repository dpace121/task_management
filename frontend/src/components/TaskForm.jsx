const TaskForm = ({ form, onChange, onSubmit, loading, submitLabel = "Save Task" }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      {/* Title Field */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Task Title <span className="text-red-500">*</span>
        </label>
        <input
          name="title"
          type="text"
          placeholder="Enter a clear, actionable task title..."
          value={form.title || ""}
          onChange={onChange}
          required
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white text-lg placeholder-gray-400"
          autoComplete="off"
        />
      </div>

      {/* Description Field */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Description
        </label>
        <textarea
          name="description"
          placeholder="Add details, context, or subtasks..."
          value={form.description || ""}
          onChange={onChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-vertical focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white placeholder-gray-400"
        />
      </div>

      {/* Status Field */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Status
        </label>
        <select
          name="status"
          value={form.status || "pending"}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50 appearance-none cursor-pointer"
        >
          <option value="pending">⏳ Pending</option>
          <option value="in_progress">⚡ In Progress</option>
          <option value="completed">✅ Completed</option>
        </select>
      </div>

      {/* Due Date Field */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Due Date (Optional)
        </label>
        <input
          name="due_date"
          type="date"
          value={form.due_date || ""}
          onChange={onChange}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-4 px-6 rounded-xl text-lg font-semibold transition-all duration-200 shadow-lg transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-500/20 ${
          loading
            ? "bg-gray-400 cursor-not-allowed shadow-none"
            : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-blue-500/25"
        }`}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Saving...
          </span>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
};

TaskForm.defaultProps = {
  submitLabel: "Save Task",
};

export default TaskForm;