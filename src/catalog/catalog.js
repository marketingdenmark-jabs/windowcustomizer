import { templates } from './templates.js';
import { defaultStepFlows } from './steps.js';

export const categories = [
  {
    id: 'topstyrede-vinduer',
    label: 'Topstyrede Vinduer',
    kind: 'window',
    templateId: 'window-topstyret',
  },
  {
    id: 'fastkarmsvinduer',
    label: 'Fastkarmsvinduer',
    kind: 'window',
    templateId: 'window-fastkarm',
  },
  {
    id: 'fastkarm-topstyret',
    label: 'Fastkarm Topstyret',
    kind: 'window',
    templateId: 'window-fastkarm-topstyret',
  },
  {
    id: 'sidehaengte-vinduer',
    label: 'Sidehængte Vinduer',
    kind: 'window',
    templateId: 'window-sidehung',
  },
  {
    id: 'bondehusvinduer',
    label: 'Bondehusvinduer',
    kind: 'window',
    templateId: 'window-sidehung',
  },
  {
    id: 'palae-vinduer',
    label: 'Palævinduer',
    kind: 'window',
    templateId: 'window-sidehung',
  },
  {
    id: 'vinduer-med-sprosser',
    label: 'Vinduer Med Sprosser',
    kind: 'window',
    templateId: 'window-fastkarm',
  },
  {
    id: 'dannebrogsvinduer',
    label: 'Dannebrogsvinduer',
    kind: 'window',
    templateId: 'window-sidehung',
  },
  {
    id: 'dreje-kip-vinduer',
    label: 'Dreje Kip Vinduer',
    kind: 'window',
    templateId: 'window-tiltturn',
  },
  {
    id: 'udestueelementer',
    label: 'Udestueelementer',
    kind: 'window',
    templateId: 'window-conservatory',
  },
  {
    id: 'frederiksberg-vinduer',
    label: 'Frederiksberg Vinduer',
    kind: 'window',
    templateId: 'window-sidehung',
  },
  {
    id: 'skraavinduer',
    label: 'Skråvinduer',
    kind: 'window',
    templateId: 'window-shaped',
  },
  {
    id: 'vendevinduer',
    label: 'Vendevinduer',
    kind: 'window',
    templateId: 'window-turn',
  },
  {
    id: 'new-yorker-vinduer',
    label: 'New Yorker Vinduer',
    kind: 'window',
    templateId: 'window-newyorker',
  },
  {
    id: 'runde-buede-vinduer',
    label: 'Runde og Buede Vinduer',
    kind: 'window',
    templateId: 'window-shaped',
  },
  {
    id: 'ovenlysvinduer',
    label: 'Ovenlysvinduer',
    kind: 'window',
    templateId: 'window-skylight',
  },
  {
    id: 'tophangte-vinduer',
    label: 'Tophængte Vinduer',
    kind: 'window',
    templateId: 'window-tophung',
  },
  {
    id: 'staldvinduer',
    label: 'Staldvinduer',
    kind: 'window',
    templateId: 'window-shaped',
  },
  {
    id: 'facadedore',
    label: 'Facadedøre',
    kind: 'door',
    templateId: 'door-single',
  },
  {
    id: 'facadedorspartier',
    label: 'Facadedørspartier',
    kind: 'door',
    templateId: 'door-party',
  },
  {
    id: 'dobbelte-facadedore',
    label: 'Dobbelte Facadedøre',
    kind: 'door',
    templateId: 'door-double',
  },
  {
    id: 'halvanden-facadedore',
    label: 'Halvanden Facadedøre',
    kind: 'door',
    templateId: 'door-one-and-half',
  },
  {
    id: 'pladedore',
    label: 'Pladedøre',
    kind: 'door',
    templateId: 'door-panel',
  },
  {
    id: 'halvdore',
    label: 'Halvdøre',
    kind: 'door',
    templateId: 'door-stable',
  },
  {
    id: 'sidepartier',
    label: 'Sidepartier',
    kind: 'door',
    templateId: 'door-sidepanel',
  },
  {
    id: 'terrassedore',
    label: 'Terrassedøre',
    kind: 'door',
    templateId: 'door-single',
  },
  {
    id: 'vinduesdore',
    label: 'Vinduesdøre',
    kind: 'door',
    templateId: 'door-single',
  },
  {
    id: 'dobbelte-terrassedore',
    label: 'Dobbelte Terrassedøre',
    kind: 'door',
    templateId: 'door-double',
  },
  {
    id: 'haeveskydedore',
    label: 'Hæveskydedøre',
    kind: 'door',
    templateId: 'door-lift-slide',
  },
  {
    id: 'drejekip-terrassedore',
    label: 'Dreje Kip Terrassedøre',
    kind: 'door',
    templateId: 'door-tiltturn',
  },
  {
    id: 'drejekip-dobbelte-terrassedore',
    label: 'Dreje Kip Dobbelte Terrassedøre',
    kind: 'door',
    templateId: 'door-tiltturn',
  },
];

