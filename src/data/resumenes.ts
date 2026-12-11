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
          'Es una maniobra en dos partes: primero se atrae la pieza que retoma a una casilla donde quedará expuesta; después se explota esa posición con una jugada de desarrollo.',
          'El rival está obligado a retomar, para no alterar el equilibrio material ni el centro. Esa obligación retrasa su desarrollo, salvo que la captura sea a la vez una jugada de desarrollo.',
          'El cambio y la ganancia de tiempo están orgánicamente vinculados. Posponer la maniobra no sirve de nada.',
          'Cambiar el caballo que ya gastó jugadas por la pieza recién desarrollada favorece a quien cambia.',
        ],
      },
      {
        titulo: 'La liquidación con el consiguiente desarrollo o jugada liberadora',
        puntos: [
          'Si el desarrollo está amenazado, la solución es una medida radical (liquidar) y no las medias tintas.',
          'Hay que resolver la tensión en el centro. Las jugadas artificiales o frívolas no valen, porque en la fase de desarrollo no hay tiempo para ellas.',
          'No se debe cambiar a ciegas ni sin motivo. Jugar varias veces una misma pieza para cambiarla por una rival que aún no se movió es un error típico de principiante. Solo procede cambiar para ganar tiempo o para liquidar.',
          'No hay que lanzarse a la caza de peones en plena apertura.',
        ],
      },
      {
        titulo: 'El centro y su fuerza desmovilizadora. Cómo y cuándo contener el avance del centro enemigo. La entrega del centro',
        puntos: [
          'Un centro libre y móvil es un arma ofensiva temible, porque su avance expulsa a las piezas enemigas.',
          'La pregunta clave es si la pieza atacada podrá mantener su puesto y así ahorrar los tiempos.',
          'Las casillas de banda no son buenas para los caballos, con alguna excepción puntual.',
          'Si se puede sostener el centro sin desventajas, es más sensato mantenerlo intacto que frenar el avance con retiradas.',
          'Para mantener el centro hay que reforzarlo con un peón, porque el peón es un defensor nato. Si lo defiende una pieza, esta queda restringida, y eso refuerza al peón pero no al centro en abstracto.',
          'Restricción del peón central rival: se lo mantiene bajo vigilancia, con todas las piezas movilizadas, hasta poder eliminarlo. El bando contrario hará lo posible por forzar su avance o conservar su movilidad.',
          'Entrega del centro: se cede el centro con una réplica que disuelve la formación central de peones del rival.',
          'Hay que atender al problema del centro como tal, y no solo a la ubicación de una pieza.',
        ],
      },
      {
        titulo: 'La captura de peones en la apertura. Un peón central puede tomarse, si su captura no supone un riesgo excesivo',
        puntos: [
          'Nunca se debe capturar peones con el desarrollo sin finalizar. Hay una sola excepción.',
          'Ante un gambito se puede rehusar, o aceptar sin la idea de conservar el peón, sino para someter el centro rival a una prueba o para contragolpear en el centro.',
          'Un peón central puede tomarse si la captura no supone un riesgo excesivo. Lo ideal es el objetivo, no la ganancia material: ganar un peón de flanco no suele ser buen negocio, pero ganar uno central da la posibilidad de expandirse donde se libra la lucha de la apertura.',
          'Hay que eliminar un peón central del rival cuando se puede.',
        ],
      },
    ],
  },
  {
    capitulo: 'las-columnas-abiertas',
    secciones: [
      {
        titulo: 'Introducción. Consideraciones generales y definiciones',
        puntos: [
          'El objetivo ideal de toda operación en una columna es penetrar en la séptima u octava filas. El puesto avanzado es una maniobra subordinada a ese fin.',
          'Una columna está abierta para una torre cuando no hay en ella un peón propio, o cuando ese peón está detrás de la torre.',
          'Lo que importa no es que la columna esté libre de peones, sino que sirva de pista de acceso para atacar puntos vulnerables o piezas contrarias.',
          'No hay diferencia fundamental entre atacar una pieza y atacar una casilla: en ambos casos se insiste con todo el material disponible hasta quebrar la defensa. El objetivo debe inmovilizarse en lo posible.',
        ],
      },
      {
        titulo: 'La creación de columnas abiertas por medios pacíficos y por medios agresivos. El asalto al bastión',
        puntos: [
          'Una columna se abre cuando desaparece de ella un peón propio.',
          'Vía pacífica: el rival cambia una pieza propia bien situada y se recaptura con un peón.',
          'Conviene colocar las piezas en puestos centrales, siempre que estén seguras: son las que el rival se ve obligado a cambiar. Rara vez se consigue que cambie una pieza situada en el margen.',
          'Vía agresiva: se avanzan peones contra el peón que sirve de objetivo para forzar el cambio y abrir la columna contigua.',
          'Un peón de enroque adelantado facilita la apertura. La jugada que lo adelantó puede ser mala sin haber sido una pérdida de tiempo, si el desarrollo ya estaba completo.',
          'Una pieza propia que obstruye la columna es un estorbo pasajero. El verdadero obstáculo es el peón enemigo.',
        ],
      },
      {
        titulo: 'El objetivo ideal de las operaciones en una columna abierta. Algunos acontecimientos secundarios. Incursiones. Maniobras envolventes',
        puntos: [
          'El ideal es la penetración definitiva en campo enemigo, es decir, en la séptima u octava filas.',
          'Alcanzar la séptima fila mediante una maniobra de rodeo por otra columna no es una explotación directa de la columna.',
          'Si las líneas de invasión están mal protegidas, las incursiones en la séptima u octava filas suelen verse recompensadas con maniobras envolventes o conquistas decisivas.',
        ],
      },
      {
        titulo: 'Los posibles obstáculos en las operaciones sobre columnas. Los «muros de granito» y cómo demolerlos',
        puntos: [
          'El peón es un defensor nato y el elemento básico de la defensa. Un peón protegido es el que está defendido por otro peón.',
          'Contra un obstáculo protegido es inútil acumular piezas pesadas: hay que socavar su protección con un avance de peones.',
          'Un peón separado de los demás puede atacarse con muchas piezas, para ganar material y romper la resistencia en la columna.',
          'Para imponerse hay que diezmar a los defensores: desviarlos, cambiarlos o atacar a uno de ellos.',
          'Ataque progresivo: se concentran fuerzas sobre el punto hasta superar a las piezas defensoras.',
          'Ataque revolucionario: se renuncia a la ganancia material y se sacrifica para eliminar el peón-obstáculo y abrir por la fuerza la vía de invasión.',
          'Primero se emplea el ataque convergente, que obliga a las defensoras a entorpecerse. Después se busca una ruptura decisiva o una maniobra forzosa.',
        ],
      },
      {
        titulo: 'El avance «contenido» en una columna abierta, con idea de entregar la columna a cambio de otra. Explotación indirecta de una columna. La columna como trampolín de asalto',
        puntos: [
          'En la explotación directa se ataca a lo largo de la propia columna.',
          'En la explotación indirecta la columna es un trampolín: la torre avanza por ella solo hasta cierto punto y se traslada a otra columna.',
        ],
      },
      {
        titulo: 'El puesto avanzado. El radio de acción. ¿Qué pieza debe ocupar el puesto avanzado en una columna central o lateral?',
        puntos: [
          'Un puesto avanzado es un puesto en una columna abierta, situado en campo enemigo y protegido por un peón, en el que puede instalarse una pieza, normalmente un caballo.',
          'El puesto avanzado es una base para nuevos ataques y provoca un debilitamiento en la posición contraria, sobre todo en su columna.',
          'Su fuerza viene de la retaguardia: la columna abierta y el peón protector. Si falta cualquiera de los dos, pierde eficacia.',
          'Cuando la pieza del puesto avanzado se cambia, la pieza o el peón que retoma debe dar plena compensación.',
          'En las columnas centrales (c, d, e y f) el puesto avanzado lo ocupa idealmente un caballo.',
          'En las columnas de flanco (a, b, g y h) debe ocuparlo una pieza pesada, porque allí el caballo ve muy reducido su radio de acción.',
          'Una columna solo está dominada cuando se puede desfilar tranquilamente por ella.',
        ],
      },
    ],
  },
];
