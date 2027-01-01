import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { exchangeCodeForToken } from "../data/spotify";

function Callback() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("Checking Spotify response...");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    // Debug without exposing authorization codes
    console.log("Callback URL:", window.location.pathname);
    console.log("Query parameter names:", [...params.keys()]);

    const handleCallback = async () => {
      try {
        const code = params.get("code");
        const state = params.get("state");
        const spotifyError = params.get("error");

        if (spotifyError) {
          throw new Error(`Spotify authorization: ${spotifyError}`);
        }

        if (!code || !state) {
          throw new Error(
            "No authorization code received. Check redirect URI.",
          );
        }

        await exchangeCodeForToken(code, state);

        navigate("/", { replace: true });
      } catch (err) {
        console.error("Spotify callback error:", err);
        setMessage(err.message);
      }
    };

    handleCallback();
  }, [navigate]);

  return <p>{message}</p>;
}

export default Callback;
