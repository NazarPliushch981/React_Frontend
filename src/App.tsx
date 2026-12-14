import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Player from "./components/Player";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Playlists from "./pages/Playlists";
import Artists from "./pages/Artists";
import Albums from "./pages/Albums";
import ArtistDetails from "./pages/ArtistDetails";
import AlbumDetails from "./pages/AlbumDetails";
import AuthPage from "./pages/AuthPage";

import "./App.css";

function App() {
  const { pathname } = useLocation();

  if (pathname === "/login" || pathname === "/register") {
    return <AuthPage mode={pathname === "/login" ? "login" : "register"} />;
  }

  return (
    <div className="app">
      <div className="layout">
        <Sidebar />

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/search" element={<Search />} />

            <Route
              path="/playlists"
              element={<Playlists />}
            />

            <Route
              path="/artists"
              element={<Artists />}
            />

            <Route
              path="/albums"
              element={<Albums />}
            />

            <Route
              path="/artists/:id"
              element={<ArtistDetails />}
            />

            <Route
              path="/albums/:id"
              element={<AlbumDetails />}
            />
          </Routes>
        </main>
      </div>

      <Player />
    </div>
  );
}

export default App;