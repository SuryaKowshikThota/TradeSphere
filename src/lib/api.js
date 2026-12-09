"use client";
import { useCallback, useEffect, useState } from "react";

// Send JSON to an API route and return { ok, data }.
export async function postJson(url, body = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, data };
}

// Load data from an API route. Call reload() to load it again.
export function useApi(url) {
  const [data, setData] = useState(null);
  const reload = useCallback(async () => {
    const res = await fetch(url, { cache: "no-store" });
    if (res.ok) setData(await res.json());
  }, [url]);
  useEffect(() => { reload(); }, [reload]);
  return { data, reload };
}
