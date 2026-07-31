import { useState, useEffect } from "react";
import "../style/music.css";

const LASTFM_USER = "cybermanmtr";
const LASTFM_API_KEY = import.meta.env.VITE_LASTFM_API_KEY; // will be visible in the browser bundle

console.log("key :",LASTFM_API_KEY);

function NowPlaying() {
  const [track, setTrack] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let intervalId;

    const fetchNowPlaying = async () => {
      try {
        const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`;
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);

        if (data.error) throw new Error(data.message);

        const t = data?.recenttracks?.track?.[0];
        if (!t) {
          setStatus("idle");
          setTrack(null);
          return;
        }

        setTrack({
          name: t.name,
          artist: t.artist?.["#text"],
          album: t.album?.["#text"],
          image: t.image?.find((i) => i.size === "large")?.["#text"] || null,
          url: t.url,
          isPlaying: t["@attr"]?.nowplaying === "true",
        });
        console.log({
          name: t.name,
          artist: t.artist?.["#text"],
          album: t.album?.["#text"],
          image: t.image?.find((i) => i.size === "large")?.["#text"] || null,
          url: t.url,
          isPlaying: t["@attr"]?.nowplaying === "true",
        });
        setStatus(t["@attr"]?.nowplaying === "true" ? "playing" : "idle");
      // eslint-disable-next-line no-unused-vars
      } catch (err) {
        setStatus("error");
      }
    };

    fetchNowPlaying();
    intervalId = setInterval(fetchNowPlaying, 30000);
    return () => clearInterval(intervalId);
  }, []);

  if (status === "loading") return <div className="now-playing skeleton" />;
  if (status === "error") return null;

  return (
    <div className="now-playing flex items-center gap-3 rounded-xl bg-white/5 backdrop-blur-sm px-4 py-3 border border-white/10 hover:border-white/20 transition-colors ">
      {track?.image && (
        <img
          src={track.image}
          alt={track.album}
          className="w-12 h-12 rounded-lg object-cover shadow-md"
        />
      )}
      <div className="flex flex-col min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-text font-medium">
          {status === "playing" ? "🎧 Now playing" : "🎵 Last played"}
        </p>
        <p className="text-sm font-semibold text-text truncate">
          {track?.name}
        </p>
        <p className="text-xs text-black/90 truncate">{track?.artist}</p>
      </div>
    </div>
  );
}

export default NowPlaying;
