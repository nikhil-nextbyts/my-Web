import { useState, useEffect } from "react";

// Public, tokenless API that mirrors GitHub's own contribution calendar
// data — built specifically for cases like this. Returns pre-bucketed
// levels (0-4) matching GitHub's own intensity scale, so we don't have to
// compute our own thresholds.
export function useGithubContributions(username, year= "last") {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Error: ${response.status} - ${response.statusText}`);
        }

        const json = await response.json();
        setData(json);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [username, year]);

  return { data, loading, error };
}
