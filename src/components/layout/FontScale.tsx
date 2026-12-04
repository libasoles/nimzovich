import { useEffect, useState } from 'react';
import {
  CHANGE_EVENT,
  DEFAULT_SCALE,
  SCALE_STEPS,
  STORAGE_KEY,
  applyScale,
  readScale,
  stepScale,
  writeScale,
} from '../../lib/fontScale';
import styles from './FontScale.module.css';

/** A− / A+: tamaño del texto global (localStorage), sincronizado entre widgets y pestañas. */
export function FontScale() {
  // Se lee tras montar: el HTML estático sale igual para todos y no hay desajuste de hidratación.
  const [scale, setScale] = useState(DEFAULT_SCALE);

  useEffect(() => {
    const sync = () => {
      const current = readScale();
      applyScale(current);
      setScale(current);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === STORAGE_KEY) sync();
    };
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const min = scale <= SCALE_STEPS[0];
  const max = scale >= SCALE_STEPS[SCALE_STEPS.length - 1]!;

  return (
    <div className={styles.scale} role="group" aria-label="Tamaño del texto">
      <button type="button" aria-label="Achicar el texto" disabled={min} onClick={() => writeScale(stepScale(scale, -1))}>
        A<span aria-hidden="true">−</span>
      </button>
      <button type="button" aria-label="Agrandar el texto" disabled={max} onClick={() => writeScale(stepScale(scale, 1))}>
        A<span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
