/**
 * Colyseus server URL (Vite: set VITE_COLYSEUS_SERVER_URL in .env).
 * Use http://localhost:2567 for local Game-Server; https://your-site.netlify.app in production.
 */
const url = import.meta.env.VITE_COLYSEUS_SERVER_URL?.trim();

if (!url) {
    console.warn(
        "VITE_COLYSEUS_SERVER_URL is not set. Copy .env.example to .env and set your game server URL."
    );
}

export const COLYSEUS_SERVER_URL = url || "http://localhost:2567";