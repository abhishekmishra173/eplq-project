import { XCircle, CheckCircle, Info, X } from "lucide-react";

export default function Alert({ type = "info", message, onClose }) {
  if (!message) return null;

  // Dynamic styling based on the alert type
  const styles = {
    success: "bg-green-50 text-green-800 border-green-200",
    error: "bg-red-50 text-red-800 border-red-200",
    info: "bg-sky-50 text-blue-800 border-blue-200",
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />,
    error: <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />,
  };

  return (
    <div
      className={`flex items-center gap-3 p-4 rounded-xl border shadow-sm transition-all w-full ${styles[type]}`}
    >
      {icons[type]}
      <span className="flex-1 text-sm font-medium">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded-md hover:bg-white/50"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
