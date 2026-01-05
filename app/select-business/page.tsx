"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import BusinessOverview from "@/components/dashboard/BusinessOverview";

const PlacesAutocomplete = dynamic(
  () => import("@/components/google/PlacesAutocomplete"),
  { ssr: false }
);

export default function SelectBusinessPage() {
  const [place, setPlace] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🔍 QUICK ANALYZE (NO LOGIN)
  const analyze = async () => {
    if (!place || loading) return;
    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/business/analyze?place_id=${place.place_id}`
      );

      if (!res.ok) {
        throw new Error("Analysis failed");
      }

      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      alert("Failed to analyze business. Check backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔐 CONNECT GOOGLE BUSINESS (FIXED & SAFE)
  const connectGoogle = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/google/login`
      );

      if (!res.ok) {
        console.error("Google login failed", res.status);
        return;
      }

      const data = await res.json();

      if (!data.auth_url || typeof data.auth_url !== "string") {
        console.error("Invalid auth_url", data);
        return;
      }

      // ✅ OAuth MUST be full-page redirect
      window.location.href = data.auth_url;
    } catch (err) {
      console.error("Google connect error:", err);
    }
  };

  return (
    <div className="flex items-center justify-center px-6 min-h-screen bg-black text-white">
      {!analysis ? (
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 max-w-lg w-full">
          <h1 className="text-3xl font-bold mb-2">
            Analyze Your Business
          </h1>

          <p className="text-gray-400 mb-6">
            Get a quick audit or connect Google Business for a full AI-powered
            analysis.
          </p>

          {/* 🔍 QUICK ANALYZE */}
          <div className="mb-6">
            <PlacesAutocomplete onSelect={setPlace} onEnter={analyze} />

            <button
              onClick={analyze}
              disabled={!place || loading}
              className="mt-4 w-full bg-gradient-to-r from-blue-500 to-green-500 py-3 rounded-xl text-black font-semibold disabled:opacity-50"
            >
              {loading ? "Analyzing..." : "🔍 Quick Analyze"}
            </button>

            <p className="text-xs text-gray-500 mt-2">
              Limited preview based on public data.
            </p>
          </div>

          {/* DIVIDER */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/20" />
            <span className="text-xs text-gray-400">OR</span>
            <div className="flex-1 h-px bg-white/20" />
          </div>

          {/* 🔐 CONNECT GOOGLE */}
          <button
            onClick={connectGoogle}
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 py-4 rounded-xl text-black font-semibold text-lg hover:scale-105 transition"
          >
            🔐 Connect Google Business (Recommended)
          </button>

          <p className="text-xs text-gray-500 mt-3 text-center">
            Unlock real reviews, SEO insights, post analysis, and AI
            recommendations.
          </p>
        </div>
      ) : (
        <BusinessOverview data={analysis} />
      )}
    </div>
  );
}
