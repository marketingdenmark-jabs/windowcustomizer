import { materials, glassTypes, muntinStyles, openingTypes } from '../catalog/options.js';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const optionIds = (options) => options.map((option) => option.id);

const materialIds = optionIds(materials);
const glassIds = optionIds(glassTypes);
const muntinIds = optionIds(muntinStyles);
const openingIds = optionIds(openingTypes);

const toNumber = (value, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

export const sanitizeConfig = (config, template) => {
  if (!template) return config;
  const next = structuredClone(config);
  const { constraints } = template;

  next.dimensions.width = clamp(
    toNumber(next.dimensions.width, constraints.width[0]),
    constraints.width[0],
    constraints.width[1]
  );
  next.dimensions.height = clamp(
    toNumber(next.dimensions.height, constraints.height[0]),
    constraints.height[0],
    constraints.height[1]
  );
  next.dimensions.depth = clamp(
    toNumber(next.dimensions.depth, constraints.depth[0]),
    constraints.depth[0],
    constraints.depth[1]
  );
  next.dimensions.frameThickness = clamp(
    toNumber(next.dimensions.frameThickness, 0.09),
    0.04,
    0.2
  );

  next.layout.columns = clamp(
    Math.round(toNumber(next.layout.columns, constraints.columns[0])),
    constraints.columns[0],
    constraints.columns[1]
  );
  next.layout.rows = clamp(
    Math.round(toNumber(next.layout.rows, constraints.rows[0])),
    constraints.rows[0],
    constraints.rows[1]
  );

  if (!materialIds.includes(next.frame.material)) {
    next.frame.material = 'wood';
  }

  if (!glassIds.includes(next.glass.type)) {
    next.glass.type = 'clear';
  }

  if (!muntinIds.includes(next.muntins.style)) {
    next.muntins.style = 'standard';
  }

  if (!openingIds.includes(next.openings.type)) {
    next.openings.type = template.defaultOpening;
  }

  if (!template.allowedOpenings.includes(next.openings.type)) {
    next.openings.type = template.defaultOpening;
  }

  if (!Array.isArray(next.openings.openSashes)) {
    next.openings.openSashes = [];
  }

  next.openings.openSashes = next.openings.openSashes.filter(
    (index) => Number.isInteger(index) && index >= 0 && index < next.layout.columns
  );

  next.openings.amount = clamp(toNumber(next.openings.amount, 0.4), 0, 1);
  next.glass.opacity = clamp(toNumber(next.glass.opacity, 0.85), 0.1, 1);
  next.glass.thickness = clamp(toNumber(next.glass.thickness, 0.02), 0.004, 0.05);
  next.muntins.thickness = clamp(toNumber(next.muntins.thickness, 0.015), 0.01, 0.05);

  return next;
};

export const validateConfig = (config, template) => {
  const errors = [];
  if (!template) return { errors, warnings: [] };

  const { constraints } = template;

  if (config.dimensions.width < constraints.width[0] || config.dimensions.width > constraints.width[1]) {
    errors.push('Width is outside the allowable range for this template.');
  }
  if (config.dimensions.height < constraints.height[0] || config.dimensions.height > constraints.height[1]) {
    errors.push('Height is outside the allowable range for this template.');
  }
  if (config.layout.columns < constraints.columns[0] || config.layout.columns > constraints.columns[1]) {
    errors.push('Column count is outside the allowable range.');
  }
  if (config.layout.rows < constraints.rows[0] || config.layout.rows > constraints.rows[1]) {
    errors.push('Row count is outside the allowable range.');
  }
  if (!template.allowedOpenings.includes(config.openings.type)) {
    errors.push('Opening type is not allowed for this template.');
  }

  return { errors, warnings: [] };
};
