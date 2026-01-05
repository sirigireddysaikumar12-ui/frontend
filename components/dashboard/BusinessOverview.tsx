"use client";

type Issue = {
  issue: string;
  why: string;
  fix: string;
  current: string | number;
  ideal: string;
};

type Pillar = {
  pillar: string;
  score: number;
  stats?: {
    photos?: number;
    reviews?: number;
    rating?: number;
    website?: boolean;
    posts?: boolean;
  };
  issues: Issue[];
};

type BusinessOverviewProps = {
  data?: {
    business?: {
      name?: string;
      location?: string;
      industry?: string;
      services?: string[];
    };
    overall_score?: number;
    verdict?: string;
    pillars?: Pillar[];
  };
};

export default function BusinessOverview({ data }: BusinessOverviewProps) {
  /* ================= SAFETY GUARD ================= */
  if (!data || !data.business || !data.pillars) {
    return (
      <div className="max-w-5xl w-full bg-white/10 rounded-2xl p-8 text-white">
        <p className="text-gray-400">Loading business overview…</p>
      </div>
    );
  }

  const {
    business,
    overall_score = 0,
    verdict = "",
    pillars,
  } = data;

  const services = business.services ?? [];

  return (
    <div className="max-w-5xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 text-white">
      {/* ================= HEADER ================= */}
      <h2 className="text-3xl font-bold mb-1">
        {business.name || "Business"}
      </h2>

      <p className="text-gray-400">
        {business.location || ""}
      </p>

      <p className="text-sm text-blue-400 mt-2">
        Business Category: {business.industry || "—"}
      </p>

      {/* ================= SERVICES ================= */}
      {services.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 mb-6">
          {services.map((service, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30"
            >
              {service}
            </span>
          ))}
        </div>
      )}

      {/* ================= SCORE ================= */}
      <div className="flex items-center gap-6 mb-10">
        <div className="text-6xl font-extrabold text-green-400">
          {overall_score}%
        </div>
        <div>
          <p className="text-gray-300 text-lg">
            Overall Digital Health Score
          </p>
          <p className="text-sm text-gray-500">
            {verdict}
          </p>
        </div>
      </div>

      {/* ================= PILLARS ================= */}
      <div className="space-y-8">
        {pillars.map((pillar, i) => (
          <div
            key={i}
            className="bg-black/30 rounded-xl p-6 border border-white/10"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold">
                {pillar.pillar}
              </h3>
              <span className="text-sm font-semibold text-green-400">
                {pillar.score}%
              </span>
            </div>

            {pillar.stats && (
              <div className="text-sm text-gray-400 mb-4">
                Photos:{" "}
                <span className="text-white">{pillar.stats.photos ?? "—"}</span>{" "}
                • Reviews:{" "}
                <span className="text-white">{pillar.stats.reviews ?? "—"}</span>{" "}
                • Rating:{" "}
                <span className="text-white">{pillar.stats.rating ?? "—"}</span>{" "}
                • Website:{" "}
                <span className="text-white">
                  {pillar.stats.website ? "Yes" : "No"}
                </span>{" "}
                • Posts:{" "}
                <span className="text-white">
                  {pillar.stats.posts ? "Active" : "Inactive"}
                </span>
              </div>
            )}

            {pillar.issues.length === 0 ? (
              <p className="text-green-400 text-sm">
                ✔ This area is well optimized
              </p>
            ) : (
              <div className="space-y-4">
                {pillar.issues.map((issue, idx) => (
                  <div key={idx} className="bg-black/40 p-4 rounded-lg">
                    <p className="font-semibold text-red-400">
                      ⚠ {issue.issue}
                    </p>

                    <p className="text-sm text-gray-300 mt-1">
                      <strong>Current:</strong> {issue.current} |{" "}
                      <strong>Ideal:</strong> {issue.ideal}
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      {issue.why}
                    </p>

                    <p className="text-sm text-green-400 mt-1">
                      <strong>DIMA AI Fix:</strong> {issue.fix}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ================= CTA ================= */}
      <div className="mt-10">
        <button
          onClick={async () => {
            try {
              const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/google/login`
              );

              if (!res.ok) {
                console.error("Google login failed", res.status);
                return;
              }

              const result = await res.json();

              if (!result.auth_url) {
                console.error("Missing auth_url", result);
                return;
              }

              // ✅ REQUIRED for OAuth
              window.location.href = result.auth_url;
            } catch (err) {
              console.error("Google OAuth error:", err);
            }
          }}
          className="w-full bg-gradient-to-r from-blue-500 to-green-500 py-4 rounded-xl text-black font-semibold text-lg"
        >
          🔐 Connect Google Business
        </button>

        <p className="text-xs text-gray-400 mt-3 text-center">
          DIMA AI needs Google Business access to optimize your profile,
          rewrite SEO descriptions, publish posts, and manage reviews.
        </p>
      </div>
    </div>
  );
}
