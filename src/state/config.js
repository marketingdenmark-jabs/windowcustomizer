import { sanitizeConfig } from '../rules/validate.js';

export const createBaseConfig = ({ categoryId, presetId, template }) => ({
  categoryId,
  presetId,
  templateId: template.id,
  dimensions: {
    width: 1.2,
    height: 1.2,
    depth: 0.14,
    frameThickness: 0.09,
  },
  layout: {
    columns: 1,
    rows: 1,
    columnRatios: null,
    columnRoles: null,
  },
  frame: {
    material: 'wood',
    color: '#f4f4f5',
  },
  glass: {
    type: 'clear',
    opacity: 0.78,
    thickness: 0.02,
  },
  muntins: {
    style: 'standard',
    thickness: 0.015,
  },
  openings: {
    type: template.defaultOpening || 'fixed',
    openSashes: template.supportsOpenSashes ? [0] : [],
    amount: 0.4,
  },
  extras: {
    handleFinish: 'brushed',
    threshold: 'standard',
  },
});

const mergeDeep = (target, source) => {
  const output = structuredClone(target);
  Object.entries(source || {}).forEach(([key, value]) => {
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      output[key] &&
      typeof output[key] === 'object'
    ) {
      output[key] = mergeDeep(output[key], value);
      return;
    }
    output[key] = value;
  });
  return output;
};

export const createConfigFromPreset = (catalog, preset) => {
  const template = catalog.getTemplate(preset.templateId);
  const base = createBaseConfig({
    categoryId: preset.categoryId,
    presetId: preset.id,
    template,
  });
  const merged = mergeDeep(base, preset.defaults);
  merged.templateId = preset.templateId;
  merged.presetId = preset.id;
  merged.categoryId = preset.categoryId;
  return sanitizeConfig(merged, template);
};

export const updateConfig = (catalog, nextConfig) => {
  const template = catalog.getTemplate(nextConfig.templateId);
  return sanitizeConfig(nextConfig, template);
};

export const loadConfig = (catalog, input) => {
  if (!input) return null;
  const template = catalog.getTemplate(input.templateId);
  if (!template) return null;
  return sanitizeConfig(input, template);
};
