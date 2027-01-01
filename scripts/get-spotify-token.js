// Run once on your own computer to get YOUR refresh token:
//   SPOTIFY_CLIENT_ID=xxx SPOTIFY_CLIENT_SECRET=yyy node scripts/get-spotify-token.js
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first.");
  process.exit(1);
}

const redirectUri = "http://127.0.0.1:8888/callback";
const state = randomBytes(16).toString("hex");

const server = createServer(async (req, res) => {
  const url = new URL(req.url, redirectUri);
  const code = url.searchParams.get("code");
  if (url.pathname !== "/callback" || url.searchParams.get("state") !== state || !code) {
    res.writeHead(400).end("Invalid request");
    return;
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    }),
  });
  const data = await response.json();

  if (response.ok) {
    console.log(`\nSPOTIFY_REFRESH_TOKEN=${data.refresh_token}\n`);
    res.end("Done. Copy the token from your terminal.");
  } else {
    console.error(data);
    res.end("Failed. Check your terminal.");
  }
  server.close();
});

server.listen(8888, "127.0.0.1", () => {
  const params = new URLSearchParams({
    client_id: id,
    response_type: "code",
    redirect_uri: redirectUri,
    scope: "user-read-currently-playing user-read-recently-played",
    state,
  });
  console.log(`Open this URL in your browser:\n\nhttps://accounts.spotify.com/authorize?${params}`);
});
