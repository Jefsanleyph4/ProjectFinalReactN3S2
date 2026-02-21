function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="input-group shadow-sm">
      <span className="input-group-text bg-white">
        <i className="bi bi-search"></i>
      </span>
      <input
        type="text"
        className="form-control"
        placeholder="Rechercher un livre par titre ou auteur..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