export const presets = [
  {
    id: 'topstyret-1fag-1rude',
    label: '1 fag 1 rude',
    categoryId: 'topstyrede-vinduer',
    templateId: 'window-topstyret',
    defaults: {
      dimensions: { width: 0.9, height: 0.9 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'top-hung', openSashes: [0] },
    },
  },
  {
    id: 'topstyret-2fag-2ruder',
    label: '2 fag 2 ruder',
    categoryId: 'topstyrede-vinduer',
    templateId: 'window-topstyret',
    defaults: {
      dimensions: { width: 1.4, height: 0.9 },
      layout: { columns: 2, rows: 1 },
      openings: { type: 'top-hung', openSashes: [0, 1] },
    },
  },
  {
    id: 'topstyret-3fag-3ruder',
    label: '3 fag 3 ruder',
    categoryId: 'topstyrede-vinduer',
    templateId: 'window-topstyret',
    defaults: {
      dimensions: { width: 1.8, height: 0.9 },
      layout: { columns: 3, rows: 1 },
      openings: { type: 'top-hung', openSashes: [1] },
    },
  },
  {
    id: 'fastkarm-1fag-1rude',
    label: 'Fastkarm 1 fag 1 rude',
    categoryId: 'fastkarmsvinduer',
    templateId: 'window-fastkarm',
    defaults: {
      dimensions: { width: 0.9, height: 1.2 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'fastkarm-topstyret-2fag',
    label: 'Fastkarm + topstyret 2 fag',
    categoryId: 'fastkarm-topstyret',
    templateId: 'window-fastkarm-topstyret',
    defaults: {
      dimensions: { width: 1.6, height: 1.2 },
      layout: { columns: 2, rows: 2 },
      openings: { type: 'top-hung', openSashes: [1] },
    },
  },
  {
    id: 'sidehaengt-1fag-1rude',
    label: '1 fag 1 rude',
    categoryId: 'sidehaengte-vinduer',
    templateId: 'window-sidehung',
    defaults: {
      dimensions: { width: 0.9, height: 1.2 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'side-hung', openSashes: [0] },
    },
  },
  {
    id: 'sidehaengt-2fag-2ruder',
    label: '2 fag 2 ruder',
    categoryId: 'sidehaengte-vinduer',
    templateId: 'window-sidehung',
    defaults: {
      dimensions: { width: 1.4, height: 1.2 },
      layout: { columns: 2, rows: 1 },
      openings: { type: 'side-hung', openSashes: [0, 1] },
    },
  },
  {
    id: 'bondehus-3fag-9ruder',
    label: 'Bondehus 3 fag 9 ruder',
    categoryId: 'bondehusvinduer',
    templateId: 'window-sidehung',
    defaults: {
      dimensions: { width: 1.8, height: 1.4 },
      layout: { columns: 3, rows: 3 },
      muntins: { style: 'standard' },
      openings: { type: 'side-hung', openSashes: [2] },
    },
  },
  {
    id: 'bondehus-4fag-12ruder',
    label: 'Bondehus 4 fag 12 ruder',
    categoryId: 'bondehusvinduer',
    templateId: 'window-sidehung',
    defaults: {
      dimensions: { width: 2.2, height: 1.4 },
      layout: { columns: 4, rows: 3 },
      muntins: { style: 'standard' },
      openings: { type: 'side-hung', openSashes: [1, 2] },
    },
  },
  {
    id: 'palae-2fag-6ruder',
    label: 'Palæ 2 fag 6 ruder',
    categoryId: 'palae-vinduer',
    templateId: 'window-sidehung',
    defaults: {
      dimensions: { width: 1.4, height: 1.6 },
      layout: { columns: 2, rows: 3 },
      muntins: { style: 'raised' },
      openings: { type: 'side-hung', openSashes: [0] },
    },
  },
  {
    id: 'sprosser-2fag-4ruder',
    label: '2 fag 4 ruder',
    categoryId: 'vinduer-med-sprosser',
    templateId: 'window-fastkarm',
    defaults: {
      dimensions: { width: 1.4, height: 1.2 },
      layout: { columns: 2, rows: 2 },
      muntins: { style: 'standard' },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'dannebrog-3fag-9ruder',
    label: 'Dannebrog 3 fag 9 ruder',
    categoryId: 'dannebrogsvinduer',
    templateId: 'window-sidehung',
    defaults: {
      dimensions: { width: 1.8, height: 1.5 },
      layout: { columns: 3, rows: 3 },
      muntins: { style: 'cross' },
      openings: { type: 'side-hung', openSashes: [1] },
    },
  },
  {
    id: 'drejekip-1fag',
    label: 'Dreje-kip 1 fag',
    categoryId: 'dreje-kip-vinduer',
    templateId: 'window-tiltturn',
    defaults: {
      dimensions: { width: 0.9, height: 1.3 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'tilt-turn', openSashes: [0], amount: 0.4 },
    },
  },
  {
    id: 'udestueelement-3fag',
    label: 'Udestue 3 fag',
    categoryId: 'udestueelementer',
    templateId: 'window-conservatory',
    defaults: {
      dimensions: { width: 2.2, height: 1.8 },
      layout: { columns: 3, rows: 2 },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'frederiksberg-2fag-6ruder',
    label: 'Frederiksberg 2 fag 6 ruder',
    categoryId: 'frederiksberg-vinduer',
    templateId: 'window-sidehung',
    defaults: {
      dimensions: { width: 1.4, height: 1.6 },
      layout: { columns: 2, rows: 3 },
      muntins: { style: 'raised' },
      openings: { type: 'side-hung', openSashes: [1] },
    },
  },
  {
    id: 'skraa-1fag',
    label: 'Skrå 1 fag',
    categoryId: 'skraavinduer',
    templateId: 'window-shaped',
    defaults: {
      dimensions: { width: 1.0, height: 1.0 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'vende-1fag',
    label: 'Vende 1 fag',
    categoryId: 'vendevinduer',
    templateId: 'window-turn',
    defaults: {
      dimensions: { width: 0.9, height: 1.3 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'turn', openSashes: [0] },
    },
  },
  {
    id: 'newyorker-2fag-6ruder',
    label: 'New Yorker 2 fag 6 ruder',
    categoryId: 'new-yorker-vinduer',
    templateId: 'window-newyorker',
    defaults: {
      dimensions: { width: 1.6, height: 1.4 },
      layout: { columns: 2, rows: 3 },
      muntins: { style: 'new-yorker' },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'runde-1fag',
    label: 'Rund/Buet 1 fag',
    categoryId: 'runde-buede-vinduer',
    templateId: 'window-shaped',
    defaults: {
      dimensions: { width: 1.0, height: 1.0 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'ovenlys-1fag',
    label: 'Ovenlys 1 fag',
    categoryId: 'ovenlysvinduer',
    templateId: 'window-skylight',
    defaults: {
      dimensions: { width: 0.9, height: 0.9 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'top-hung', openSashes: [0] },
    },
  },
  {
    id: 'tophangt-1fag',
    label: 'Tophængt 1 fag',
    categoryId: 'tophangte-vinduer',
    templateId: 'window-tophung',
    defaults: {
      dimensions: { width: 0.9, height: 0.9 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'top-hung', openSashes: [0] },
    },
  },
  {
    id: 'stald-1fag',
    label: 'Staldvindue 1 fag',
    categoryId: 'staldvinduer',
    templateId: 'window-shaped',
    defaults: {
      dimensions: { width: 0.9, height: 1.1 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'facadedor-klassisk',
    label: 'Facadedør Klassisk',
    categoryId: 'facadedore',
    templateId: 'door-single',
    defaults: {
      dimensions: { width: 0.95, height: 2.1 },
      layout: { columns: 1, rows: 2 },
      openings: { type: 'side-hung', openSashes: [0] },
      glass: { type: 'clear', opacity: 0.8 },
    },
  },
  {
    id: 'facadedorsparti',
    label: 'Facadedør + sideparti',
    categoryId: 'facadedorspartier',
    templateId: 'door-party',
    defaults: {
      dimensions: { width: 1.8, height: 2.2 },
      layout: {
        columns: 2,
        rows: 2,
        columnRatios: [0.65, 0.35],
        columnRoles: ['door', 'sidepanel'],
      },
      openings: { type: 'side-hung', openSashes: [0] },
    },
  },
  {
    id: 'dobbelte-facadedore',
    label: 'Dobbelte facadedøre',
    categoryId: 'dobbelte-facadedore',
    templateId: 'door-double',
    defaults: {
      dimensions: { width: 1.6, height: 2.1 },
      layout: { columns: 2, rows: 2 },
      openings: { type: 'side-hung', openSashes: [0, 1] },
    },
  },
  {
    id: 'halvanden-facadedor',
    label: 'Halvanden facadedør',
    categoryId: 'halvanden-facadedore',
    templateId: 'door-one-and-half',
    defaults: {
      dimensions: { width: 1.3, height: 2.1 },
      layout: { columns: 2, rows: 2, columnRatios: [0.65, 0.35] },
      openings: { type: 'side-hung', openSashes: [0] },
    },
  },
  {
    id: 'pladedor',
    label: 'Pladedør',
    categoryId: 'pladedore',
    templateId: 'door-panel',
    defaults: {
      dimensions: { width: 0.9, height: 2.1 },
      layout: { columns: 1, rows: 1 },
      openings: { type: 'side-hung', openSashes: [0] },
      glass: { type: 'clear', opacity: 0.2 },
    },
  },
  {
    id: 'halvdor',
    label: 'Halvdør',
    categoryId: 'halvdore',
    templateId: 'door-stable',
    defaults: {
      dimensions: { width: 0.9, height: 2.0 },
      layout: { columns: 1, rows: 2 },
      openings: { type: 'side-hung', openSashes: [0] },
    },
  },
  {
    id: 'sideparti',
    label: 'Sideparti',
    categoryId: 'sidepartier',
    templateId: 'door-sidepanel',
    defaults: {
      dimensions: { width: 0.6, height: 2.1 },
      layout: { columns: 1, rows: 2 },
      openings: { type: 'fixed', openSashes: [] },
    },
  },
  {
    id: 'terrassedor',
    label: 'Terrassedør',
    categoryId: 'terrassedore',
    templateId: 'door-single',
    defaults: {
      dimensions: { width: 0.9, height: 2.1 },
      layout: { columns: 1, rows: 2 },
      openings: { type: 'side-hung', openSashes: [0] },
    },
  },
  {
    id: 'vinduesdor',
    label: 'Vinduesdør',
    categoryId: 'vinduesdore',
    templateId: 'door-single',
    defaults: {
      dimensions: { width: 0.9, height: 2.1 },
      layout: { columns: 1, rows: 3 },
      openings: { type: 'side-hung', openSashes: [0] },
      glass: { type: 'clear', opacity: 0.85 },
    },
  },
  {
    id: 'dobbelte-terrassedore',
    label: 'Dobbelte terrassedøre',
    categoryId: 'dobbelte-terrassedore',
    templateId: 'door-double',
    defaults: {
      dimensions: { width: 1.6, height: 2.1 },
      layout: { columns: 2, rows: 2 },
      openings: { type: 'side-hung', openSashes: [0, 1] },
    },
  },
  {
    id: 'haeveskydedor',
    label: 'Hæveskydedør',
    categoryId: 'haeveskydedore',
    templateId: 'door-lift-slide',
    defaults: {
      dimensions: { width: 2.6, height: 2.2 },
      layout: { columns: 2, rows: 2 },
      openings: { type: 'lift-slide', openSashes: [1], amount: 0.5 },
    },
  },
  {
    id: 'drejekip-terrassedor',
    label: 'Dreje-kip terrassedør',
    categoryId: 'drejekip-terrassedore',
    templateId: 'door-tiltturn',
    defaults: {
      dimensions: { width: 0.95, height: 2.2 },
      layout: { columns: 1, rows: 2 },
      openings: { type: 'tilt-turn', openSashes: [0], amount: 0.4 },
    },
  },
  {
    id: 'drejekip-dobbelte-terrassedore',
    label: 'Dreje-kip dobbelte terrassedøre',
    categoryId: 'drejekip-dobbelte-terrassedore',
    templateId: 'door-tiltturn',
    defaults: {
      dimensions: { width: 1.6, height: 2.2 },
      layout: { columns: 2, rows: 2 },
      openings: { type: 'tilt-turn', openSashes: [0, 1], amount: 0.4 },
    },
  },
];

export const catalog = {
  categories,
  presets,
  templates,
  getCategory(id) {
    return categories.find((category) => category.id === id);
  },
  getTemplate(id) {
    return templates[id];
  },
  getPreset(id) {
    return presets.find((preset) => preset.id === id);
  },
  getPresetsByCategory(categoryId) {
    return presets.filter((preset) => preset.categoryId === categoryId);
  },
  getStepFlow(category) {
    if (!category) return [];
    return category.stepFlow || defaultStepFlows[category.kind] || [];
  },
};
