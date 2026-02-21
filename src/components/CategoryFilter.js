function CategoryFilter({ category, setCategory, categories }) {
  return (
    <div className="input-group shadow-sm">
      <span className="input-group-text bg-white">
        <i className="bi bi-tags"></i>
      </span>
      <select
        className="form-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Toutes les catégories</option>
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
