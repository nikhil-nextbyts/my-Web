// Vercel serverless function. Runs on the server, so the secrets never reach the browser.
const TOKEN_URL = "https://accounts.spotify.com/api/token";
const API_URL = "https://api.spotify.com/v1/me/player";

async function getAccessToken() {
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } =
    process.env;
  const basic = Buffer.from(
    `${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`,
  ).toString("base64");

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: SPOTIFY_REFRESH_TOKEN,
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Token refresh failed: ${response.status} ${await response.text()}`,
    );
  }

  return (await response.json()).access_token;
}

const toTrack = (track, isPlaying) => ({
  name: track.name,
  artist: track.artists.map((artist) => artist.name).join(", "),
  album: track.album.name,
  image: track.album.images?.[0]?.url ?? null,
  url: track.external_urls?.spotify ?? null,
  isPlaying,
});

async function getTrack() {
  const headers = { Authorization: `Bearer ${await getAccessToken()}` };

  const current = await fetch(`${API_URL}/currently-playing`, { headers });
  if (!current.ok) throw new Error(`Currently playing: ${current.status}`);

  // 204 means nothing is playing
  if (current.status !== 204) {
    const data = await current.json();
    if (data.is_playing && data.currently_playing_type === "track" && data.item) {
      return toTrack(data.item, true);
    }
  }

  const recent = await fetch(`${API_URL}/recently-played?limit=1`, { headers });
  if (!recent.ok) throw new Error(`Recently played: ${recent.status}`);

  const last = (await recent.json()).items?.[0];
  return last ? toTrack(last.track, false) : null;
}

export default async function handler(req, res) {
  try {
    const track = await getTrack();
    // Vercel caches the answer for 30s, so many visitors don't mean many Spotify calls
    res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=30");
    res.status(200).json({ track });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load Spotify playback" });
  }
}
