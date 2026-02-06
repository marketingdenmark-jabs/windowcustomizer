export default function PresetGrid({ presets, onSelect }) {
  return (
    <div className="grid">
      {presets.map((preset) => (
        <button
          key={preset.id}
          type="button"
          className="tile"
          onClick={() => onSelect(preset)}
        >
          <span className="tile-title">{preset.label}</span>
          <span className="tile-meta">Preset</span>
        </button>
      ))}
    </div>
  );
}
