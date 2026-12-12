import { inicios, iniciosConMarcas, palabraEn, type Marca } from './sincroniaLectura';

type Palabra = { texto: string } & ({ nodo: Text; desde: number; hasta: number } | { icono: Element });

/** Lo que se oye, en orden: palabras del texto e iconos de pieza. Los números de jugada no se leen. */
function palabrasDe(texto: Element): Palabra[] {
  const salida: Palabra[] = [];
  const recorrido = document.createTreeWalker(texto, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(nodo) {
      if (!(nodo instanceof Element)) return NodeFilter.FILTER_ACCEPT;
      // Se leen aunque sean botones las jugadas, los términos del glosario y las menciones a diagramas.
      if (nodo.matches('.nj, .escuchar-parrafo, .guia-lectura')) return NodeFilter.FILTER_REJECT;
      if (nodo.matches('svg.pieza-icono[aria-label]')) return NodeFilter.FILTER_ACCEPT;
      return NodeFilter.FILTER_SKIP;
    },
  });
  for (let nodo = recorrido.nextNode(); nodo; nodo = recorrido.nextNode()) {
    if (nodo instanceof Element) {
      const pieza = nodo.getAttribute('aria-label')?.split(' ')[0];
      if (pieza) salida.push({ icono: nodo, texto: pieza });
      continue;
    }
    const palabra = nodo as Text;
    const jugada = palabra.parentElement?.closest('.jg');
    const vecino = jugada?.nextSibling;
    const puntuacion = vecino instanceof Text ? /^[.,;:]/u.exec(vecino.data)?.[0] ?? '' : '';
    for (const m of palabra.data.matchAll(/\S+/g)) {
      if (!/[\p{L}\p{N}]/u.test(m[0])) continue;
      salida.push({ nodo: palabra, desde: m.index, hasta: m.index + m[0].length, texto: m[0] + puntuacion });
    }
  }
  return salida;
}

/**
 * Un punto gris que se desliza por debajo del texto al ritmo del audio, como en Grau. Sirve para un párrafo
 * (el botón está dentro del <p>) y para una lista numerada (el botón está junto al <ol>).
 * Devuelve la función que lo quita. No guarda nada: el punto es un elemento efímero.
 * `alOir` recibe el elemento de cada palabra que empieza a sonar (el icono de una pieza o el padre del texto).
 */
export function iniciarGuia(
  boton: HTMLButtonElement,
  audio: HTMLAudioElement,
  alOir?: (elemento: Element) => void,
): () => void {
  const lista = boton.closest<HTMLElement>('.lista-con-lectura');
  const caja = lista ?? boton.closest<HTMLElement>('p');
  const texto = lista?.querySelector('ol') ?? caja;
  if (!caja || !texto) return () => {};
  const palabras = palabrasDe(texto);
  if (palabras.length === 0) return () => {};
  const textos = palabras.map((p) => p.texto);
  const estimados = inicios(textos);

  // Los instantes de la voz van junto al MP3. Hasta que llegan, o si faltan, vale la estimación.
  let marcas: Marca[] | undefined;
  let medidos: number[] | null | undefined;
  const pedido = new AbortController();
  fetch(boton.dataset.audio!.replace(/\.mp3$/u, '.json'), { signal: pedido.signal })
    .then((respuesta) => (respuesta.ok ? (respuesta.json() as Promise<Marca[]>) : undefined))
    .then((datos) => { marcas = datos; })
    .catch(() => {});

  /** Segundo en el que empieza cada palabra; el último elemento es la duración. */
  function tiempos(): number[] {
    if (medidos === undefined && marcas) medidos = iniciosConMarcas(textos, marcas, audio.duration);
    return medidos ?? estimados.map((fraccion) => fraccion * audio.duration);
  }

  const punto = document.createElement('span');
  punto.className = 'guia-lectura';
  punto.setAttribute('aria-hidden', 'true');
  caja.append(punto);

  const rango = document.createRange();
  let actual = -1;
  let cuadro = 0;

  function mover(i: number, intervalo: number, sinTransicion: boolean) {
    const palabra = palabras[i]!;
    let rect: DOMRect;
    if ('icono' in palabra) {
      rect = palabra.icono.getBoundingClientRect();
    } else {
      rango.setStart(palabra.nodo, palabra.desde);
      rango.setEnd(palabra.nodo, palabra.hasta);
      rect = rango.getClientRects()[0] ?? rango.getBoundingClientRect();
    }
    const base = caja!.getBoundingClientRect();
    const tamano = parseFloat(getComputedStyle(texto!).fontSize) || 16;
    const lado = punto.offsetWidth;
    const x = rect.left - base.left + rect.width / 2 - lado / 2;
    const y = rect.bottom - base.top - lado / 2 + tamano * 0.12;
    // Tarda un poco más que la propia palabra: así el punto se arrastra y se funde con el siguiente movimiento.
    const segundos = Math.min(0.7, Math.max(0.15, intervalo * 1.15));
    punto.style.transitionDuration = sinTransicion ? '0s' : `${segundos}s`;
    punto.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function seguir() {
    cuadro = 0;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const starts = tiempos();
      const i = palabraEn(starts, audio.currentTime);
      if (i >= 0 && i !== actual) {
        const primero = actual === -1;
        actual = i;
        mover(i, starts[i + 1]! - starts[i]!, primero);
        const palabra = palabras[i]!;
        const elemento = 'icono' in palabra ? palabra.icono : palabra.nodo.parentElement;
        if (elemento) alOir?.(elemento);
        if (primero) {
          void punto.offsetWidth; // fija la posición inicial antes de mostrarlo
          punto.classList.add('visible');
        }
      }
    }
    if (!audio.paused && !audio.ended) cuadro = requestAnimationFrame(seguir);
  }

  const arrancar = () => {
    if (!cuadro) cuadro = requestAnimationFrame(seguir);
  };
  audio.addEventListener('play', arrancar);
  audio.addEventListener('seeked', seguir);
  arrancar();

  return () => {
    pedido.abort();
    cancelAnimationFrame(cuadro);
    audio.removeEventListener('play', arrancar);
    audio.removeEventListener('seeked', seguir);
    punto.remove();
  };
}
