# Enlazado de jugadas de la prosa

Cómo decide `src/lib/rehypeJugadasDePartida.ts` qué jugadas de un párrafo se vuelven botones (`button.jg.jg-partida`) y a qué partida, línea y media jugada llevan. Este documento reúne las heurísticas que se fueron ajustando a medida que aparecían párrafos del libro que no se enlazaban (o se enlazaban mal). El comportamiento que ve el lector está en [Diseño](diseno.md#capítulos); acá está el porqué y el cómo.

**Regla de oro:** el texto del libro no se toca. Si una jugada no es clickeable, el arreglo está en la heurística, nunca en el capítulo.

## Vocabulario

- **Apartado:** lo que hay entre dos subtítulos. Una jugada solo se enlaza a partidas de su apartado.
- **Partida:** una `<PartidaDelLibro id=…/>` (datos en `ejemplos.ts`, con una o varias líneas).
- **Bloque:** un párrafo o renglón del apartado.
- **Partida del texto:** una secuencia que la prosa describe y que ninguna partida juega tal cual. No existe en `ejemplos.ts`: el id lleva las jugadas (`jugadas:e4 e5 Nf3 …`, ver `partidaDeProsa.ts`) y el tablero fijo las reproduce.
- **Vecinas de un bloque:** la partida que lo precede (su comentario) y la que lo sigue (la línea que la anuncia). Un bloque habla de ellas, no de otras partidas del apartado.

## Cómo se leen las jugadas (`jugadasDe`)

`rehypeFigurinas` marca las jugadas (`.jg`) y los números (`.nj`, y `.nj-puntos` para «9…»). De ahí se deduce, para cada jugada, número y color: un número impreso fija el contador; «…» o `nj-puntos` indican negras; después de cada jugada se avanza el color. También se anotan dos banderas, que deciden casi todo:

- `numerada`: el número va impreso justo antes («9. exd5»).
- `pegada`: entre la jugada anterior y esta solo hay espacios o comas.

`continua(previa, siguiente)` dice si una jugada sigue a la anterior dentro de la misma secuencia: número y color correlativos, **y** una blanca debe llevar su número impreso, **y** una negra debe llevar número o ir pegada a la blanca. Con eso se cortan, a propósito, «tanto el avance d3 como d4» y «1. h4, seguido de h5». `tramoDesde` junta las jugadas que se encadenan.

## Catálogo de casos y reglas

Los tests están en `src/lib/rehypeJugadasDePartida.test.ts`.

### 1. Jugada que la partida también juega

Ejemplo: **`7. d5 ♘e7`** bajo la partida. Se enlaza si **número + color + SAN** coinciden con alguna línea.

- Si hay varias líneas o partidas posibles: se sigue la línea de la jugada anterior; si no, la partida más cercana (por posición en el árbol) y su primera línea.
- Si la jugada que sigue continúa la secuencia, se prefiere la línea que también juega esa siguiente («3… Dxd5, sigue 4. Cc3, y si 3… Cxd5, 4. e4» elige la línea correcta por la segunda jugada).
- **Continuación del bloque anterior:** una jugada que sigue, media jugada tras media jugada, al último enlace del bloque anterior (o de la jugada anterior del mismo bloque) sigue esa partida aunque no sea vecina. Caso del libro (capítulo 3, diagrama 30): «**1. ♖xg7+**», «El objetivo es "h7".», «**1… ♔xg7 2. ♖c7+ ♔h8 3. ♕xh7++**»: con el esquema del diagrama 30 sin «g4» como vecina, la regla siguiente descartaba la partida del diagrama 30 y la secuencia quedaba sin enlazar. Vale también para una **línea hermana** que comparte el camino con la del último enlace («Así, después de 2… ♔f8, 3. ♕h6+ …» tras 1… ♔xg7 2. ♖c7+ ♔h8 3. ♕xh7++: la línea 2… ♔f8 de la misma partida). Y «Si 2… ♔f8, también habría ganado 3. ♕xh7», que la partida no juega, es una variante que parte de la línea enlazada de una partida con posición propia (si el bloque no menciona un diagrama; si lo menciona, parte de él).
- Un bloque habla de sus vecinas. Una jugada que solo juega una partida *no vecina* se le lleva únicamente si llega por el mismo camino que la vecina. Si la vecina llega a esa posición por otro camino («4… ♘e4» tras 1. e4 e5 2. f4), es una variante de la vecina, no una jugada de la otra partida. (Error que hubo: «4… Ce4» saltaba a otra partida del apartado.)

### 2. Variante: jugada numerada que la partida no juega

Ejemplos: «4… ♗d7 pierde un peón tras 5. exd5 ♘xd4»; **«Si 9. exd5, entonces 9… ♘b6»**; **«O 3. e5 ♘d5 4. c4 ♘b6 5. d4 d6»**.

La variante parte de la posición de la partida *justo antes* de esa jugada y sigue mientras cada jugada continúe a la anterior y sea legal (`legales`). El resultado es una partida del texto cuyo id lleva el prefijo de la línea base más la variante.

- **Base:** de los bloques ya armados (`variantes`, de la última a la primera) y, al final, la línea de la partida. Así una alternativa («5… ♗h5?») parte de donde corresponde y una continuación («6. ♕xf3») sigue a la variante que le toca.
- **Quién da la base (`anterior`):** la línea de la jugada ya enlazada en el mismo bloque. **Si el bloque no tiene ninguna**, el respaldo es la partida vecina: primero la que lo **precede** («Si 9. exd5…» en el comentario de la 9. Ad3) y, si no hay, la que lo **sigue** («O 3. e5 …» antes de la línea que anuncia a la partida de Yates). La legalidad de la secuencia completa desde la posición inicial es la red de seguridad contra bases equivocadas.
- **La partida vecina deja de ser base si en medio se abrió una secuencia propia de la prosa.** Un bloque habla de la partida que lo precede solo mientras no aparezca, entre ambos, una línea «1. e4 e5 2. ♘f3 …» que ninguna partida del apartado juega. Caso del libro (capítulo 1, apartado 7): tras el Gambito Central, «Veamos un ejemplo en el Gambito Evans: **1. e4 e5 2. ♘f3 ♘c6 3. ♗c4 ♗c5 4. b4**» y luego «como sucedería tras 4… ♗xb4 5. c3» o «si 6. ♘xe5, entonces 6… ♕g5». Con la partida del Gambito Central de base, «4… ♗xb4» era legal (el alfil de f8 ya tenía la diagonal libre) y el tablero mostraba 1. e4 e5 2. d4 exd4 3. c3 ♘c6 4. cxd4 ♗xb4: otra apertura. Ahora esas jugadas quedan para la variante de la secuencia de la prosa más reciente (caso 3), que además se elige por posición en el bloque: «6… ♕g5 … (o 1. e4 e5 2. f4 ♗c5)» habla de la secuencia anterior, no de la que se abre después en el mismo párrafo. La legalidad por sí sola no detecta una base equivocada: hay que mirar de qué línea habla el bloque.
- **Negra sin número** pegada a la blanca que la partida sí juega («3. ♘c3 ♘f6» donde la partida responde otra cosa) también abre variante.
- **Vuelta atrás en la línea de la partida** («… 9. ♘c3 f5. O bien 6. ♗xc6 ♗xc6 7. ♘c3»): una numerada cuya media jugada es ≤ la de la anterior y que no la continúa abre su propia posición, aunque sus primeras jugadas coincidan con la línea.
- **No se enlaza** (porque la posición no se puede conocer): una blanca que sigue a otra con la respuesta negra omitida («6. g4 y 7. ♘xe5»); una jugada de una secuencia que continúa a otra no jugada por la partida (es de esa secuencia); una jugada con su anterior ausente.

### 3. Secuencias de la prosa que empiezan en «1.» (partidas del texto)

Ejemplo: «1. e4 c5 2. ♘f3 ♘f6», la apertura de Tarrasch 1912, un diagrama descrito en texto.

- Si no se juega entera en una línea de una partida del apartado, forma su propia partida del texto, aunque las primeras jugadas coincidan: el tablero muestra lo que describe la prosa.
- **Renglones de solo jugadas** («**4. ♘f3**», «4… ♘c6 5. d3») que siguen en número y color a la última secuencia la **extienden**, aunque haya prosa en medio. Esos renglones tienen audio aunque tengan menos de cuatro palabras.
- **Repeticiones sueltas** («(9. d5)») más adelante en el apartado se enlazan, pero **solo a la línea más reciente que empezó en «1.»**. Una anterior, no. Una posterior sí («…d6 y proseguir …f6» antes de la línea).
- **No** se enlaza la mención en el bloque que sigue inmediatamente a la línea donde se juega («3. d4» en el comentario): el tablero ya está ahí.
- **Variantes de una secuencia de la prosa** («3… d6» tras «1. e4 e5 2. ♘f3 ♘c6 3. d4 exd4!»; «En caso de 7. ♗b3, sigue 7… ♘e4» tras la última jugada de la línea): se arman desde la secuencia más reciente. Exigen al menos dos jugadas encadenadas; una sola («Para impedir 4… ♕h4+») no es una línea.

### 4. Jugadas de un solo bando

Ejemplo: «4… d6 y proseguir con …♘f6, …♗e7, …O-O, …♖e8 y …♗f8».

El libro enseña una idea, no una partida: no se inventan las respuestas del otro bando. La racha (mismo color, número creciente) parte de la línea hasta su primera jugada y juega solo las nombradas. En el id van como `b:SAN` / `w:SAN` (`jugadas:e4 e5 … Nxd4 b:d6 b:Nf6`) y `replayGame` deja jugar al bando indicado aunque no le toque. Sigue mientras la jugada sea posible en el tablero.

### 5. Diagrama del libro con su línea

Ejemplo (capítulo 2): «Volvamos al diagrama 15. Supongamos que las negras juegan el alfil hacia atrás. **1… ♗b6** … **2. ♕d2 0-0 3. 0-0-0 h6?**» y, a continuación, `<DiagramaDelLibro id="diagrama-16"/>`.

Un `<DiagramaDelLibro>` cuyo ejemplo parte de una posición propia (`startFen`, en el ejemplo o en alguna línea) cuenta como partida del apartado: sus jugadas se enlazan igual que las de una `<PartidaDelLibro>`. Los diagramas que parten de la posición inicial quedan fuera a propósito: ya los cubren las partidas del texto (caso 3) y mezclarlos cambiaba enlaces que estaban bien. Las variantes (caso 2) solo parten de estos diagramas en el caso 9.

### 6. Posición descrita en la prosa

Ejemplo (capítulo 2): «Consideremos una posición esquemática. Blancas: torres en "f1" y "d2", caballo en "d4". Negras: rey en "f8", torre en "c8", alfil en "d8", peón en "f6". El juego puede seguir así: **1. ♘e6+ ♔~ 2. ♘xd8 ♖xd8 3. ♖xf6**». Otros: «Blancas: ♖g1, ♗e3, ♙h2. Negras: ♔h7, ♙h6» (capítulo 2) y las posiciones de «Blancas: … Negras: …» de *La séptima y octava filas*.

El libro no dibuja esa posición, así que no hay diagrama que registrar. Se escribe en `ejemplos.ts` (`esquema-…`, con `startFen` y las líneas que el texto juega, sin «Diagrama N.» en el título) y se la marca en el capítulo con `<PosicionDelTexto id="…" />`, un componente que no dibuja nada, justo antes del párrafo que la describe. `rehypeJugadasDePartida` la trata como una partida del apartado que no parte de la posición inicial (caso 5), y el tablero fijo la abre al tocar la jugada.

- **Reyes que el texto no nombra:** `replayGame` le suma al bando sin rey uno oculto, en la casilla vacía que menos piezas rivales alcanzan, y lo quita de cada FEN que muestra. En esas posiciones el tablero no se puede mover (no hay juego libre). Limitación: el rey oculto puede caer en la casilla de una jugada del texto (capítulo 5, «1. ♖a1» con el rey blanco oculto en «a1»); esa jugada no se puede escribir en el esquema y queda sin enlazar.
- **Jugadas que el texto omite:** «1. ♗d4 y 2. ♖g7+» salta la respuesta negra; la línea la escribe con `w:` (`['Bd4', 'w:Rg7+']`), como en el caso 4. Si el libro deja libre una jugada («♔~»), se elige una y se la documenta en un comentario de `ejemplos.ts`, **y siempre se dibujan flechas hacia todas las casillas posibles**: celestes a las que el bando tenía a su alcance y verde a la elegida (ver «Flechas»). Así el lector ve que la jugada es una entre varias y no una invención. Una sucesión de jugadas de un solo bando no es una jugada libre: se escribe con `w:` / `b:` y no lleva flechas.
- **Flechas:** `flechas` de la línea (clave: media jugada, 0 es la posición de partida) dibuja flechas de una casilla a otra (celestes; verde la jugada que el libro sigue). En el esquema de la columna «f», tras 1. ♘e6+ salen del rey hacia las casillas que no eligió el libro. Es obligatorio en toda jugada libre («~»): se incluyen todas las casillas legales a las que podía ir la pieza, no solo las que parecen razonables.
- **Descripción:** el tramo de la prosa que da la posición («Blancas: …», «En la posición …») va en un `<span class="pos-texto">` hasta la primera jugada numerada. Al oírlo, el tablero fijo ya muestra la posición, sin esperar a la primera jugada. Sin esas palabras («Primer ejemplo: ♔g1 (blancas) – ♖e8 (negras)», «consideremos la posición siguiente: ♔h5, ♙a4 … (blancas) – …»), el tramo empieza en la primera pieza con casilla, siempre que antes de la primera jugada o botón aparezca «(blancas)». Casos del libro: capítulo 6, «Primer ejemplo» y «Segundo ejemplo» (antes no tenían esquema y el lector solo veía casillas sueltas sobre un tablero vacío); capítulo 4, «Por último, consideremos la posición siguiente», cuyas piezas iban a otro esquema del apartado. Test: «marca una lista «… (blancas) – … (negras)» sin «Blancas:»…».
- **Dónde va el marcador:** justo antes del párrafo que describe la posición. Si ese párrafo abre con jugadas de la partida anterior («Tras el cambio indirecto … 1. h5+ ♔h6 …») y la posición se describe después, el marcador va **después** del párrafo: así la partida anterior y el esquema siguen siendo las dos vecinas del bloque. Caso del libro (capítulo 4, el peón pasado alejado): con el marcador antes, la secuencia del diagrama 62 perdía cuatro de sus jugadas.
- **Un diagrama nombrado de paso:** si el párrafo que describe la posición también menciona un diagrama («…(véase diagrama 62). Otro ejemplo es el siguiente: ♔g3, …»), esa mención no se vuelve la partida vecina de los bloques que siguen. El bloque que va justo después de un `<PosicionDelTexto/>` habla de su esquema. Caso del libro (capítulo 4, el sacrificio de desvío): sin esto, la línea en negrita «1. ♔f4! ♔h4 2. ♔e5 ♔h3» enlazaba solo la primera jugada al esquema y dejaba sin enlazar las otras tres. Test: «un diagrama que nombra de paso…».
- **Posición modificada de un diagrama:** «Supongamos que, en el diagrama 153, el caballo negro se encuentra en "c5"…» o «Imaginemos que en el diagrama 16, los alfiles…». El esquema lleva la posición modificada y el marcador va antes del párrafo: el tramo empieza en «Supongamos que» / «Imaginemos que» (también en minúscula) y sus casillas se iluminan sobre el esquema, no sobre el diagrama que nombra. Casos del libro: diagramas 16, 57 (alfiles), 144 (impreso «131», ver «Diagrama con errata»), 153, y la torre en «c8» del capítulo 3.
- **Lista de piezas sin marcador (por contenido):** una lista «♔d3, ♖f1, … (blancas) – … (negras)», «Blancas: … Negras: …» o «(blancas: ♔d1, ♖h4; negras: …)» que no marcó un `<PosicionDelTexto/>` lleva la posición de la partida o el esquema del apartado (el más cercano) que tiene **todas** esas piezas en esas casillas, en la posición de partida de una línea o más adelante (`marcarPorContenido`, `listasDePiezas`, `posicionConPiezas`). La lista necesita dos piezas o más, separadas solo por comas, «y» o el bando, y nombrar el bando. Sin coincidencia completa no se marca nada. Antes de esta regla esas piezas se iluminaban sobre la última jugada enlazada del elemento anterior (otra partida). Casos: Rosselli – Rubinstein («se llegó a la posición siguiente», línea 55… f4), el mate en tres del jaque descubierto, «♔e5, ♖g1, ♙d5 (blancas) – …» (refugio en d6), la torre activa del capítulo 6, la base «d6» del capítulo 9, el peón alejado del capítulo 4, «(blancas: ♔d1, ♖h4; …)» y el «Negras:» en un párrafo aparte de los peones colgantes. Así basta un marcador por esquema aunque la lista no sea el primer bloque que lo sigue.
- **Dos posiciones en un párrafo:** el tramo de la primera termina donde empieza la lista de la segunda («Veamos: ♗h1 (blancas) – ♗c6, ♔b7 (negras)… Veamos: ♖g6 (blancas) – …»; capítulo 6, «♔e1, ♘b3…» y «♔e2, ♘c2…»). El segundo esquema lleva su marcador **después** del párrafo y su lista se marca por contenido. Una jugada numerada que sigue a una lista («Después de 1. ♘d4») va a la posición de esa lista aunque otra del apartado juegue lo mismo. Test: «separa dos posiciones de un mismo párrafo…».
- **Rachas:** las jugadas blancas seguidas de un esquema («1. ♘e6+ ♔~ 2. ♘xd8») parecen una racha del caso 4. Si la línea de un esquema las juega tal cual, se enlazan como cualquier jugada y no pasan por `enlazarRachas`.

Tests: «abre una posición descrita en la prosa…» y «lleva cada secuencia de un esquema a su línea…».

### 7. Diagrama mencionado en la prosa

Ejemplo (capítulo 2, «Las columnas abiertas»): «…que es el objetivo de ataque (véase diagrama 25, y también partida número 5, **Haken – Giese**, página 44)». El diagrama 25 es una `PartidaDelLibro` de `ejemplos.ts` que puede estar en otro apartado.

Una mención «diagrama N» cuyo ejemplo (título «Diagrama N. …») parte de una posición propia (`startFen`) y no está dibujado en el apartado cuenta como una partida del apartado **desde el bloque que lo menciona** (`mencionado` en `Partida`): las jugadas numeradas que siguen y coinciden con alguna de sus líneas se enlazan a él. Lo que precede a la mención no. Si el apartado ya tiene esa partida, no se agrega nada. El texto que describe otro tablero (una posición descrita, una secuencia desde «1.») sigue ganando por cercanía y por las reglas de las vecinas. Los diagramas que parten de la posición inicial quedan fuera, como en el caso 5.

En el audio, la mención `button.ref-diagrama` hace que el tablero fijo pase al diagrama y se abra si estaba cerrado (`mencion` en `IrA`); si el lector lo desfija mientras sigue el audio, las menciones siguientes no lo vuelven a abrir; el destino sale de `#posiciones-de-diagramas` de la página. Tests: «toma el diagrama mencionado como posición de las jugadas que siguen…».

### 8. Jugadas sueltas, sin número

Ejemplo (capítulo 3, apartado 2): «En la posición del diagrama 27 las blancas eligen como objetivo de ataque la casilla "c7". Después de **...♖c8**, ataque y defensa se equilibran, … supongamos que las blancas tuviesen un alfil en "g3" y las negras un caballo en "g6", entonces se habría logrado el propósito. O bien un alfil en "f1" (en lugar de "g3"), en cuyo caso, con **♗a6** se desplazaría la pieza defensora.»

El libro nombra jugadas sin número. `jugadasDe` las descarta (sin número no hay color ni orden), así que las lee `jugadasSueltas` y las enlaza `enlazarSueltas`, al final de `enlazar`. Es la regla más conservadora del archivo: ante la duda, no se enlaza.

- **Qué cuenta como jugada suelta.** Un `.jg` que precede a la primera jugada numerada del bloque y que lleva la figura de una pieza, un «…»/«...» o es un enroque. Una casilla sola («"g3"», «h3, f3 y g4», «b4, a4, b5, a5») nunca lo es: `rehypeFigurinas` también marca esas casillas como `.jg`, pero sin figura ni puntos no hay notación inequívoca de jugada. Una enumeración sin «…» (la coma o la «y» pega una jugada con otra, como en «Blancas: ♖g1, ♗e3, ♙h2») es una posición descrita, no jugadas.
- **Color.** «…» fija las negras. Sin «…», el color es el de quien juega en la posición vigente (el de la jugada de la línea con la que coincide).
- **Posición vigente (`anclasDe`).** Solo la fija un ancla explícita: una partida o esquema que parte de una posición propia (no de la inicial) y que (a) el texto menciona («posición del diagrama 27», mecanismo `mencionado`, en el bloque o en uno anterior) o (b) acompaña al bloque, es decir, sin otro bloque de texto de por medio (un `<PosicionDelTexto/>` justo antes o después, aunque haya un `<Diagram>` en el medio). Sin ancla no se enlaza nada.
- **Legalidad y cursor.** La jugada se enlaza solo si es la siguiente de la línea que lleva el cursor del bloque o la primera de alguna línea de un ancla (por construcción es legal en esa posición). El cursor nace al enlazar una jugada: tras «...♖c8» (diagrama 27, línea `['Rc8']`), la próxima jugada suelta se busca en la posición que sigue. Si la siguiente no es la que juega la línea, se busca como primera jugada de otro ancla (la posición con el alfil en f1, línea `['Ba6']`); si tampoco, no se enlaza y el cursor se pierde.
- **No se inventan jugadas.** Con el alfil en g3 y el caballo en g6 el libro dice que «se habría logrado el propósito» sin jugar nada: el esquema (`esquema-diagrama-27-alfil-g3`, línea sin jugadas) se registra para completar la posición, pero ningún botón lleva a él.

Datos del caso 27 (`ejemplos.ts`): `diagrama-27` (el diagrama 27, juegan negras, línea `['Rc8']`), `esquema-diagrama-27-alfil-f1` (posición tras ...♖c8 con un alfil blanco en f1, línea `['Ba6']`) y `esquema-diagrama-27-alfil-g3` (con el alfil en g3 y el caballo negro en g6, sin jugadas). Los tres se marcan con `<PosicionDelTexto/>` después del párrafo, antes del `<Diagram>`; si se pusieran antes, «el bloque que sigue a una posición descrita» ignoraría la mención del diagrama 27 y `marcarPosicion` envolvería el comienzo del párrafo («En la posición …»).

**Efecto colateral que hubo que cerrar.** Al registrar el diagrama 27 como partida del apartado, su «1... ♖c8» coincidía por número y color con el «sigue 1... ♖c8» del texto del diagrama 30 («si 1. ♖d7 (amenazando 2. ♖1c7), sigue 1... ♖c8»). Regla: la primera jugada negra de una posición propia no puede ser la respuesta a una blanca del mismo número que el bloque ya nombró. De paso corrige un enlace que ya estaba mal: en el capítulo 9, «después de 11. ♔f1 0-0!» llevaba «0-0!» al diagrama 120a en vez de a la partida del texto donde ya estaba «11. ♔f1».

Casos del libro que enlaza (todo el libro; el resto del texto quedó igual): cap. 3 «...♖c8», «♗a6» y «♖1d4» (esquema modificado); cap. 8 (`el-jaque-descubierto`) «♖b8+?, por ...♖f8+» (línea del diagrama 111); cap. 9 (`la-cadena-de-peones`) «...fxe4» y «...f4» (diagrama 122); cap. 7 (`la-clavada`) «...h5» (diagrama 88). Tests: bloque «jugadas sueltas, sin número (caso 8)».

### 9. Variante que parte de un diagrama con posición propia

Ejemplo (capítulo 3, apartado 2, diagrama 30): «Con el peón en "g4", sin embargo, las cosas no son tan fáciles, pues si **1. ♖d7** (amenazando 2. ♖1c7), sigue **1... ♖c8**. O bien, si **1. ♖1c4** (con la amenaza 2. ♕f7+), **1... ♖f8**.» Ninguna línea juega esas jugadas, y el caso 2 solo sabía partir de partidas que arrancan en la posición inicial, así que no se enlazaba nada y el tablero fijo no mostraba la posición.

Ahora la variante parte del diagrama que **el propio bloque menciona** («En el diagrama 30 tenemos…») y que tiene posición propia (`startFen`). El id es `variante:<FEN>|<jugadas>` (`idDeVariante` en `partidaDeProsa.ts`; `TableroFijo` lo arma con `startFen`). Reglas, todas conservadoras:

- Solo el diagrama que el bloque nombra; nunca el vecino por cercanía. Si el bloque modifica la posición («Supongamos que, en el diagrama 153, el caballo negro se encuentra en "c5" en lugar de "f6"»: «supongamos» o «en lugar de»), no se enlaza: el diagrama ya no es esa posición. Caso real que lo motivó (capítulo 6).
- Una variante nueva solo si la numeración coincide con la posición de partida del diagrama (`desfase`: «1.» con blancas, «1…» si la FEN es de negras); si no, se descarta.
- Una continuación («1... ♖c8») se agrega a la variante anterior del mismo diagrama, con las mismas reglas de legalidad que el caso 2. Las amenazas entre paréntesis («2. ♖1c7») no se enlazan: la posición con la respuesta omitida no se conoce.

Test: «lleva las variantes «si 1. ♖d7 …» al diagrama 30 que el bloque menciona» y «no parte del diagrama mencionado si el bloque modifica su posición». Nuevos enlaces en todo el libro: capítulo 3 (diagrama 30 y diagrama 31, «1. ♕h4 … 1… e3+»), capítulo 4 (diagrama 69, «1. ♔g3»).

### 10. Jugada hipotética: una flecha, sin jugarla

Ejemplo (capítulo 3, apartado 4): «…pues de no ser así, **3... ♔g8** impediría la captura del alfil.» El libro nombra una jugada que no se juega. El botón no lleva a una variante donde la jugada ya está hecha: lleva a la posición **justo antes** de ella (la de la línea del libro, por ejemplo `esquema-cuarto-caso` en la media jugada 5) y agrega `data-flecha="f8g8"`. El tablero fijo dibuja esa flecha (celeste) sobre la posición, sin mover la pieza. Al avanzar o retroceder con las flechas del tablero, o al tocar otra jugada, la flecha desaparece.

Cuándo es una hipótesis (`hipoteticas`): la **única** variante del bloque (caso 2 o 9), con **una sola jugada**, y el bloque no deja otras jugadas numeradas sin enlazar. Con dos o más jugadas encadenadas («Si 9. exd5, entonces 9… ♘b6») el libro cuenta una línea y se juega como antes; lo mismo si el bloque trae varias variantes o jugadas que no se pueden enlazar («si 1. ♖d7 (amenazando 2. ♖1c7), sigue 1... ♖c8»). Las casillas citadas («"f8" o "c8"») no cuentan como jugadas.

También es hipótesis una jugada de las negras con «…» y sin número que sigue, en el mismo bloque y sin otra jugada de por medio, a la última jugada blanca de una secuencia de la prosa (`enlazarHipotesisAlFinal`). Caso del libro (capítulo 4, apartado 1): «(por ejemplo: 1. e4 e5 2. d4 exd4 3. ♕xd4) … si las negras juegan **...f5**, eliminando el peón blanco central». Lleva a la posición tras 3. ♕xd4 con la flecha f7-f5. Test: «si las negras juegan ...f5».

El botón de una hipótesis no se subraya cuando el tablero llega a esa posición por otro camino (`[slug].astro`): solo cuando es el que se tocó. Efecto en el libro: 71 jugadas (anotaciones como «Era mejor 18… ♖d8», «Se amenazaba 9. ♖a3» y «también habría ganado 3. ♕xh7»). Tests: «jugadas hipotéticas: una flecha, sin jugarlas».

### 11. Jugada a elección de dos piezas: una flecha por pieza

Ejemplo (capítulo 4, el peón pasado): «Así, por ejemplo, **1... d4 2. ♘(♗)xd4** y, de pronto, todas las fuerzas negras cobran nueva vida» (diagrama 48, PDF 59). El libro no elige entre el caballo y el alfil.

- `rehypeFigurinas` reconoce `♘(♗)xd4` como **una** jugada (`span.jg.jg-ambigua`): la primera pieza, la alternativa entre paréntesis (`span.jg-alt`) y el destino. El texto no cambia, y el número («2.») queda marcado como tal.
- `jugadasDe` no la incluye: no continúa secuencias ni abre variantes (sin esto, «1... d4 2. ♘xd4» jugaba la captura y el tablero elegía una pieza por el lector). `jugadasConAmbiguas` la devuelve con `alternativa` («Bxd4»).
- `enlazarAmbiguas` la enlaza si la jugada anterior es un botón que continúa a esta, de una partida registrada del apartado: lleva a la posición que deja esa jugada (aquí `diagrama-48`, ply 1) y agrega `data-flecha="b3d4 f2d4"`, una flecha por pieza. `data-flecha` admite varias flechas separadas por espacio; `TableroFijo` las dibuja (celestes) solo mientras se mira esa posición.
- La jugada anterior («1... d4») se juega: `diagrama-48` (`ejemplos.ts`, posición propia, línea `['d4']`) se marca con `<PosicionDelTexto/>` **después** del párrafo, como el diagrama 27 (caso 8), para no pisar la mención «Volvamos de nuevo al diagrama 48».

Tests: «jugada a elección de dos piezas: una flecha por pieza».

### 12. Alternativas a la última jugada negra: una flecha por jugada

Ejemplo (capítulo 4, Leonhardt – Nimzovich): «**9. b3 d5**» y, en el párrafo siguiente, «También sería jugable ...♖e8 y ...♗f8, con intención de restringir al peón "e" blanco.» (`enlazarAlternativas`).

- Solo si el párrafo viene justo después de un renglón con jugadas enlazadas cuya última es negra, **abre** con «(también) sería / era / habría sido jugable / posible / preferible / mejor», y todas sus jugadas sin número son de las negras («…»). Sin esa frase no se enlaza: «Amenaza ...♖a7, seguido de ...♖xa6» (capítulo 3) y «Y después de ...♘c6 y ...♕f6» (capítulo 5) siguen la jugada anterior, no la reemplazan. Una versión sin la frase enlazó cinco pasajes ajenos.
- Cada botón lleva a la posición **previa** a esa última jugada (aquí tras 9. b3, ply 17) y agrega `data-flecha` con una flecha por alternativa (`f8e8 e7f8`); ninguna se juega. La flecha de una jugada puede suponer las anteriores del párrafo (la del alfil sale de e7 a f8, libre tras ...♖e8): se calcula con `b:` tras ellas. Si alguna no es legal, no se enlaza ninguna.
- La base puede ser una partida del apartado o una secuencia de la prosa (`jugadas:…`).

Tests: «alternativas a la última jugada negra del renglón anterior».

### 13. Variante corta entre paréntesis: flechas, sin jugarla

Ejemplo (capítulo 4, Leonhardt – Nimzovich): «Después de la variante 33. ♔xg2 (**en caso de 33. ♖xg2?, seguiría 33... ♕c6**) 33... ♕c6+ 34. ♔f1 …» (`cortasEntreParentesis`).

- Una variante de **una o dos jugadas** (`MAXIMO_CON_FLECHAS`; decisión del usuario, «hasta nuevo aviso»: 2) que empieza dentro de un paréntesis no se juega. Todos sus botones llevan a la posición justo antes de la primera y el tablero dibuja una flecha por jugada: celeste las blancas, verde las negras (`data-flecha="g3g2 d7c6:verde"`). Al tocar otra cosa, desaparecen.
- Se deja jugada si la segunda jugada parte de donde llegó la primera o llega adonde salió: una flecha sobre la posición previa engañaría.
- Fuera de paréntesis, una variante de dos jugadas («Si 9. exd5, entonces 9… ♘b6») sigue jugándose; con una sola, es una hipótesis (caso 10). La línea principal que sigue al paréntesis («33... ♕c6+ 34. ♔f1 …») no cambia.
- Efecto en el libro (a la hora de escribir esto): 14 variantes en `el-centro-y-el-desarrollo`, `el-peon-pasado`, `el-peon-doblado-y-la-restriccion`, `el-centro-a-distancia` y `la-revolucion-ajedrecistica`. Si el límite sube, revisar uno por uno.

Test: «variantes de una o dos jugadas entre paréntesis».

### 14. Partida o diagrama citado como condición previa

Ejemplo (capítulo 5, «El cambio»): «…o puede prevenirse una posible aproximación enemiga (como en la partida n° 12, donde el caballo de "e3" protegía las casillas "g4" y "f5")». El texto apoya una idea en un momento de otra partida sin dibujarlo. Ningún algoritmo sabe qué momento tiene en mente el autor, y sin posición las casillas se iluminaban sobre lo que mostrara el tablero fijo (un tablero viejo, con "e3" vacía).

Se registra a mano en `src/data/partidasMencionadas.ts` (capítulo, `frase` tal cual, `partida` de `ejemplos.ts`, `linea` y `ply`). `rehypePartidasMencionadas` (corre después de `rehypeJugadasDePartida` y antes de `rehypeCasillasCitadas`) envuelve la frase en un `span.pos-texto` con esa posición: las casillas y zonas que nombra se iluminan sobre ella y, al oírla, el tablero fijo la abre. Si la frase no aparece en el capítulo, el build falla. La frase debe cubrir solo lo que habla de esa posición (no el resto de la oración).

Al registrar, leé la partida citada y elegí la media jugada en que se cumple lo que dice el texto. Si el número impreso no coincide con la partida que describe, cotejá Hays y anotalo: aquí el impreso trae «n° 12» (Leonhardt – Nimzovich, sin caballo en e3), Hays dice «game No. 14» y es Nimzovich – Behting tras 6. ♘e3!. El texto conserva la lectura impresa; el registro lleva a la n° 14. Tests: `rehypePartidasMencionadas.test.ts`.

Otras formas del registro:

- **`diagrama: 'N'`** en lugar de `partida`: para el párrafo que comenta un diagrama sin nombrarlo, justo debajo de un `<Diagram>` («Contra esta base, las negras…» bajo el diagrama 116; «El análisis de esta posición…» bajo el 33; «En la siguiente posición…» antes del 164; «Aquí, el avance…» tras «Ver diagrama siguiente»). La posición es la partida del diagrama si la tiene o su FEN (`posicion:<FEN>`, como la mención «diagrama N»). En las notas de una partida no hace falta: el renglón de jugadas que precede al diagrama ya lleva el tablero ahí.
- **`alFinal: true`**: el tramo sigue hasta el final del párrafo, cuando todo el párrafo habla de esa posición.
- La frase se escribe como en el capítulo, con figuras y «...» (se ignoran las figuras, que en el árbol son íconos, y «...» vale por «…»). Si cae dentro de una posición ya marcada (`pos-texto`), se marca adentro y manda la interior.
- También sirve para una posición que la prosa describe con palabras, sin lista de piezas («torre blanca en "a7", rey negro en "f8"…», capítulo 3), para la estructura que alcanza una partida del texto («Las blancas, con un peón en "e4" contra peones negros en "d6" y "f7"», `jugadas:…` tras 5… ♗d7) y para un comentario que mira hacia atrás en la partida («el papel interpretado por el caballo de "f4"», Nimzovich – von Freymann tras 19. ♘f4!).

### Diagrama con errata de número

Si el impreso cita un diagrama con el número equivocado y se decide conservar el texto, `src/data/diagramasCorregidos.ts` registra la frase, el número impreso y el correcto, y `rehypeDiagramas` (`corregirErratas`) hace que el botón abra el correcto. Si la frase no aparece, el build falla. Test: `corregirErratas` en `rehypeDiagramas.test.ts`. Hoy el registro está vacío: el único caso, «Supongamos que, en el diagrama 131…» (El peón doblado, impresa 160, PDF 162), se corrigió en el texto a «diagrama 144» por decisión del usuario. El impreso había conservado el número de Hays (#131), y su diagrama 131 es Capablanca – Martínez.

## Cómo diagnosticar una jugada que no es clickeable

1. Leé el bloque en el `.mdx` y escribí la lista de jugadas con número, color, `numerada` y `pegada`. Casi siempre el problema es una de las dos banderas o la ausencia de una base.
2. Preguntate de qué caso es (arriba) y qué base debería tener. ¿La partida está antes o después del bloque? ¿Hay una jugada del mismo bloque ya enlazada?
3. Escribí **primero un test** con el texto del libro y la partida real (`partida('id')` usa `ejemplos.ts`; `procesar(h3(…), partida(…), prosa)` arma el apartado) y verificá que falla.
4. Cambiá la heurística lo mínimo y corré `pnpm test` completo: las reglas se pisan entre sí. Cada restricción de esta lista (partida ajena, línea más reciente, respuesta omitida…) existe porque una versión más permisiva enlazaba mal. Un enlace de menos es un defecto menor; uno a la posición equivocada es peor.
5. Un arreglo puede enlazar jugadas que estaban sueltas en otros capítulos: compará la cantidad de `jg-partida` en `dist` antes y después.

`pnpm build` exige Node ≥ 22.23.4 (Astro). Con una versión menor falla y `dist` queda viejo, así que no sirve para comprobar.

## Para aplicarlo en el libro de Grau

Grau (`../grau/src/lib/rehypeJugadasDePartida.ts`, ~500 líneas) tiene una implementación **anterior y distinta**, no la misma con otro nombre:

| | Nimzovich | Grau |
| --- | --- | --- |
| Origen de las partidas | `PartidaDelLibro id` → `ejemplos.ts` | Resolver por imports del MDX (`{...sterkGrau}`, `partida={x}`) |
| Partidas del texto | sí (`jugadas:`) | sí (`secuenciasDesdeElInicio`, `partidasDelTexto`) |
| Variantes numeradas que la partida no juega (caso 2) | sí | no |
| Respaldo a la partida vecina sin jugada previa | sí | no (no hay variantes) |
| Rachas de un solo bando `b:`/`w:` (caso 4) | sí | no |
| Jugadas sueltas sin número, ancladas a un diagrama o esquema (caso 8) | sí | no |
| Lectura de jugadas | marcas de `rehypeFigurinas` (`nj`, `nj-puntos`, `jg`) | propia (`leerJugadas`, `sanDeEspanol`) |

(Tabla según una lectura rápida del código de Grau: confirmalo antes de portar.)

- **Portable tal cual (no dependen del libro):** las reglas de `continua` / `tramoDesde`, la validación de legalidad (`legales` con `replayGame`), el encadenado de variantes (`variantes`), el formato de id con `b:`/`w:` y su soporte en `replayGame`, y el orden de preferencia entre candidatos.
- **Hay que adaptar:** la fuente de datos (el resolver de Grau en lugar de `ejemplos[id]`), la lectura de números y colores (notación en español «Cg5, Cxg5», «8. …, Axe6») y los tests, con partidas de Grau.
- **No copiar el archivo entero:** conviene extraer las funciones puras (lectura de jugadas, `continua`, base de variantes) y llevar a Grau, una por una, las reglas del catálogo, cada una con su test. Se esperan más casos del tipo 2, porque los comentarios de Grau traen más variantes en prosa.
- Los mismos criterios de conservadurismo valen allá: ante la duda, no enlazar.

## Líneas que comparten el comienzo

Capítulo 2, diagrama 17: la línea de la dama negra en b8 y la de d7 empiezan igual («1. ♕h1+ … 3. ♕h8+ ♔e7») y solo se separan en 4. ♕xg7+. Si se elige la primera línea candidata, las seis primeras jugadas llevan el tablero a la posición con la dama en b8. Antes de elegir, `enlazar` se queda con las líneas que juegan más jugadas seguidas de la secuencia. Test: «lleva toda la secuencia a la línea que la juega entera».

Si el desempate por jugadas seguidas no alcanza, porque las líneas juegan la secuencia entera, decide la casilla que el texto cita. Capítulo 2, diagrama 24: «Situemos en el diagrama 24, por ejemplo, un peón blanco en "d3" … y después de 1. ♘d5 c6 2. ♘c3». La línea principal (1… c6) y la de «Peón blanco en d3» juegan lo mismo, pero solo la segunda parte de la posición con el peón en «d3». `jugadasDe` guarda en cada jugada las casillas citadas entre comillas antes de ella (`citadas`; rehypeFigurinas las vuelve `span.jg`, así que se reconocen por la comilla que las precede) y `enlazar` se queda con las líneas cuyo título dice «en d3» (o «en «d3»»), probando primero la casilla citada más cerca. Por eso el título de una línea variante debe nombrar la casilla tal como la nombra el texto («Peón blanco en e3», «Con torre negra en «c8»»). Test: «lleva la secuencia a la línea que el texto titula con la casilla citada».

## Coronación sin «=»

Capítulo 4, el peón protegido: «**2... ♔e5!! 3. f7 ♔e6!! 4. f8♕**». El libro corona sin «=»: la figura va pegada a la casilla («f8♕», «a8♕+», «bxa8♕», «...a1♕»). `rehypeFigurinas` solo conocía «f8=♕»: marcaba `f8` como jugada y dejaba la dama suelta, así que `sanDeJugada` daba «f8» y no coincidía con «f8=Q» de la partida (sin botón en la última jugada).

La regla (`JUGADA` y `FIGURA_EN_JUGADA`): sin «=» solo vale una figura Unicode (♕♖♗♘ y las negras, no el rey, el peón ni letras) pegada a una casilla de la fila 8 o 1. La figura se dibuja con su ícono (`jg-fig`) dentro de la jugada y `sanDeJugada` la devuelve como letra («f8Q»), que `sanDelLibro` compara con «f8=Q». La locución ya aceptaba la coronación con o sin «=» y el texto de lectura no cambia. «e4♘» o «a3♕» siguen sueltos. Test: «toma la figura de coronación pegada a la casilla» (`rehypeFigurinas.test.ts`) y «enlaza la coronación escrita sin «=»» (`rehypeJugadasDePartida.test.ts`).

Casos del libro: cap. 3 (`la-septima-y-octava-filas`) a1♕, e1♕, d8♕+, f8♕; cap. 4 (`el-peon-pasado`) a8♕, f8♕, f8♕++, f8♕+; `el-jaque-descubierto` bxa8♕; `los-elementos-estrategicos-en-el-final` g8♕; `la-cadena-de-peones` c8♕.
