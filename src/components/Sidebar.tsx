import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">♫ NextSpoteeq</h2>

      <nav className="navigation">
        <NavLink to="/" end>⌂ Home</NavLink>
        <NavLink to="/search">⌕ Search</NavLink>
        <NavLink to="/playlists">♫ Playlists</NavLink>
        <NavLink to="/artists">♙ Artists</NavLink>
        <NavLink to="/albums">▣ Albums</NavLink>
        <NavLink to="/login">Вхід</NavLink>
        <NavLink to="/register">Реєстрація</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;