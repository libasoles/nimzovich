// Resúmenes editoriales de los principios de cada capítulo. No forman parte del texto del libro:
// viven solo en la página de resúmenes y nunca se copian dentro de un capítulo.

export interface SeccionResumen {
  titulo: string;
  puntos: readonly string[];
}

export interface Resumen {
  capitulo: string;
  secciones: readonly SeccionResumen[];
}

export const resumenes: readonly Resumen[] = [
  {
    capitulo: 'los-elementos-estrategicos-en-el-final',
    secciones: [
      {
        titulo: 'La centralización en el final',
        puntos: [
          'En el final, el rey puede participar activamente en la lucha. Acercarlo al centro le permite acudir a cualquiera de los flancos, atacar peones y limitar el avance del rey rival.',
          'Antes de avanzar con el rey hay que comprobar que no pueda ser atacado o expulsado. Una casilla central también puede ser útil para un caballo o una dama: desde allí pueden actuar sobre distintos sectores del tablero.',
          'Una dama centralizada puede proteger peones mientras el rey avanza hacia el campo rival para atacar otros objetivos.',
        ],
      },
      {
        titulo: 'El refugio y el puente',
        puntos: [
          'En los finales de torres, un rey que acompaña a un peón pasado puede necesitar una casilla donde ponerse a salvo de los jaques de la torre rival. Nimzovich llama refugio a esa casilla.',
          'Construir un puente consiste en colocar una pieza entre el rey propio y la torre rival para detener los jaques. Así el rey puede avanzar o apartarse para dejar pasar a su peón.',
        ],
      },
      {
        titulo: 'La actividad de las piezas',
        puntos: [
          'En el final, una torre activa puede atacar peones, restringir al rey rival y colaborar en ambos flancos. Una torre obligada a defender un solo peón puede quedar sin libertad para realizar esas tareas.',
          'En algunas posiciones conviene entregar un peón para activar la torre, si la actividad conseguida compensa la pérdida.',
          'La regla de Tarrasch recomienda situar la torre detrás de un peón pasado, sea propio o rival: desde allí puede apoyar su avance o atacarlo a medida que avanza.',
          'Una pieza atada a la defensa de un punto tiene menos libertad que una pieza activa. Esa falta de movilidad puede llevar al rival a una posición en la que cualquier jugada empeore su situación, llamada zugzwang.',
        ],
      },
      {
        titulo: 'La coordinación y el avance conjunto',
        puntos: [
          'En el final conviene coordinar el rey, las piezas y los peones para que se apoyen entre sí. Un peón que avanza demasiado lejos de sus defensores puede quedar vulnerable.',
          'Al avanzar un peón, la casilla que deja libre puede quedar débil. El rey o una pieza pueden ocuparla para cubrirla y acompañar el avance.',
          'Dominar una columna o una fila puede servir para preparar la entrada de una torre en una casilla concreta del campo rival. En el final, esa oportunidad puede surgir gradualmente al avanzar los peones y desplazar defensores.',
        ],
      },
    ],
  },
  {
    capitulo: 'la-clavada',
    secciones: [
      {
        titulo: 'Qué es una clavada',
        puntos: [
          'Una clavada ocurre cuando una torre, un alfil o una dama ataca una pieza rival que protege a otra situada detrás, en la misma fila, columna o diagonal. Si la pieza del medio se mueve, deja expuesta a la pieza que estaba detrás.',
          'Si la pieza de atrás es el rey, no está permitido mover la pieza clavada de modo que el rey quede en jaque. Si es una pieza valiosa, como la dama, el movimiento puede ser legal, pero perderla puede resultar demasiado costoso.',
          'Nimzovich distingue la pieza totalmente clavada, que no puede moverse sin abandonar la línea de la clavada, de la semiclavada, que todavía puede desplazarse por esa línea. Un caballo clavado no puede permanecer en la misma línea al moverse.',
          'Una clavada puede producir una ganancia inmediata o restringir una pieza durante varias jugadas. Incluso si desaparece, puede reaparecer más adelante y formar parte de un plan.',
        ],
      },
      {
        titulo: 'Cómo aprovechar una clavada',
        puntos: [
          'Una pieza clavada puede parecer que defiende una casilla o una pieza, pero tal vez no pueda capturar sin dejar expuesta a la pieza que protege. Antes de aprovecharlo, hay que comprobar que no pueda moverse por la línea de la clavada ni desclavarse.',
          'Para ganar una pieza clavada se pueden sumar atacantes o eliminar sus defensores. Un peón que la ataca puede ser especialmente peligroso, porque la pieza clavada quizá no pueda escapar.',
          'Un cambio en la casilla de la clavada puede obligar a una pieza rival más valiosa o con menos movilidad a recapturar allí. También puede eliminar un defensor y permitir que otra pieza propia continúe el ataque sin darle tiempo al rival para desclavarse.',
        ],
      },
      {
        titulo: 'Cómo responder a una clavada',
        puntos: [
          'Una forma de deshacer una clavada es mover la pieza que está detrás de la pieza clavada o interponer otra pieza protegida en la línea de ataque. También se puede atacar o cambiar la pieza que clava.',
          'Avanzar peones para expulsar una pieza que clava puede debilitar las casillas alrededor del rey. Conviene valorar si el rival puede aprovechar esas debilidades, especialmente mediante una apertura del centro.',
          'No siempre hay que deshacer una clavada de inmediato. Según la posición, se puede seguir desarrollando, preparar la desclavada con otras piezas o aceptar un cambio que altere los peones a cambio de actividad en el centro.',
          'Antes de mantener una clavada o intentar deshacerla, hay que comprobar las amenazas concretas de ambos bandos y elegir el momento oportuno para actuar.',
        ],
      },
    ],
  },
  {
    capitulo: 'el-centro-y-el-desarrollo',
    secciones: [
      {
        titulo: 'El desarrollo y la movilización de las piezas',
        puntos: [
          'La movilización consiste en acercar las piezas al frente lo más rápido posible.',
          'El desarrollo es un concepto colectivo: desarrollar una, dos o tres piezas no basta. Deben desarrollarse todas, con una jugada para cada una.',
        ],
      },
      {
        titulo: 'Una jugada de peón no es, en sí misma, una jugada de desarrollo',
        puntos: [
          'Una jugada de peón es un complemento del desarrollo, no desarrollo en sí.',
          'Lo ideal sería desarrollar sin mover peones. Pero los peones centrales rivales expulsarían a las piezas, así que primero hay que construir un centro de peones.',
          'Las jugadas de peón solo son admisibles si ayudan a ocupar el centro, lo protegen o atacan el centro enemigo.',
          'Los avances de flanco en la apertura son pérdidas de tiempo. En las posiciones cerradas la regla vale con menos rigor.',
          'Regla de oro en las posiciones abiertas: la rapidez en el desarrollo. Cada pieza se desarrolla en un solo movimiento, y toda jugada de peón es pérdida de tiempo salvo que cree o refuerce el centro, o ataque el centro enemigo.',
          'En la apertura solo deben hacerse una o dos jugadas de peón (Lasker).',
        ],
      },
      {
        titulo: 'La ventaja en desarrollo como objetivo ideal',
        puntos: [
          'Cada tiempo que pierde el rival es ventaja propia. Conviene inducirlo a perderlo, por ejemplo a mover varias veces la misma pieza o a avanzarla y retirarla.',
        ],
      },
      {
        titulo: 'El cambio como medio para ganar tiempo',
        puntos: [
          'La maniobra consiste en capturar una pieza o un peón para atraer una pieza rival a una casilla vulnerable y luego atacarla con una jugada de desarrollo.',
          'Tras la captura, el rival está obligado a recapturar para no quedar con una pieza o un peón de menos, o para conservar su presencia en el centro. Esa recaptura retrasa su desarrollo, salvo que también sirva para desarrollar una pieza.',
          'El cambio y la ganancia de tiempo están orgánicamente vinculados. Posponer la maniobra no sirve de nada.',
          'Conviene evitar el cambio de una pieza que se movió varias veces por una pieza rival recién desarrollada: al perderla, también se pierde el tiempo invertido en moverla.',
        ],
      },
      {
        titulo: 'La liquidación con el consiguiente desarrollo o jugada liberadora',
        puntos: [
          'Si el desarrollo está amenazado, la solución es una medida radical (liquidar) y no las medias tintas.',
          'Hay que resolver la tensión en el centro. Las jugadas artificiales o frívolas no valen, porque en la fase de desarrollo no hay tiempo para ellas.',
          'No se debe cambiar a ciegas ni sin motivo. Jugar varias veces una misma pieza para cambiarla por una rival que aún no se movió es un error típico de principiante. Solo conviene cambiar para ganar tiempo o para liquidar.',
          'No hay que lanzarse a la caza de peones en plena apertura.',
        ],
      },
      {
        titulo: 'El centro y su fuerza desmovilizadora. Cómo y cuándo contener el avance del centro enemigo. La entrega del centro',
        puntos: [
          'Los peones centrales que pueden avanzar libremente son un arma ofensiva, porque amenazan con expulsar a las piezas rivales.',
          'Cuando un peón central ataca una pieza, conviene buscar una casilla donde esta pueda mantenerse. Si debe seguir retirándose, su bando pierde tiempo en moverla una y otra vez.',
          'Las casillas de banda no son buenas para los caballos, con alguna excepción puntual.',
          'Para sostener un peón central, conviene defenderlo con otro peón. Si lo defiende una pieza, esta queda atada a su defensa y puede quedar expuesta a un ataque si el rival cambia el peón.',
          'Restricción del peón central rival: se lo mantiene bajo vigilancia, con todas las piezas movilizadas, hasta poder eliminarlo. El bando contrario hará lo posible por forzar su avance o conservar su movilidad.',
          'Si se cambia un peón central propio y el rival conserva uno que puede avanzar, hay que impedir su avance o buscar la oportunidad de eliminarlo.',
          'Hay que atender al problema del centro como tal, y no solo a la ubicación de una pieza.',
        ],
      },
      {
        titulo: 'La captura de peones en la apertura. Un peón central puede tomarse, si su captura no supone un riesgo excesivo',
        puntos: [
          'En la apertura, conviene desarrollar las piezas antes de salir a ganar peones. Una excepción es la captura de un peón central, si ayuda a conquistar el centro y no implica un riesgo excesivo.',
          'Ante un gambito, se puede rechazar el peón ofrecido o aceptarlo. Si se acepta, el objetivo puede ser disputar el centro, sin empeñarse en conservar el peón.',
          'Capturar un peón central puede ser valioso porque facilita la ocupación del centro. En cambio, ganar un peón alejado del centro suele aportar menos a la lucha por el desarrollo.',
          'Hay que eliminar un peón central del rival cuando se puede.',
        ],
      },
    ],
  },
  {
    capitulo: 'las-columnas-abiertas',
    secciones: [
      {
        titulo: 'Qué es una columna abierta',
        puntos: [
          'Una columna está abierta para una torre si el camino hacia el campo rival está libre de peones propios. La torre puede usarla para atacar un peón o una casilla débil.',
        ],
      },
      {
        titulo: 'Cómo abrir una columna',
        puntos: [
          'Por vía pacífica: si el rival captura una pieza situada en el centro, se puede recapturar con un peón. Al desplazarse, ese peón deja libre su columna para la torre.',
          'Por vía agresiva: se avanza un peón para atacar a un peón rival y provocar un cambio que abra una columna para la torre. Por ejemplo, ante un peón negro en h6, las blancas pueden avanzar su peón de g hasta g5: tanto si este captura en h6 como si el peón negro captura en g5 y las blancas recapturan con una pieza, se abre la columna g.',
        ],
      },
      {
        titulo: 'El objetivo de la invasión',
        puntos: [
          'El objetivo es penetrar en la séptima u octava fila. Desde allí, una torre o dama puede desplazarse por detrás de las defensas rivales, atacando al rey o a otras piezas desde distintos lados: eso es una maniobra envolvente.',
        ],
      },
      {
        titulo: 'Cómo quitar el peón que estorba',
        puntos: [
          'Si un peón rival bloquea la columna y está protegido por otro peón, se puede avanzar un peón propio para atacar y cambiar al defensor. Así el obstáculo queda sin la protección de otro peón y resulta más fácil atacarlo.',
          'En el ataque progresivo se acumulan piezas contra un peón sin apoyo de otro peón. Se puede superar la defensa desviando, cambiando o atacando a un defensor.',
          'En el ataque revolucionario se sacrifica material para eliminar el peón que bloquea la columna y permitir que otra pieza invada la posición rival. Por ejemplo, una torre puede capturar el peón y entregarse para que la otra torre entre y dé mate.',
        ],
      },
      {
        titulo: 'Explotación directa e indirecta',
        puntos: [
          'La torre puede atacar por la misma columna o usarla como trampolín para trasladarse a otra. Dominar una columna significa poder circular libremente por ella.',
        ],
      },
      {
        titulo: 'El puesto avanzado',
        puntos: [
          'Un puesto avanzado es una casilla en territorio rival, situada en una columna abierta y protegida por un peón propio. Allí se puede instalar una pieza para atacar desde cerca; para expulsarla, el rival puede verse obligado a mover peones y debilitar su posición.',
          'Si el puesto avanzado está en el centro, suele convenir un caballo. Si está en un flanco, suele ser preferible una torre o la dama, porque el caballo tiene menos alcance cerca del borde del tablero.',
          'Si el rival captura la pieza del puesto avanzado, la recaptura puede compensar su pérdida de otra manera. Por ejemplo, un peón que recaptura puede quedar en una posición fuerte o abrir nuevas posibilidades de ataque.',
        ],
      },
    ],
  },
  {
    capitulo: 'la-septima-y-octava-filas',
    secciones: [
      {
        titulo: 'Cuándo invadir y qué atacar',
        puntos: [
          'La invasión por una columna abierta suele concretarse en el final, aunque puede prepararse desde el medio juego. Una torre en la séptima u octava fila puede amenazar al rey rival o capturar peones y conseguir una ventaja para el final.',
          'Al llevar una torre a la séptima fila, conviene tener un objetivo concreto: por ejemplo, atacar un peón rival o conquistar una casilla desde la que se pueda avanzar el ataque. No hace falta capturar una pieza al entrar; el plan puede requerir varias jugadas.',
        ],
      },
      {
        titulo: 'Ataque progresivo, ataque revolucionario y resonancia acústica',
        puntos: [
          'En el ataque progresivo se acumulan fuerzas sobre el objetivo o se desplaza a un defensor. Si el peón atacado avanza, conviene mantener la torre en séptima y atacarlo por detrás.',
          'En el ataque revolucionario se entrega una pieza para eliminar un peón que protege al rey rival. Al desaparecer ese peón, otra pieza puede atacar una casilla que antes estaba defendida. Por ejemplo, una torre se sacrifica en g7 para que la dama pueda dar mate en h7.',
          'La «resonancia acústica» consiste en conquistar el objetivo con una serie de jaques forzosos. Así se gana tiempo y se impide la reacción del rival.',
        ],
      },
      {
        titulo: 'Los cinco casos especiales de la séptima fila',
        puntos: [
          'Séptima absoluta con peón pasado. Una torre domina la séptima fila y mantiene al rey rival encerrado en la última, sin dejarlo escapar. Si además hay un peón pasado propio, el rey rival no puede acercarse para detenerlo, lo que suele dar una ventaja decisiva.',
          'Perpetuo con torres dobladas. Una torre da jaques y la otra vigila la fuga del rey. La torre vigilante debe mantenerse en su puesto.',
          'Perpetuo de torre y caballo. El caballo repite los jaques mientras la torre corta la escapatoria del rey.',
          'Incursión en séptima. Las torres desalojan al rey del rincón con jaques. La torre que queda en el rincón de la séptima necesita protección para impedir el regreso del rey.',
          'Maniobra envolvente en séptima y octava. Las torres desalojan al rey del rincón y abren paso a la octava. El rey procura mantener atacada a una de las torres y volver al rincón. Las torres pueden ganar material en la octava, romper ese contacto para dar mate o repetir la amenaza de mate para ganar tiempos.',
        ],
      },
    ],
  },
  {
    capitulo: 'el-peon-pasado',
    secciones: [
      {
        titulo: 'Cómo se crea un peón pasado',
        puntos: [
          'Un peón es pasado si ningún peón enemigo puede frenarlo en su camino a la coronación, ya sea en su propia columna o desde una vecina. Una pieza enemiga puede bloquearlo y el peón sigue siendo pasado.',
          'Una mayoría de peones significa tener más peones que el rival en un sector del tablero. Es sana si esos peones pueden avanzar y apoyarse entre sí, sin quedar bloqueados por los peones rivales. Esa mayoría puede crear un peón pasado: el candidato suele ser el que no tiene un peón rival delante en su columna. Conviene darle la iniciativa y usar los demás para apoyarlo.',
        ],
      },
      {
        titulo: 'Por qué bloquear el peón pasado',
        puntos: [
          'Para bloquear un peón pasado rival, hay que ocupar con una pieza la casilla situada inmediatamente delante de él. Si solo se vigila esa casilla, el peón puede avanzar y hasta sacrificarse para abrir líneas o liberar casillas para las piezas que lo apoyan.',
          'El propio peón pasado protege al bloqueador de los ataques frontales por la columna. La casilla de bloqueo puede convertirse en un punto débil para el rival.',
          'Al inmovilizar el peón, también se puede restringir a las piezas enemigas que quedan detrás de él.',
        ],
      },
      {
        titulo: 'Qué hace fuerte al bloqueador',
        puntos: [
          'Un buen bloqueador detiene el peón y crea amenazas desde su puesto. Su elasticidad le permite salir si puede conseguir algo concreto, retomar a tiempo el bloqueo en otra casilla o dejar que una pieza de apoyo lo releve.',
          'Conviene reforzar la casilla de bloqueo antes de que el rival acumule atacantes. La sobreprotección facilita el relevo y el bloqueo temprano le da al bloqueador más margen para maniobrar.',
        ],
      },
      {
        titulo: 'Cómo luchar contra el bloqueador',
        puntos: [
          'Si al capturar al bloqueador se obliga a una pieza menos eficaz a recapturar en su casilla, el relevo puede devolverle movilidad al peón.',
          'Para desalojar al bloqueador, se pueden concentrar fuerzas sobre él y cambiar o desviar a sus defensores. En el medio juego también se los puede mantener ocupados con otras amenazas.',
        ],
      },
      {
        titulo: 'El ataque frontal del rey y el rodeo',
        puntos: [
          'En el final, el rey puede atacar un peón aislado desde la casilla que tiene justo delante. En el duelo entre reyes, Nimzovich propone presionar de frente, forzar la retirada del rey rival y rodearlo para ganar terreno.',
          'Para apoyar a su propio peón, el rey atacante procura situarse por delante de él. El defensor busca impedírselo bloqueando el peón o recurriendo a la casilla de reserva, un paso más atrás en la misma columna.',
        ],
      },
      {
        titulo: 'Los peones pasados privilegiados',
        puntos: [
          'Dos peones pasados unidos se cubren mutuamente las casillas de avance cuando están en la misma fila. Si el rival carece de un bloqueo firme, se puede avanzar uno y adelantar al compañero en cuanto sea posible reunirlos. El rey puede cubrir la brecha entre ambos.',
          'El peón pasado protegido por otro peón puede atar al rey rival. Si este captura al peón de apoyo, el pasado puede escapar hacia la coronación.',
          'El peón pasado alejado puede desviar al rey rival. Antes de entregarlo, conviene calcular el recorrido del propio rey por el otro flanco y adelantar el peón que lo acompañará si hace falta. El zugzwang puede forzar al rival a mover un peón que estorba ese recorrido.',
        ],
      },
      {
        titulo: 'Cuándo avanzar un peón pasado',
        puntos: [
          'Conviene avanzar el peón si gana posibilidades reales de coronar o si pasa a controlar casillas esenciales. Antes de moverlo, hay que comprobar qué bloqueo puede establecer el rival.',
          'El avance también puede liberar una casilla para una pieza propia, en especial para que el rey se acerque a un peón enemigo.',
          'Si el peón sirve de señuelo para desviar al rey rival, conviene elegir el momento y la casilla del sacrificio para obligarlo a perder el mayor tiempo posible.',
        ],
      },
    ],
  },
  {
    capitulo: 'el-cambio',
    secciones: [
      {
        titulo: 'El cambio y la ganancia de tiempo',
        puntos: [
          'No conviene cambiar piezas de manera indiscriminada: hay que buscar un motivo concreto. El tiempo interviene en cada operación de cambio.',
          'Un cambio puede abrir o conquistar una columna sin dar al rival tiempo para prevenir la invasión.',
        ],
      },
      {
        titulo: 'La eliminación de un defensor',
        puntos: [
          'Conviene eliminar las piezas que sostienen un peón, un bloqueador o un puesto avanzado, o que protegen una pieza vulnerable.',
          'Un defensor también puede proteger casillas, impedir una invasión o resguardar al rey. Una pieza centralizada puede defender un amplio territorio con su radio de acción.',
          'Una serie de cambios puede abrir una columna y eliminar sucesivamente a los defensores que impiden aprovecharla.',
        ],
      },
      {
        titulo: 'Ahorrar la retirada y aprovechar una pieza condenada',
        puntos: [
          'Si una pieza está atacada, se puede cambiar por una pieza rival en vez de retirarla. Al obligar al rival a recapturar, el cambio puede dar tiempo para ejecutar otra amenaza antes de que el rival la defienda.',
          'Si una pieza mayor está condenada, conviene obtener material o alguna otra ventaja antes de perderla.',
        ],
      },
      {
        titulo: 'Cuándo y cómo cambiar',
        puntos: [
          'Con superioridad material, la simplificación suele ser favorable. La amenaza de cambiar puede obligar al rival a abandonar una posición fuerte.',
          'Una pieza bien situada puede provocar una lucha de cambios: un bando busca eliminarla y el otro la protege y sobreprotege.',
          'El dominio de una columna permite provocar cambios, porque el rival puede preferirlos a dejar entrar las piezas enemigas.',
          'Los peones y las casillas débiles pueden desaparecer mediante cambios. Hay que evaluar qué debilidades quedan después de la simplificación.',
        ],
      },
    ],
  },
];
