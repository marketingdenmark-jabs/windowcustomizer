import { useMemo, useRef, useState } from 'react';
import { catalog } from './catalog/catalog.js';
import { steps } from './catalog/steps.js';
import { createConfigFromPreset, loadConfig, updateConfig } from './state/config.js';
import { validateConfig } from './rules/validate.js';
import { getByPath, setByPath } from './utils/path.js';
import CategoryGrid from './components/CategoryGrid.jsx';
import PresetGrid from './components/PresetGrid.jsx';
import Stepper from './components/Stepper.jsx';
import ProductScene from './three/ProductScene.jsx';

const downloadFile = (dataUrl, filename) => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
};

export default function App() {
  const [category, setCategory] = useState(null);
  const [preset, setPreset] = useState(null);
  const [config, setConfig] = useState(null);
  const [activeStep, setActiveStep] = useState(null);
  const sceneRef = useRef(null);
  const fileInputRef = useRef(null);

  const template = config ? catalog.getTemplate(config.templateId) : null;
  const stepFlowIds = category ? catalog.getStepFlow(category) : [];
  const stepFlow = stepFlowIds.map((id) => steps[id]).filter(Boolean);

  const issues = useMemo(() => {
    if (!config || !template) return null;
    return validateConfig(config, template);
  }, [config, template]);

  const handleCategorySelect = (selected) => {
    setCategory(selected);
    setPreset(null);
    setConfig(null);
    setActiveStep(null);
  };

  const handlePresetSelect = (selected) => {
    const nextConfig = createConfigFromPreset(catalog, selected);
    setPreset(selected);
    setConfig(nextConfig);
    setActiveStep(stepFlowIds[0] || 'dimensions');
  };

  const handlePathChange = (path, value) => {
    setConfig((prev) => updateConfig(catalog, setByPath(prev, path, value)));
  };

  const handleToggleSash = (index) => {
    setConfig((prev) => {
      const current = getByPath(prev, 'openings.openSashes') || [];
      const next = current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index];
      return updateConfig(catalog, setByPath(prev, 'openings.openSashes', next));
    });
  };

  const handleReset = () => {
    if (!preset) return;
    setConfig(createConfigFromPreset(catalog, preset));
  };

  const handleSave = () => {
    if (!config) return;
    const data = JSON.stringify(config, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    downloadFile(url, 'sparvinduer-config.json');
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    if (!config) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      window.alert('Configuration copied to clipboard.');
    } catch (error) {
      window.alert('Unable to copy configuration.');
    }
  };

  const handleLoad = (loaded) => {
    const next = loadConfig(catalog, loaded);
    if (!next) {
      window.alert('Invalid configuration JSON.');
      return;
    }
    const nextCategory = catalog.getCategory(next.categoryId);
    const nextPreset = catalog.getPreset(next.presetId);
    setCategory(nextCategory || category);
    setPreset(nextPreset || preset);
    setConfig(next);
    const flow = nextCategory ? catalog.getStepFlow(nextCategory) : stepFlowIds;
    setActiveStep(flow[0] || 'dimensions');
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      handleLoad(parsed);
    } catch (error) {
      window.alert('Invalid JSON file.');
    } finally {
      event.target.value = '';
    }
  };

  const handleScreenshot = () => {
    if (!config) return;
    const dataUrl = sceneRef.current?.capture?.();
    if (!dataUrl) {
      window.alert('Screenshot unavailable.');
      return;
    }
    downloadFile(dataUrl, 'window-render.png');
  };

  return (
    <div className="app">
      <aside className="panel">
        <div className="panel-header">
          <p className="eyebrow">Sparvinduer Configurator</p>
          <h1>Configure your assortment in data-driven steps.</h1>
          <p className="panel-subtitle">
            Start with category, choose a preset, then tailor dimensions, panes, openings, and finishes.
          </p>
        </div>

        {!category && (
          <section>
            <h2>Step A — Choose a category</h2>
            <CategoryGrid categories={catalog.categories} onSelect={handleCategorySelect} />
          </section>
        )}

        {category && !preset && (
          <section>
            <div className="section-header">
              <h2>Step B — Choose a preset</h2>
              <button type="button" className="link" onClick={() => setCategory(null)}>
                Back to categories
              </button>
            </div>
            <PresetGrid
              presets={catalog.getPresetsByCategory(category.id)}
              onSelect={handlePresetSelect}
            />
          </section>
        )}

        {category && preset && config && (
          <section>
            <div className="section-header">
              <div>
                <h2>Step C — Configure</h2>
                <p className="section-meta">
                  {category.label} → {preset.label}
                </p>
              </div>
              <button type="button" className="link" onClick={() => setPreset(null)}>
                Change preset
              </button>
            </div>

            <Stepper
              steps={stepFlow}
              activeStep={activeStep}
              onStepChange={setActiveStep}
              config={config}
              template={template}
              onChange={handlePathChange}
              onToggleSash={handleToggleSash}
              issues={issues}
            />

            <div className="action-row">
              <button type="button" className="primary" onClick={handleReset}>
                Reset to preset
              </button>
              <button type="button" onClick={handleSave}>
                Save JSON
              </button>
              <button type="button" onClick={handleCopy}>
                Copy JSON
              </button>
              <button type="button" onClick={() => fileInputRef.current?.click()}>
                Load JSON
              </button>
              <button type="button" onClick={handleScreenshot}>
                Screenshot
              </button>
            </div>
          </section>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="visually-hidden"
          onChange={handleFile}
        />
      </aside>

      <main className="stage">
        <div className="stage-frame">
          {config ? (
            <ProductScene ref={sceneRef} config={config} />
          ) : (
            <div className="stage-placeholder">
              <h3>Select a category and preset to begin.</h3>
              <p>Your 3D product will appear here with real-time updates.</p>
            </div>
          )}
        </div>
        <div className="stage-footer">
          <div>
            <h3>3D Preview</h3>
            <p>Orbit to inspect the frame, glass, muntins, and opening behavior.</p>
          </div>
          <div className="legend">
            <span className="dot dot-frame" /> Frame
            <span className="dot dot-glass" /> Glass
          </div>
        </div>
      </main>
    </div>
  );
}
