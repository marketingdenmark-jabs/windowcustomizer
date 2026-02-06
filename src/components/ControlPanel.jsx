import { useRef } from 'react';
import { presets } from '../state/presets.js';

const formatValue = (value, unit, decimals = 2) => {
  if (typeof value !== 'number') return value;
  return `${value.toFixed(decimals)}${unit}`;
};

const RangeRow = ({ label, value, min, max, step, unit, onChange }) => (
  <div className="control-row">
    <div className="control-label">
      <span>{label}</span>
      <span className="control-value">{formatValue(value, unit)}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(parseFloat(event.target.value))}
    />
  </div>
);

export default function ControlPanel({
  config,
  onChange,
  onReset,
  onPreset,
  onSave,
  onCopy,
  onLoad,
  onScreenshot,
}) {
  const fileInputRef = useRef(null);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      onLoad(parsed);
    } catch (error) {
      window.alert('Invalid JSON file.');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <aside className="panel">
      <div className="panel-header">
        <p className="eyebrow">Window Configurator</p>
        <h1>Design your window in real time.</h1>
        <p className="panel-subtitle">
          Adjust dimensions, panes, materials, and glass performance. All changes update instantly in 3D.
        </p>
      </div>

      <section>
        <h2>Dimensions</h2>
        <RangeRow
          label="Width"
          value={config.width}
          min={0.8}
          max={2.4}
          step={0.01}
          unit="m"
          onChange={(value) => onChange({ width: value })}
        />
        <RangeRow
          label="Height"
          value={config.height}
          min={0.8}
          max={2.2}
          step={0.01}
          unit="m"
          onChange={(value) => onChange({ height: value })}
        />
        <RangeRow
          label="Depth"
          value={config.depth}
          min={0.08}
          max={0.3}
          step={0.005}
          unit="m"
          onChange={(value) => onChange({ depth: value })}
        />
        <RangeRow
          label="Frame Thickness"
          value={config.frameThickness}
          min={0.04}
          max={0.2}
          step={0.005}
          unit="m"
          onChange={(value) => onChange({ frameThickness: value })}
        />
        <RangeRow
          label="Glass Thickness"
          value={config.glassThickness}
          min={0.004}
          max={0.05}
          step={0.002}
          unit="m"
          onChange={(value) => onChange({ glassThickness: value })}
        />
      </section>

      <section>
        <h2>Panes & Opening</h2>
        <label className="control-select">
          Pane Layout
          <select
            value={config.paneLayout}
            onChange={(event) => onChange({ paneLayout: event.target.value })}
          >
            <option value="single">Single</option>
            <option value="double-vertical">Double (Vertical)</option>
            <option value="double-horizontal">Double (Horizontal)</option>
            <option value="grid-2x2">Grid 2 x 2</option>
            <option value="grid-3x3">Grid 3 x 3</option>
          </select>
        </label>
        <label className="control-select">
          Opening Configuration
          <select
            value={config.opening}
            onChange={(event) => onChange({ opening: event.target.value })}
          >
            <option value="fixed">Fixed</option>
            <option value="sliding">Sliding</option>
            <option value="casement">Casement</option>
            <option value="tilt">Tilt</option>
          </select>
        </label>
      </section>

      <section>
        <h2>Frame</h2>
        <label className="control-select">
          Material
          <select
            value={config.frameMaterial}
            onChange={(event) => onChange({ frameMaterial: event.target.value })}
          >
            <option value="wood">Wood</option>
            <option value="aluminum">Aluminum</option>
            <option value="pvc">PVC</option>
          </select>
        </label>
        <label className="control-select">
          Color
          <input
            type="color"
            value={config.frameColor}
            onChange={(event) => onChange({ frameColor: event.target.value })}
          />
        </label>
      </section>

      <section>
        <h2>Glass</h2>
        <label className="control-select">
          Glass Type
          <select
            value={config.glassType}
            onChange={(event) => onChange({ glassType: event.target.value })}
          >
            <option value="clear">Clear</option>
            <option value="frosted">Frosted</option>
            <option value="tinted">Tinted</option>
          </select>
        </label>
        <RangeRow
          label="Opacity"
          value={config.glassOpacity}
          min={0.1}
          max={1}
          step={0.01}
          unit=""
          onChange={(value) => onChange({ glassOpacity: value })}
        />
      </section>

      <section>
        <h2>Presets</h2>
        <div className="button-row">
          {presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onPreset(preset.config)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>Actions</h2>
        <div className="button-row">
          <button type="button" className="primary" onClick={onReset}>
            Reset
          </button>
          <button type="button" onClick={onSave}>
            Save JSON
          </button>
          <button type="button" onClick={onCopy}>
            Copy JSON
          </button>
          <button type="button" onClick={() => fileInputRef.current?.click()}>
            Load JSON
          </button>
          <button type="button" onClick={onScreenshot}>
            Screenshot
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="visually-hidden"
          onChange={handleFile}
        />
      </section>
    </aside>
  );
}
