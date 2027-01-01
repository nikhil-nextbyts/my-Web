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

const getTrackDetails = (track) => ({
  name: track.name,
  artist: track.artists.map((artist) => artist.name).join(", "),
  album: track.album.name,
  image: track.album.images?.[0]?.url || null,
  url: track.external_urls?.spotify,
});

export const getCurrentlyPlaying = async () => {
  const token = await getSpotifyAccessToken();

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const response = await fetch(
    "https://api.spotify.com/v1/me/player/currently-playing",
    { headers },
  );

  if (response.status === 401) {
    sessionStorage.removeItem("spotify_access_token");
    sessionStorage.removeItem("spotify_expires_at");
    throw new Error("Spotify session expired. Please log in again.");
  }

  if (!response.ok && response.status !== 204) {
    throw new Error(`Spotify API error: ${response.status}`);
  }

  if (!response.ok) {
    throw new Error(`Spotify API error: ${response.status}`);
  }

  if (response.status === 200) {
    const data = await response.json();

    if (
      data.item &&
      data.currently_playing_type === "track" &&
      data.is_playing
    ) {
      return {
        ...getTrackDetails(data.item),
        isPlaying: true,
      };
    }
  }

  // No active playback: get the most recently played song
  const recentResponse = await fetch(
    "https://api.spotify.com/v1/me/player/recently-played?limit=1",
    { headers },
  );

   if (recentResponse.status === 401) {
     sessionStorage.removeItem("spotify_access_token");
     sessionStorage.removeItem("spotify_expires_at");
     throw new Error("Spotify session expired. Please log in again.");
   }

   if (!recentResponse.ok) {
     throw new Error(`Recent tracks API error: ${recentResponse.status}`);
   }

   const recentData = await recentResponse.json();
   const lastPlayed = recentData.items?.[0];

   if (!lastPlayed) return null;
  
    return {
      ...getTrackDetails(lastPlayed.track),
      isPlaying: false,
      playedAt: lastPlayed.played_at,
    };
};;
