import { useState, useEffect } from "react";

// TEMPORARY: calling WakaTime directly from the browser means your API key
// ships in the JS bundle and is visible in the Network tab. Fine for local
// dev, but swap BASE_URL below to your own backend route (e.g. "/api/wakatime")
// before this goes live on a real deployed portfolio — see wakatime-proxy.js
// for the Express route to pair it with. Once you do, drop the `apiKey`
// param entirely, since the backend will hold the key instead.
const BASE_URL = "https://wakatime.com";

export function useWakaTime(endpoint, apiKey) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!apiKey) {
      setLoading(false);
      setError("Missing WakaTime API key");
      return;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const encodedKey = btoa(apiKey);
        const path = endpoint.replace(/^\//, "");

        const response = await fetch(`${BASE_URL}/${path}`, {
          method: "GET",
          headers: {
            Authorization: `Basic ${encodedKey}`,
            "Content-Type": "application/json",
          },
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Error: ${response.status} - ${response.statusText}`);
        }

        const json = await response.json();
        setData(json.data);
      } catch (err) {
        if (err.name === "AbortError") return; // request was cancelled, not a real error
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [endpoint, apiKey]);

  return { data, loading, error };
}
