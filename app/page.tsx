import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0B0F1A] via-[#0E1324] to-black text-white flex items-center justify-center px-6">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full bg-white/10 backdrop-blur border border-white/20">
            🚀 AI Digital Marketer
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Meet{" "}
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              DIMA AI
            </span>
            <br />
            Your Growth Partner
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-xl">
            DIMA AI analyzes your business, fixes what’s missing, runs campaigns,
            and grows your revenue — like a senior digital marketer, but faster.
          </p>

          <div className="flex gap-4">
            <Link
              href="/select-business"
              className="bg-gradient-to-r from-blue-500 to-green-500 px-6 py-3 rounded-xl font-semibold text-black hover:scale-105 transition"
            >
              Start with DIMA AI
            </Link>

            <button className="px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition">
              Watch Demo
            </button>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-green-500/20 blur-3xl rounded-full" />

          <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-semibold mb-4">
              Business Health Snapshot
            </h3>

            <div className="space-y-4">
              <Stat label="Profile Score" value="72%" />
              <Stat label="Missing Optimizations" value="5" />
              <Stat label="Growth Potential" value="High" />
            </div>

            <div className="mt-6 text-sm text-gray-300">
              DIMA AI automatically finds gaps and creates a growth plan in
              minutes.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center bg-black/30 rounded-lg p-3">
      <span className="text-gray-400">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
