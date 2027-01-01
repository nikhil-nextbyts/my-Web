const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;

export const getSpotifyAccessToken = async () => {
  const accessToken = sessionStorage.getItem("spotify_access_token");
  const refreshToken = sessionStorage.getItem("spotify_refresh_token");
  const expiresAt = Number(sessionStorage.getItem("spotify_expires_at"));

  if (!refreshToken) {
    throw new Error("Spotify login required");
  }

  // Reuse the current token if it has more than 60 seconds left
  if (accessToken && Date.now() < expiresAt - 60000) {
    return accessToken;
  }

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: CLIENT_ID,
  });

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!response.ok) {
    throw new Error("Spotify token refresh failed");
  }

  const data = await response.json();

  sessionStorage.setItem("spotify_access_token", data.access_token);

  if (data.refresh_token) {
    sessionStorage.setItem("spotify_refresh_token", data.refresh_token);
  }

  sessionStorage.setItem(
    "spotify_expires_at",
    String(Date.now() + data.expires_in * 1000),
  );

  return data.access_token;
};

export const getCurrentlyPlaying = async () => {
  const token = await getSpotifyAccessToken();

  const response = await fetch(
    "https://api.spotify.com/v1/me/player/currently-playing",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (response.status === 204) {
    return null;
  }

  if (response.status === 401) {
    sessionStorage.removeItem("spotify_access_token");
    sessionStorage.removeItem("spotify_expires_at");
    throw new Error("Spotify session expired. Please log in again.");
  }

  if (!response.ok) {
    throw new Error(`Spotify API error: ${response.status}`);
  }

  const data = await response.json();

  if (!data.item || data.currently_playing_type !== "track") {
    return null;
  }

  return {
    name: data.item.name,
    artist: data.item.artists.map((artist) => artist.name).join(", "),
    album: data.item.album.name,
    image: data.item.album.images?.[0]?.url || null,
    url: data.item.external_urls?.spotify,
    isPlaying: data.is_playing,
    progress: data.progress_ms,
    duration: data.item.duration_ms,
  };
};
