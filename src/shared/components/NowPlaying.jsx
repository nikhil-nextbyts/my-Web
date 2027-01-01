import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { loginWithSpotify } from "../data/spotify";
import { getCurrentlyPlaying } from "../data/spotifyPlayer";
import "@shared/style/music.css";

function NowPlaying() {
  const [track, setTrack] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let intervalId;
    let active = true;

    const fetchTrack = async () => {
      try {
        const currentTrack = await getCurrentlyPlaying();

        if (!active) return;

        setTrack(currentTrack);
        setStatus(
          !currentTrack
            ? "idle"
            : currentTrack.isPlaying
              ? "playing"
              : "lastPlayed",
        );
      } catch (error) {
        if (!active) return;

        setStatus(
          error.message === "Spotify login required" ? "unauthorized" : "error",
        );
      }
    };

    fetchTrack();

    intervalId = setInterval(fetchTrack, 15000);

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, []);

  if (status === "loading") {
    return <div className="now-playing skeleton" />;
  }

  if (status === "unauthorized") {
    return <button onClick={loginWithSpotify}>Connect Spotify</button>;
  }

  if (status === "error") {
    return <p>Unable to fetch Spotify playback.</p>;
  }

  if (!track) {
    return (
      <div className="now-playing">
        <p>🎵 Not listening to anything right now</p>
      </div>
    );
  }

  return (
    <motion.div
      className="now-playing bg-black/10 dark:bg-white/5 flex items-center gap-3 rounded-xl backdrop-blur-sm px-4 py-3 shadow-md"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {track.image && (
        <img
          src={track.image}
          alt={track.album}
          className="w-12 h-12 rounded-lg object-cover shadow-md"
        />
      )}

      <div className="flex flex-col min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-text font-medium">
          {track.isPlaying ? "🎧 Now Playing" : "🕘 Last Played"}
        </p>

        <p className="text-sm font-semibold text-text truncate">{track.name}</p>

        <p className="text-xs text-black/90 dark:text-white/55 truncate">
          {track.artist}
        </p>

        {track.url && (
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-green-500 hover:underline mt-1"
          >
            Listen on Spotify ↗
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default NowPlaying;
