import { useNavigate } from "react-router-dom";

const TaskCard = ({ task, onDelete }) => {
  const navigate = useNavigate();

  const STATUS_STYLES = {
    pending: "bg-yellow-100 text-yellow-700",
    in_progress: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString();

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-200">

      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900 text-lg leading-tight">
          {task.title}
        </h3>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${STATUS_STYLES[task.status]}`}
        >
          {task.status.replace("_", " ")}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 line-clamp-2">
        {task.description || "No description"}
      </p>

      {/* Due Date */}
      {task.due_date && (
        <p className="text-xs text-gray-500 mt-2">
          Due: {formatDate(task.due_date)}
        </p>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4">

        {/* Edit Button */}
        <button
          onClick={() => navigate(`/tasks/edit/${task.id}`)}
          className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm font-medium 
                     hover:bg-blue-600 active:scale-95 transition-all duration-150"
        >
          Edit
        </button>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(task.id)}
          className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm font-medium 
                     hover:bg-red-600 active:scale-95 transition-all duration-150"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;