"use client";
import { motion } from "framer-motion";
import { Shield, Search, Upload } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-8 bg-white font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full bg-sky-50 rounded-[2rem] p-12 shadow-2xl border border-sky-100"
      >
        <div className="flex flex-col items-center text-center mb-14">
          <div className="bg-white p-4 rounded-full shadow-md mb-6">
            <Shield className="w-14 h-14 text-blue-600" />
          </div>

          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-700 via-blue-500 to-[#d4c48a] bg-clip-text text-transparent mb-6 pb-2">
            EPLQ Secure Portal
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
            Efficient Privacy-Preserving Location-Based Query platform. Manage
            and search spatial data securely using predicate-only encryption.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* User Module Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              <Upload className="text-blue-500 w-6 h-6" /> User Module
            </h2>
            <p className="text-gray-500 mb-8 flex-grow">
              Register and securely upload your encrypted spatial Point of
              Interest (POI) data.
            </p>
            {/* Redirects to Login First */}
            <Link href="/auth/login" className="w-full block">
              <button className="w-full py-4 bg-[#F5F5DC] text-gray-800 font-bold rounded-xl hover:bg-[#e8e8c8] hover:scale-[1.02] transition-all duration-200 cursor-pointer shadow-sm">
                Access User Portal
              </button>
            </Link>
          </div>

          {/* Admin Module Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              <Search className="text-blue-500 w-6 h-6" /> Admin Module
            </h2>
            <p className="text-gray-500 mb-8 flex-grow">
              Authenticate to perform spatial range queries on outsourced
              encrypted data.
            </p>
            {/* Redirects to Login First */}
            <Link href="/auth/login" className="w-full block">
              <button className="w-full py-4 bg-[#F5F5DC] text-gray-800 font-bold rounded-xl hover:bg-[#e8e8c8] hover:scale-[1.02] transition-all duration-200 cursor-pointer shadow-sm">
                Access Admin Portal
              </button>
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
