/** Palabra culta, poco usada hoy o giro peninsular que aparece en la prosa de la traducción. */
export interface Palabra {
  id: string;
  palabra: string;
  definicion: string;
  /** Expresión regular (sin anclas) con las formas que se subrayan en el texto. */
  formas: string;
}

/** Ordenado alfabéticamente: es el orden en que se muestra en /diccionario/. */
export const diccionario: Palabra[] = [
  { id: 'a-la-altura-del-betun', palabra: 'A la altura del betún', definicion: 'En «dejar a alguien a la altura del betún», dejarlo en muy mal lugar o hacerlo quedar muy por debajo de otro.', formas: 'a la altura del betún' },
  { id: 'a-las-mil-maravillas', palabra: 'A las mil maravillas', definicion: 'Muy bien, de manera excelente.', formas: 'a las mil maravillas' },
  { id: 'a-priori', palabra: 'A priori', definicion: 'De antemano, antes de examinar el caso concreto.', formas: 'a priori' },
  { id: 'a-sus-anchas', palabra: 'A sus anchas', definicion: 'Con plena libertad o comodidad.', formas: 'a (?:sus|mis|tus|nuestras|vuestras) anchas' },
  { id: 'acomodaticio', palabra: 'Acomodaticio', definicion: 'Que se adapta o cede con facilidad.', formas: 'acomodatici[oa]s?' },
  { id: 'alardear', palabra: 'Alardear', definicion: 'Presumir de algo o exhibirlo con orgullo.', formas: 'alarde(?:ar|a|an|e|en)' },
  { id: 'aspaviento', palabra: 'Aspaviento', definicion: 'Gesto o demostración exagerada de un sentimiento.', formas: 'aspavientos?' },
  { id: 'autobombo', palabra: 'Autobombo', definicion: 'Elogio o publicidad que alguien hace de sí mismo.', formas: 'autobombos?' },
  { id: 'baluarte', palabra: 'Baluarte', definicion: 'Obra de fortificación. En sentido figurado, defensa firme.', formas: 'baluartes?' },
  { id: 'bastion', palabra: 'Bastión', definicion: 'Punto fuerte de una defensa o fortificación.', formas: 'basti[oó]n(?:es)?' },
  { id: 'cariz', palabra: 'Cariz', definicion: 'Aspecto que toma un asunto según cómo se desarrolla.', formas: 'cariz' },
  { id: 'caustico', palabra: 'Cáustico', definicion: 'Dicho de un comentario, mordaz o hiriente.', formas: 'c[aá]ustic[oa]s?' },
  { id: 'chaval', palabra: 'Chaval', definicion: 'Niño o muchacho.', formas: 'chaval(?:es|a|as)?' },
  { id: 'codo-con-codo', palabra: 'Codo con codo', definicion: 'Uno al lado del otro, en estrecha colaboración.', formas: 'codo con codo' },
  { id: 'compinche', palabra: 'Compinche', definicion: 'Compañero cercano o cómplice.', formas: 'compinches?' },
  { id: 'con-pies-de-plomo', palabra: 'Con pies de plomo', definicion: 'Con extrema cautela.', formas: 'con pies de plomo' },
  { id: 'de-un-plumazo', palabra: 'De un plumazo', definicion: 'De una sola vez, con una acción rápida o terminante.', formas: 'de un (?:solo )?plumazo' },
  { id: 'dejar-en-la-estacada', palabra: 'Dejar en la estacada', definicion: 'Abandonar a alguien en una situación difícil.', formas: 'dej(?:ar|a|an|ó) en la estacada' },
  { id: 'desembarazarse', palabra: 'Desembarazarse', definicion: 'Librarse de algo que estorba o supone una carga.', formas: 'desembaraz(?:arse|arnos|an|a)' },
  { id: 'diezmar', palabra: 'Diezmar', definicion: 'Reducir considerablemente el número de los integrantes de un grupo.', formas: 'diezm(?:ar|a|an|ad[oa]s?)' },
  { id: 'dispendio', palabra: 'Dispendio', definicion: 'Gasto excesivo de dinero u otros recursos.', formas: 'dispendios?' },
  { id: 'en-aras-de', palabra: 'En aras de', definicion: 'En favor de algo o con el fin de conseguirlo.', formas: 'en aras de' },
  { id: 'en-cuna', palabra: 'En cuña', definicion: 'Introducido entre otros elementos de modo que los separa o dificulta su movimiento.', formas: 'en cuña' },
  { id: 'entretanto', palabra: 'Entretanto', definicion: 'Mientras tanto, durante el tiempo intermedio.', formas: 'entretanto' },
  { id: 'fait-accompli', palabra: 'Fait accompli', definicion: 'Expresión francesa que significa «hecho consumado».', formas: 'fait accompli' },
  { id: 'forraje', palabra: 'Forraje', definicion: 'Alimento vegetal para el ganado.', formas: 'forrajes?' },
  { id: 'fragor', palabra: 'Fragor', definicion: 'Ruido estruendoso, especialmente el de un combate.', formas: 'fragor(?:es)?' },
  { id: 'fuero-interno', palabra: 'Fuero interno', definicion: 'Ámbito íntimo de la conciencia o del pensamiento.', formas: 'fuero interno' },
  { id: 'imbuido', palabra: 'Imbuido', definicion: 'Penetrado o influido por una idea o un sentimiento.', formas: 'imbuid[oa]s?' },
  { id: 'incordiante', palabra: 'Incordiante', definicion: 'Que molesta o causa fastidio.', formas: 'incordiantes?' },
  { id: 'lechoncillo', palabra: 'Lechoncillo', definicion: 'Cría pequeña del cerdo.', formas: 'lechoncillos?' },
  { id: 'maquinar', palabra: 'Maquinar', definicion: 'Tramar o idear algo con astucia.', formas: 'maquin(?:ar|ad[oa]s?|a|an)' },
  { id: 'medias-tintas', palabra: 'Medias tintas', definicion: 'Soluciones a medias, de alcance insuficiente o poco decididas.', formas: 'medias tintas' },
  { id: 'oscurantista', palabra: 'Oscurantista', definicion: 'Que dificulta la comprensión o se opone a difundir el conocimiento.', formas: 'oscurantistas?' },
  { id: 'pan-para-hoy', palabra: 'Pan para hoy y hambre para mañana', definicion: 'Solución de provecho inmediato que causa o agrava un problema futuro.', formas: 'pan para hoy y hambre para mañana' },
  { id: 'peinar-canas', palabra: 'Peinar canas', definicion: 'Tener el cabello canoso y, por extensión, haber alcanzado cierta edad.', formas: 'pein(?:ar|a|an) canas' },
  { id: 'pergenar', palabra: 'Pergeñar', definicion: 'Esbozar o preparar algo, a menudo con rapidez.', formas: 'pergeñ(?:ar|a|an|ad[oa]s?)' },
  { id: 'periplo', palabra: 'Periplo', definicion: 'Viaje largo o recorrido por varias etapas.', formas: 'periplos?' },
  { id: 'por-ende', palabra: 'Por ende', definicion: 'Por lo tanto, en consecuencia.', formas: 'por ende' },
  { id: 'quimerico', palabra: 'Quimérico', definicion: 'Ilusorio o prácticamente imposible de realizar.', formas: 'quim[eé]ric[oa]s?' },
  { id: 'rebuscado', palabra: 'Rebuscado', definicion: 'Excesivamente elaborado o poco natural.', formas: 'rebuscad[oa]s?' },
  { id: 'redundar', palabra: 'Redundar', definicion: 'Dar como resultado un beneficio o un perjuicio.', formas: 'redund(?:ar|a|an|e|en|ó)' },
  { id: 'soldado-raso', palabra: 'Soldado raso', definicion: 'Soldado sin graduación militar.', formas: 'soldado raso|soldados rasos' },
  { id: 'tocar-a-rebato', palabra: 'Tocar a rebato', definicion: 'Dar la alarma para convocar a la población ante un peligro. En sentido figurado, llamar a reaccionar con urgencia.', formas: 'toc(?:ar|a|an|ó) a rebato' },
  { id: 'zancadilla', palabra: 'Zancadilla', definicion: 'Acción de trabar las piernas a alguien para derribarlo. En sentido figurado, obstáculo que se pone a propósito.', formas: 'zancadillas?' },
];
