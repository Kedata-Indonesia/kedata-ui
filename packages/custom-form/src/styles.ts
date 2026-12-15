export const FORM_STYLES = `
.kdf-root, .kdf-root *, .kdf-root *::before, .kdf-root *::after { box-sizing: border-box; }
:host, .kdf-root {
  --kdf-background: 0 0% 100%;
  --kdf-foreground: 240 10% 3.9%;
  --kdf-card: 0 0% 100%;
  --kdf-primary: 221.2 83.2% 53.3%;
  --kdf-primary-foreground: 0 0% 100%;
  --kdf-secondary: 240 4.8% 95.9%;
  --kdf-secondary-foreground: 240 5.9% 10%;
  --kdf-muted: 240 4.8% 95.9%;
  --kdf-muted-foreground: 240 3.8% 46.1%;
  --kdf-destructive: 0 84.2% 60.2%;
  --kdf-border: 240 5.9% 90%;
  --kdf-input: 240 5.9% 90%;
  --kdf-ring: 221.2 83.2% 53.3%;
  --kdf-radius: 0.5rem;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  color: hsl(var(--kdf-foreground));
  background-color: hsl(var(--kdf-background));
  font-size: 14px;
  line-height: 1.4;
}
.kdf-root[data-kdf-preset="slate"] { --kdf-primary: 222.2 47.4% 11.2%; --kdf-primary-foreground: 210 40% 98%; --kdf-ring: 222.2 47.4% 11.2%; }
.kdf-root[data-kdf-preset="emerald"] { --kdf-primary: 160.1 84.1% 39.4%; --kdf-primary-foreground: 0 0% 100%; --kdf-ring: 160.1 84.1% 39.4%; }
.kdf-root[data-kdf-preset="rose"] { --kdf-primary: 346.8 77.2% 49.8%; --kdf-primary-foreground: 0 0% 100%; --kdf-ring: 346.8 77.2% 49.8%; }
.kdf-root[data-kdf-theme="dark"] {
  --kdf-background: 240 10% 3.9%; --kdf-foreground: 0 0% 98%; --kdf-card: 240 10% 5.5%;
  --kdf-primary: 217.2 91.2% 59.8%; --kdf-primary-foreground: 222.2 47.4% 11.2%;
  --kdf-secondary: 240 3.7% 15.9%; --kdf-secondary-foreground: 0 0% 98%;
  --kdf-muted: 240 3.7% 15.9%; --kdf-muted-foreground: 240 5% 64.9%;
  --kdf-border: 240 3.7% 15.9%; --kdf-input: 240 3.7% 15.9%;
}
.kdf-card { border-radius: var(--kdf-radius); border: 1px solid hsl(var(--kdf-border)); background: hsl(var(--kdf-card)); padding: 1.5rem; box-shadow: 0 1px 2px rgb(0 0 0 / 0.05); }
.kdf-header { margin-bottom: 1.25rem; }
.kdf-title { margin: 0; font-size: 1.5rem; font-weight: 600; line-height: 1.25; }
.kdf-description { margin: 0.375rem 0 0; font-size: 0.875rem; color: hsl(var(--kdf-muted-foreground)); }
.kdf-progress-wrap { margin-bottom: 1.25rem; }
.kdf-progress-meta { display: flex; justify-content: space-between; font-size: 0.75rem; color: hsl(var(--kdf-muted-foreground)); margin-bottom: 0.375rem; }
.kdf-progress-track { height: 0.5rem; border-radius: 9999px; background: hsl(var(--kdf-secondary)); overflow: hidden; }
.kdf-progress-bar { height: 100%; background: hsl(var(--kdf-primary)); transition: width 200ms ease; }
.kdf-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 1rem; }
.kdf-col-12 { grid-column: span 12 / span 12; } .kdf-col-6 { grid-column: span 6 / span 6; }
.kdf-col-4 { grid-column: span 4 / span 4; } .kdf-col-3 { grid-column: span 3 / span 3; }
@media (max-width: 640px) { .kdf-col-6, .kdf-col-4, .kdf-col-3 { grid-column: span 12 / span 12; } }
.kdf-field { display: flex; flex-direction: column; gap: 0.375rem; }
.kdf-label { font-size: 0.875rem; font-weight: 500; line-height: 1.25; }
.kdf-required { color: hsl(var(--kdf-destructive)); margin-left: 0.25rem; }
.kdf-input, .kdf-textarea, .kdf-select { width: 100%; border-radius: calc(var(--kdf-radius) - 2px); border: 1px solid hsl(var(--kdf-input)); background: hsl(var(--kdf-background)); color: hsl(var(--kdf-foreground)); padding: 0.5rem 0.75rem; font: inherit; font-size: 0.875rem; outline: none; }
.kdf-input:focus, .kdf-textarea:focus, .kdf-select:focus { border-color: hsl(var(--kdf-ring)); box-shadow: 0 0 0 2px hsl(var(--kdf-ring) / 0.2); }
.kdf-input:disabled, .kdf-textarea:disabled, .kdf-select:disabled, .kdf-btn:disabled, .kdf-rating-btn:disabled, .kdf-scale-btn:disabled, .kdf-switch-btn:disabled { opacity: 0.55; cursor: not-allowed; }
.kdf-input[aria-invalid="true"], .kdf-textarea[aria-invalid="true"], .kdf-select[aria-invalid="true"] { border-color: hsl(var(--kdf-destructive)); }
.kdf-textarea { min-height: 5.5rem; resize: vertical; }
.kdf-help { margin: 0; font-size: 0.75rem; color: hsl(var(--kdf-muted-foreground)); }
.kdf-error { margin: 0; font-size: 0.75rem; font-weight: 500; color: hsl(var(--kdf-destructive)); }
.kdf-choice-list { display: flex; flex-direction: column; gap: 0.5rem; }
.kdf-choice-item { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; cursor: pointer; }
.kdf-switch-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.625rem 0.75rem; border: 1px solid hsl(var(--kdf-border)); border-radius: calc(var(--kdf-radius) - 2px); }
.kdf-switch-btn { position: relative; width: 2.5rem; height: 1.375rem; border-radius: 9999px; border: none; background: hsl(var(--kdf-input)); cursor: pointer; padding: 2px; }
.kdf-switch-btn[data-checked="true"] { background: hsl(var(--kdf-primary)); }
.kdf-switch-thumb { display: block; width: 1.125rem; height: 1.125rem; border-radius: 9999px; background: hsl(var(--kdf-background)); transition: transform 150ms ease; }
.kdf-switch-btn[data-checked="true"] .kdf-switch-thumb { transform: translateX(1.125rem); }
.kdf-heading-block { padding-top: 0.5rem; } .kdf-heading-block h3 { margin: 0; font-size: 1.125rem; font-weight: 600; }
.kdf-divider { border: none; border-top: 1px solid hsl(var(--kdf-border)); margin: 0.5rem 0; }
.kdf-rating-row, .kdf-scale-row { display: flex; flex-wrap: wrap; gap: 0.375rem; }
.kdf-rating-btn, .kdf-scale-btn { display: inline-flex; align-items: center; justify-content: center; min-width: 2.25rem; height: 2.25rem; padding: 0 0.5rem; border-radius: calc(var(--kdf-radius) - 2px); border: 1px solid hsl(var(--kdf-input)); background: hsl(var(--kdf-background)); color: hsl(var(--kdf-foreground)); font-size: 0.875rem; font-weight: 500; cursor: pointer; }
.kdf-rating-btn[data-active="true"], .kdf-scale-btn[data-active="true"] { background: hsl(var(--kdf-primary)); color: hsl(var(--kdf-primary-foreground)); border-color: hsl(var(--kdf-primary)); }
.kdf-signature-box { border: 1px dashed hsl(var(--kdf-border)); border-radius: calc(var(--kdf-radius) - 2px); overflow: hidden; }
.kdf-signature-canvas { display: block; width: 100%; height: 140px; touch-action: none; cursor: crosshair; }
.kdf-signature-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 0.375rem 0.625rem; border-top: 1px solid hsl(var(--kdf-border)); background: hsl(var(--kdf-muted) / 0.4); font-size: 0.75rem; color: hsl(var(--kdf-muted-foreground)); }
.kdf-matrix-wrap { overflow-x: auto; border: 1px solid hsl(var(--kdf-border)); border-radius: calc(var(--kdf-radius) - 2px); }
.kdf-matrix-table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
.kdf-matrix-table th, .kdf-matrix-table td { padding: 0.5rem 0.75rem; border-bottom: 1px solid hsl(var(--kdf-border)); text-align: center; }
.kdf-matrix-table th:first-child, .kdf-matrix-table td:first-child { text-align: left; font-weight: 500; }
.kdf-repeater-list { display: flex; flex-direction: column; gap: 0.75rem; }
.kdf-repeater-row { border: 1px solid hsl(var(--kdf-border)); border-radius: calc(var(--kdf-radius) - 2px); padding: 0.875rem; background: hsl(var(--kdf-muted) / 0.2); }
.kdf-repeater-row-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.625rem; font-size: 0.75rem; font-weight: 600; color: hsl(var(--kdf-muted-foreground)); }
.kdf-calc-badge { display: flex; align-items: center; justify-content: space-between; padding: 0.625rem 0.875rem; border-radius: calc(var(--kdf-radius) - 2px); background: hsl(var(--kdf-secondary)); color: hsl(var(--kdf-secondary-foreground)); font-weight: 600; font-variant-numeric: tabular-nums; }
.kdf-actions { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid hsl(var(--kdf-border)); }
.kdf-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; height: 2.375rem; padding: 0 1rem; border-radius: calc(var(--kdf-radius) - 2px); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer; border: 1px solid transparent; }
.kdf-btn-primary { background: hsl(var(--kdf-primary)); color: hsl(var(--kdf-primary-foreground)); }
.kdf-btn-outline { background: hsl(var(--kdf-background)); color: hsl(var(--kdf-foreground)); border-color: hsl(var(--kdf-input)); }
.kdf-btn-ghost { background: transparent; color: hsl(var(--kdf-foreground)); height: 1.875rem; padding: 0 0.5rem; font-size: 0.75rem; }
.kdf-success-box { padding: 2rem 1.25rem; text-align: center; border-radius: var(--kdf-radius); border: 1px solid hsl(var(--kdf-border)); background: hsl(var(--kdf-muted) / 0.25); }
`
