function Search() {
  return (
    <div className="page">
      <h1>Search</h1>
      <p>Find your favorite music.</p>

      <input
        className="search-input"
        type="text"
        placeholder="Search songs, artists, albums..."
      />
    </div>
  );
}

export default Search;