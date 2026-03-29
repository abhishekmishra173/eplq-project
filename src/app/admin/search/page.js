"use client";
import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { Database, Server, Activity, Lock, ActivitySquare } from "lucide-react";

export default function AdminCloudDashboard() {
  const [encryptedData, setEncryptedData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch real encrypted data from MongoDB on mount
  useEffect(() => {
    const fetchSecureData = async () => {
      try {
        const res = await fetch("/api/admin/search");
        const json = await res.json();

        if (json.success) {
          setEncryptedData(json.data);
          
        }
      } catch (error) {
        console.error("Failed to fetch cloud data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSecureData();
  }, []);

  return (
    <div className="flex bg-white min-h-[calc(100vh-80px)] font-sans">
      <Sidebar />

      <div className="flex-1 p-10 bg-gray-50/50">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-end mb-8 border-b pb-4">
            <div>
              <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-gray-600 bg-clip-text text-transparent flex items-center gap-3 mb-2">
                <Server className="text-blue-600 w-8 h-8" /> Cloud Server Node
              </h2>
              <p className="text-gray-500 font-medium text-sm">
                Managing outsourced encrypted data & processing inner-product
                range queries.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-green-600 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
              <Activity className="w-4 h-4 animate-pulse" /> System Online
            </div>
          </div>

          {/* Cloud Performance Metrics (Based on EPLQ Paper) */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <div className="text-gray-500 text-xs font-bold uppercase mb-2 flex items-center gap-2">
                <Database className="w-4 h-4" /> Total Encrypted POIs
              </div>
              <div className="text-3xl font-extrabold text-gray-800">1,429</div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <div className="text-gray-500 text-xs font-bold uppercase mb-2 flex items-center gap-2">
                <ActivitySquare className="w-4 h-4" /> Avg. Query Processing
                Time
              </div>
              <div className="text-3xl font-extrabold text-gray-800">
                2.4 <span className="text-lg text-gray-400">sec</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">
                Commodity workstation simulation
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <div className="text-gray-500 text-xs font-bold uppercase mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Privacy Status
              </div>
              <div className="text-lg font-bold text-blue-600 mt-1">
                Zero-Knowledge Maintained
              </div>
              <p className="text-[10px] text-gray-400 mt-1">
                Plaintext coordinates are inaccessible.
              </p>
            </div>
          </div>

          {/* Encrypted Datastore View */}
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-gray-400" /> Outsourced Encrypted
            Datastore
          </h3>

          <div className="bg-white rounded-2xl border border-sky-100 shadow-sm overflow-hidden">
            <div className="grid grid-cols-4 bg-sky-50 p-4 border-b border-sky-100 text-xs font-bold text-gray-500 uppercase">
              <div>Document ID</div>
              <div>Tree Index Tag</div>
              <div>Ciphertext (Lat)</div>
              <div>Ciphertext (Lng)</div>
            </div>

            <div className="divide-y divide-gray-50">
              {loading ? (
                <div className="p-10 text-center text-gray-400 font-medium animate-pulse">
                  Connecting to secure datastore...
                </div>
              ) : (
                encryptedData.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-4 p-4 text-sm items-center hover:bg-gray-50 transition-colors"
                  >
                    <div className="font-mono text-gray-600">{item.id}</div>
                    <div>
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">
                        {item.tag}
                      </span>
                    </div>
                    <div className="font-mono text-gray-400 truncate pr-4">
                      {item.cipherLat}
                    </div>
                    <div className="font-mono text-gray-400 truncate pr-4">
                      {item.cipherLng}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800 flex items-start gap-3">
            <Lock className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p>
              <strong>Privacy Enforcement:</strong> As the Cloud Administrator,
              you can monitor server load and view outsourced data records.
              However, due to predicate-only encryption, actual POI names and
              exact geographic coordinates cannot be decrypted without the
              user's secret token.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
