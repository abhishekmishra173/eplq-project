import Link from "next/link";
import {
  ShieldCheck,
  MapPin,
  Database,
  Server,
  Zap,
  Cpu,
  Lock,
} from "lucide-react";

// Custom inline SVG for the GitHub icon since it was removed from Lucide v1
const GithubIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function LandingPage() {
  // High-level tech specs based on EPLQ paper/build
  const specs = [
    {
      icon: Lock,
      title: "Standard",
      value: "AES-256-CBC",
      desc: "Symmetric key, predicate-only simulation.",
    },
    {
      icon: Zap,
      title: "Query Latency",
      value: "~0.9s",
      desc: "Mobile client query generation metric.",
    },
    {
      icon: Database,
      title: "Core DB",
      value: "MongoDB Atlas",
      desc: "Outsourced encrypted NoSQL datastore.",
    },
    {
      icon: Cpu,
      title: "Framework",
      value: "Next.js",
      desc: "App Router with Serverless Edge logic.",
    },
  ];

  // EPLQ Flowchart Steps
  const steps = [
    {
      icon: MapPin,
      title: "1. Client Encryption",
      desc: "Mobile client encrypts POI data (Lat, Lng, Name) locally using a 32-byte key.",
    },
    {
      icon: Server,
      title: "2. Zero-Knowledge Cloud",
      desc: "Server node receives Tree Index Tags and Ciphertexts but cannot read plaintext coordinates.",
    },
    {
      icon: ShieldCheck,
      title: "3. Spatial Query",
      desc: "Users search circular ranges. Cloud executes math without knowing user position.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-sky-50/50 py-24 px-6 border-b border-sky-100/50 pt-32">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 bg-white text-blue-600 text-xs font-bold rounded-full border border-blue-100 shadow-sm mb-6">
            Privacy-Preserving Location-Based Services
          </span>

          <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-700 to-[#d4c48a] bg-clip-text text-transparent mb-6 pb-2 leading-tight">
            Execute Spatial Queries.
            <br />
            Maintain Absolute Privacy.
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            EPLQ provides an efficient, zero-knowledge solution for spatial
            range queries. Search for Points of Interest (POIs) on outsourced
            encrypted data without exposing your current coordinates to the
            cloud.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/user/upload"
              className="w-full sm:w-auto px-10 py-5 bg-[#F5F5DC] font-bold rounded-xl text-gray-800 hover:bg-[#e8e8c8] hover:scale-[1.02] transition-all cursor-pointer shadow-sm text-lg flex items-center gap-3"
            >
              <MapPin className="w-6 h-6" />
              Access User Portal
            </Link>
            <Link
              href="/admin/search"
              className="w-full sm:w-auto px-10 py-5 bg-white font-bold rounded-xl text-blue-700 hover:shadow-md border border-gray-100 transition-all cursor-pointer text-lg flex items-center gap-3"
            >
              <Server className="w-6 h-6" />
              Cloud Admin Console
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-extrabold text-gray-900 text-center mb-16 tracking-tight">
            The EPLQ Architecture
          </h3>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Visual connector lines for desktop */}
            <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-sky-100 -translate-y-1/2 z-0"></div>

            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-sky-50 p-8 rounded-3xl border border-sky-100 shadow-sm flex flex-col items-center text-center relative z-10 hover:border-blue-200 transition-all group"
                >
                  <div className="bg-white p-4 rounded-full shadow-sm mb-6 border border-gray-100 group-hover:scale-110 transition-transform">
                    <Icon className="w-10 h-10 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-3">
                    {step.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Specs Grid */}
      <section className="py-24 px-6 bg-gray-50/50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Platform Specifications
            </h3>
            <p className="text-gray-500 mt-4">
              Core technology and performance metrics supporting the EPLQ
              security model.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {specs.map((spec, idx) => {
              const Icon = spec.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div>
                    <div className="text-gray-500 text-xs font-bold uppercase mb-3 flex items-center gap-2">
                      <Icon className="w-4 h-4 text-blue-500" /> {spec.title}
                    </div>
                    <div className="text-3xl font-extrabold text-gray-900 tracking-tight">
                      {spec.value}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-3 border-t pt-3">
                    {spec.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="py-12 px-6 bg-white border-t border-gray-100 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500 font-medium">
            Developed by Abhishek Mishra | EPLQ Implementation | 2026
          </p>
          <Link
            href="https://github.com/abhishekmishra173/eplq-project"
            target="_blank"
            className="flex items-center gap-2 text-sm text-blue-600 font-semibold hover:underline"
          >
            <GithubIcon className="w-5 h-5" /> View on GitHub
          </Link>
        </div>
      </footer>
    </div>
  );
}
