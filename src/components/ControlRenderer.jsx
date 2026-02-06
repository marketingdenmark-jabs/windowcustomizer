import { getByPath } from '../utils/path.js';
import {
  materials,
  glassTypes,
  muntinStyles,
  openingTypes,
  hardwareFinishes,
  thresholdTypes,
} from '../catalog/options.js';

const optionMap = {
  materials,
  glassTypes,
  muntinStyles,
  openingTypes,
  hardwareFinishes,
  thresholdTypes,
};

const formatValue = (value, unit, scale) => {
  if (typeof value !== 'number') return value;
  const display = value * (scale ?? 1);
  const decimals = scale && scale !== 1 ? 0 : 2;
  return `${display.toFixed(decimals)}${unit || ''}`;
};

const getSashLabels = (count) => {
  if (count === 1) return ['Sash'];
  if (count === 2) return ['Left', 'Right'];
  if (count === 3) return ['Left', 'Center', 'Right'];
  if (count === 4) return ['Left', 'Inner Left', 'Inner Right', 'Right'];
  return Array.from({ length: count }, (_, idx) => `Sash ${idx + 1}`);
};

export default function ControlRenderer({ control, config, template, onChange, onToggleSash }) {
  if (control.type === 'summary') {
    return (
      <div className="summary-block">
        <pre>{JSON.stringify(config, null, 2)}</pre>
      </div>
    );
  }

  const value = control.path ? getByPath(config, control.path) : undefined;
  const options = control.optionsKey ? optionMap[control.optionsKey] || [] : [];

  const minFromTemplate = control.minKey
    ? template?.constraints?.[control.minKey]?.[0]
    : undefined;
  const maxFromTemplate = control.minKey
    ? template?.constraints?.[control.minKey]?.[1]
    : undefined;

  const min = control.min ?? minFromTemplate ?? 0;
  const max = control.max ?? maxFromTemplate ?? 1;
  const step = control.step ?? 0.01;

  if (control.type === 'range') {
    const isOpeningAmount = control.id === 'openingAmount';
    const disabled = isOpeningAmount && config.openings.type === 'fixed';
    return (
      <div className="control-row">
        <div className="control-label">
          <span>{control.label}</span>
          <span className="control-value">
            {formatValue(value, control.unit, control.valueScale)}
          </span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(control.path, Number(event.target.value))}
        />
      </div>
    );
  }

  if (control.type === 'select') {
    let resolvedOptions = options;
    if (control.dependsOnTemplate && template?.allowedOpenings) {
      resolvedOptions = openingTypes.filter((option) =>
        template.allowedOpenings.includes(option.id)
      );
    }

    return (
      <label className="control-select">
        {control.label}
        <select
          value={value}
          onChange={(event) => onChange(control.path, event.target.value)}
        >
          {resolvedOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (control.type === 'color') {
    return (
      <label className="control-select">
        {control.label}
        <input
          type="color"
          value={value}
          onChange={(event) => onChange(control.path, event.target.value)}
        />
      </label>
    );
  }

  if (control.type === 'multi-toggle') {
    if (!template?.supportsOpenSashes || config.openings.type === 'fixed') {
      return null;
    }

    const count = config.layout.columns;
    const labels = getSashLabels(count);
    const openSashes = Array.isArray(value) ? value : [];

    return (
      <div className="control-row">
        <div className="control-label">
          <span>{control.label}</span>
          <span className="control-value">{openSashes.length} open</span>
        </div>
        <div className="toggle-row">
          {labels.map((label, index) => {
            const active = openSashes.includes(index);
            return (
              <button
                key={`${control.id}-${index}`}
                type="button"
                className={active ? 'toggle active' : 'toggle'}
                onClick={() => onToggleSash(index)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
