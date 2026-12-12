import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { PlayerProvider } from "./context/PlayerContext";
import { PlaylistProvider } from "./context/PlaylistContext";
import "./index.css";

// провайдеры дают общим состояниям доступ на всех страницах
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <PlayerProvider>
        <PlaylistProvider>
          <App />
        </PlaylistProvider>
      </PlayerProvider>
    </BrowserRouter>
  </StrictMode>
);