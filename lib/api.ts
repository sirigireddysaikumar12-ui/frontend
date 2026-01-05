const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function analyzeBusiness(name: string, location: string) {
  const url = `${API_BASE}/business/analyze?name=${encodeURIComponent(
    name
  )}&location=${encodeURIComponent(location)}`;

  console.log("Calling backend:", url); // 🔍 debug

  const res = await fetch(url, {
    method: "GET",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Backend error: ${text}`);
  }

  return res.json();
}
