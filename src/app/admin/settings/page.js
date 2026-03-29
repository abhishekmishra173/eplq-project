"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Settings, Key, Copy, CheckCircle } from "lucide-react";
import Alert from "@/components/Alert";

export default function AdminSettings() {
  const [newKey, setNewKey] = useState("");
  const [copied, setCopied] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });

  // Generates a secure, random 32-character hex string
  const handleGenerateKey = () => {
    const array = new Uint8Array(16);
    window.crypto.getRandomValues(array);
    const key = Array.from(array, (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");

    setNewKey(key);
    setCopied(false);
    setAlert({
      show: true,
      type: "info",
      message:
        "New 32-byte key generated. Please copy it to your environment variables.",
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(newKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="flex bg-white min-h-[calc(100vh-80px)]">
      <Sidebar />
      <div className="flex-1 p-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-[#d4c48a] bg-clip-text text-transparent mb-8 pb-2 flex items-center gap-3">
            <Settings className="text-blue-600 w-8 h-8" /> Platform Settings
          </h2>

          {alert.show && (
            <div className="mb-6">
              <Alert
                type={alert.type}
                message={alert.message}
                onClose={() => setAlert({ ...alert, show: false })}
              />
            </div>
          )}

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-sky-50 rounded-full text-blue-600">
                <Key className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  Encryption Configuration
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Manage the AES-256-CBC master key used for predicate-only
                  encryption.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl mb-6">
              <p className="text-sm text-gray-600 mb-4">
                <strong>Warning:</strong> Rotating the key will prevent
                decryption of previously uploaded data unless a key-migration
                script is run.
              </p>

              <button
                onClick={handleGenerateKey}
                className="px-6 py-3 bg-[#F5F5DC] text-gray-800 font-bold rounded-xl hover:bg-[#e8e8c8] transition-all shadow-sm"
              >
                Generate New Master Key
              </button>
            </div>

            {/* Hidden until a key is generated */}
            {newKey && (
              <div className="mt-6 p-6 bg-sky-50 border border-sky-100 rounded-xl animate-fade-in">
                <h4 className="font-bold text-gray-800 mb-2">
                  Next Steps for Admin:
                </h4>
                <ol className="list-decimal list-inside text-sm text-gray-600 space-y-2 mb-4">
                  <li>Copy the secure key below.</li>
                  <li>
                    Open your{" "}
                    <code className="bg-white px-2 py-1 rounded border">
                      .env.local
                    </code>{" "}
                    file.
                  </li>
                  <li>
                    Update the value:{" "}
                    <code className="bg-white px-2 py-1 rounded border">
                      ENCRYPTION_KEY={newKey}
                    </code>
                  </li>
                  <li>Restart your Next.js server to apply changes.</li>
                </ol>

                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    readOnly
                    value={newKey}
                    className="flex-1 p-3 bg-white border border-gray-200 rounded-lg font-mono text-sm text-gray-700 outline-none"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-semibold"
                  >
                    {copied ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                    {copied ? "Copied!" : "Copy Key"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
