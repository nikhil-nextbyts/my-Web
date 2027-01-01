const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_SPOTIFY_REDIRECT_URI;

const SCOPES = [
  "user-read-currently-playing",
  "user-read-recently-played"
];

const generateRandomString = (length) => {
  const possible =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const values = crypto.getRandomValues(new Uint8Array(length));

  return Array.from(values, (x) => possible[x % possible.length]).join("");
};

const sha256 = async (plain) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);

  return await crypto.subtle.digest("SHA-256", data);
};

const base64url = (buffer) => {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
};

export const loginWithSpotify = async () => {
  const verifier = generateRandomString(64);
  const challenge = base64url(await sha256(verifier));

  const state = generateRandomString(32);

  sessionStorage.setItem("spotify_verifier", verifier);
  sessionStorage.setItem("spotify_state", state);

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: "code",
    redirect_uri: REDIRECT_URI,
    code_challenge_method: "S256",
    code_challenge: challenge,
    scope: SCOPES.join(" "),
    state,
  });
  console.log("Redirecting to Spotify authorization URL:", params.toString());

  window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
};

export const exchangeCodeForToken = async (code, returnedState) => {
  const verifier = sessionStorage.getItem("spotify_verifier");
  const savedState = sessionStorage.getItem("spotify_state");

  if (!verifier || !savedState || returnedState !== savedState) {
    throw new Error("Invalid Spotify authentication state");
  }

  const body = new URLSearchParams({
    client_id: CLIENT_ID,
    grant_type: "authorization_code",
    code,
    redirect_uri: REDIRECT_URI,
    code_verifier: verifier,
  });

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!response.ok) {
    throw new Error("Spotify token exchange failed");
  }

  const data = await response.json();

  sessionStorage.setItem("spotify_access_token", data.access_token);
  sessionStorage.setItem("spotify_refresh_token", data.refresh_token);
  sessionStorage.setItem(
    "spotify_expires_at",
    String(Date.now() + data.expires_in * 1000),
  );

  sessionStorage.removeItem("spotify_verifier");
  sessionStorage.removeItem("spotify_state");

  return data;
};
