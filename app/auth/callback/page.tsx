"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function GoogleAuthCallbackPage() {
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    const accessToken = params.get("access_token");

    if (!accessToken) {
      console.error("Missing access token");
      return;
    }

    // ✅ Store token securely (MVP)
    localStorage.setItem("access_token", accessToken);

    // ✅ Redirect to dashboard
    router.replace("/dashboard");
  }, [params, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <p className="text-gray-400 text-lg">
        Connecting Google Business… Please wait
      </p>
    </div>
  );
}
