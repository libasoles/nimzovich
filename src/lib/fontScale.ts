/** Escala del tamaño de texto, en porcentaje del tamaño base. Sólo estos pasos son válidos. */
export const SCALE_STEPS = [90, 100, 110, 125, 150] as const;
export const DEFAULT_SCALE = 100;
export const STORAGE_KEY = 'nimzovich:font-scale';
/** Mismo documento: avisa a los demás widgets (el evento `storage` sólo llega a otras pestañas). */
export const CHANGE_EVENT = 'nimzovich:font-scale-change';

/** Lee un valor guardado: lo acota al rango y lo ajusta al paso más cercano. */
export function parseScale(raw: string | null | undefined): number {
  const value = Number(raw);
  if (raw == null || raw.trim() === '' || !Number.isFinite(value)) return DEFAULT_SCALE;
  return SCALE_STEPS.reduce((best, step) => (Math.abs(step - value) < Math.abs(best - value) ? step : best));
}

/** Paso siguiente (+1) o anterior (-1); no pasa de los extremos. */
export function stepScale(current: number, direction: 1 | -1): number {
  const snapped = parseScale(String(current));
  const index = SCALE_STEPS.findIndex((step) => step === snapped);
  const target = Math.min(SCALE_STEPS.length - 1, Math.max(0, index + direction));
  return SCALE_STEPS[target]!;
}

export function readScale(): number {
  try {
    return parseScale(localStorage.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_SCALE;
  }
}

export function applyScale(scale: number): void {
  document.documentElement.style.setProperty('--font-scale', String(scale / 100));
}

/** Guarda y aplica; sin storage el cambio vale sólo en esta página. */
export function writeScale(scale: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(scale));
  } catch {
    // Sin storage: el render sigue correcto, sólo no persiste.
  }
  applyScale(scale);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
