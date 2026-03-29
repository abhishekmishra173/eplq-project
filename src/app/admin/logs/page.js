import Sidebar from "@/components/Sidebar";
import { FileText } from "lucide-react";

export default function AdminLogs() {
  return (
    <div className="flex bg-white min-h-[calc(100vh-80px)]">
      <Sidebar />
      <div className="flex-1 p-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-[#d4c48a] bg-clip-text text-transparent mb-8 pb-2 flex items-center gap-3">
            <FileText className="text-blue-600 w-8 h-8" /> System Logs
          </h2>

          <div className="bg-sky-50 p-6 rounded-2xl border border-sky-100 shadow-sm">
            <p className="text-gray-600 font-mono text-sm">
              [INFO] Admin authenticated successfully.
              <br />
              [INFO] Connection established with MongoDB Cloud.
              <br />
              [WARN] No spatial queries executed in the last 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
