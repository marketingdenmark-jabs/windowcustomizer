export default function CategoryGrid({ categories, onSelect }) {
  return (
    <div className="grid">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className="tile"
          onClick={() => onSelect(category)}
        >
          <span className="tile-title">{category.label}</span>
          <span className="tile-meta">{category.kind === 'door' ? 'Door' : 'Window'}</span>
        </button>
      ))}
    </div>
  );
}
