/*
  Base Avogadro — contenido del juego (diseño y química: revisado y verificado).
  Convenciones de texto:
    {FORMULA}  -> se renderiza como fórmula química: los números tras una letra o ")" van en subíndice,
                  los números al inicio de un término son coeficientes, "->" se convierte en flecha.
                  Ej.: {2H2 + O2 -> 2H2O}
    <sup>, <b>, <br> se permiten como HTML literal.
  Masas atómicas (IUPAC, redondeadas): H 1,008 · C 12,01 · N 14,01 · O 16,00 · Li 6,94
  Na 22,99 · Cl 35,45 · Fe 55,85. N_A = 6,022×10^23 mol^-1.
*/

window.GAME = {
  title: "Base Avogadro",
  subtitle: "Estequiometría para sobrevivir en Marte",
  topic: "Estequiometría: mol, masa molar, balanceo, reactivo limitante y rendimiento",
  audience: "Estudiantes universitarios de Química General",
  duration: "12 a 15 minutos",

  // Completar antes de entregar
  team: ["Integrante 1", "Integrante 2", "Integrante 3", "Integrante 4"],
  course: "Química General",

  story:
    "Llegas como responsable química a Base Avogadro, un módulo de investigación en Marte. Una tormenta de polvo dañó los sistemas y la base funciona con reservas. Para restaurar el oxígeno, el agua, el combustible y el taller de reparaciones necesitas resolver los cálculos que los equipos no pueden hacer solos. Cada módulo te enseña lo necesario antes de pedirte que lo apliques.",

  atomicMasses: [
    { s: "H", name: "Hidrógeno", m: 1.008 },
    { s: "Li", name: "Litio", m: 6.94 },
    { s: "C", name: "Carbono", m: 12.01 },
    { s: "N", name: "Nitrógeno", m: 14.01 },
    { s: "O", name: "Oxígeno", m: 16.0 },
    { s: "Na", name: "Sodio", m: 22.99 },
    { s: "Cl", name: "Cloro", m: 35.45 },
    { s: "Fe", name: "Hierro", m: 55.85 }
  ],
  avogadro: "6,022×10<sup>23</sup> mol<sup>−1</sup>",

  scoring: {
    // Puntos base por dificultad
    points: { basico: 100, intermedio: 150, avanzado: 200 },
    // Fracción del puntaje según el intento en que se acierta
    attemptFactor: [1, 0.5, 0.25],
    maxAttempts: { mcq: 2, numeric: 3, balance: 3, match: 2, order: 2 },
    hintPenalty: 0.25, // la pista descuenta 25 % del puntaje del desafío
    ranks: [
      { min: 0.9, title: "Jefatura de laboratorio", text: "Dominas la cadena completa: de la ecuación balanceada al rendimiento." },
      { min: 0.7, title: "Especialista en estequiometría", text: "Resuelves casi todo. Repasa los desafíos marcados para cerrar los detalles." },
      { min: 0.5, title: "Técnica o técnico de reactores", text: "Tienes la base. Vuelve a los módulos 3 y 4 y usa los ejemplos resueltos." },
      { min: 0, title: "Cadete en formación", text: "Empieza de nuevo leyendo cada briefing con calma; las pistas no restan tanto como un error." }
    ]
  },

  rules: [
    "La misión tiene 5 módulos. Se desbloquean en orden y la dificultad sube en cada uno.",
    "Antes de cada módulo hay un briefing con la teoría y un ejemplo resuelto. Puedes volver a abrirlo desde cualquier desafío.",
    "Cada desafío vale 100 (básico), 150 (intermedio) o 200 puntos (avanzado).",
    "Si aciertas al primer intento ganas el 100 %; al segundo, el 50 %; al tercero, el 25 %.",
    "Cada desafío tiene una pista. Usarla descuenta el 25 % de su puntaje.",
    "Después de cada respuesta verás si es correcta y una explicación del procedimiento. Si fallas todos los intentos, el juego te muestra la solución completa.",
    "La tabla de masas atómicas está disponible en todo momento. Usa las masas de la tabla para que tus resultados coincidan.",
    "En los ejercicios numéricos puedes escribir decimales con punto o coma. Para notación científica escribe 1,5e23 o 1,5×10^23.",
    "Tu progreso se guarda en este navegador. Puedes cerrar y continuar después."
  ],

  activityTypes: {
    mcq: "Selección múltiple",
    numeric: "Ejercicio numérico",
    match: "Asociación de conceptos",
    order: "Ordenamiento de procedimientos",
    balance: "Balanceo de ecuaciones",
    problem: "Situación problemática"
  },

  stages: [
    // ───────────────────────────── MÓDULO 1
    {
      id: "m1",
      name: "Módulo 1 · Inventario de reservas",
      short: "El mol y la masa molar",
      system: "Inventario",
      difficulty: "basico",
      briefing: {
        intro:
          "Antes de producir nada hay que contar lo que queda. En química no se cuentan moléculas una por una: se cuentan en moles.",
        concepts: [
          "<b>Mol:</b> cantidad de sustancia que contiene 6,022×10<sup>23</sup> entidades (átomos, moléculas, iones). Ese número es la constante de Avogadro, N<sub>A</sub>.",
          "<b>Masa molar (M):</b> masa de un mol de sustancia, en g/mol. Se obtiene sumando las masas atómicas de todos los átomos de la fórmula.",
          "<b>Conversiones clave:</b> n = m / M (de gramos a moles) y N = n × N<sub>A</sub> (de moles a número de partículas)."
        ],
        example: {
          title: "Ejemplo resuelto",
          problem: "¿Cuántos moles hay en 36,04 g de agua, {H2O}?",
          steps: [
            "Masa molar: M({H2O}) = 2(1,008) + 16,00 = 18,02 g/mol",
            "Moles: n = m / M = 36,04 g ÷ 18,02 g/mol",
            "n = 2,000 mol de {H2O}"
          ]
        }
      },
      challenges: [
        {
          id: "m1c1",
          type: "mcq",
          difficulty: "basico",
          prompt: "El registro de la base dice que queda 1 mol de oxígeno, {O2}, en un tanque auxiliar. ¿Qué significa exactamente «1 mol»?",
          options: [
            { text: "6,022×10<sup>23</sup> moléculas de {O2}", correct: true },
            { text: "6,022×10<sup>23</sup> gramos de {O2}", why: "Confundes número de partículas con masa. El mol cuenta entidades; la masa de un mol depende de la sustancia (para {O2} son 32,00 g)." },
            { text: "22,4 g de {O2}", why: "22,4 es el volumen en litros de un mol de gas ideal a 0 °C y 1 atm (CNPT), no una masa." },
            { text: "16,00 g de {O2}", why: "16,00 g es la masa de un mol de átomos de O. La molécula {O2} tiene dos átomos, así que su masa molar es 32,00 g/mol." }
          ],
          hint: "El mol es una unidad para contar, como la docena, pero mucho más grande.",
          explain: "Un mol es una cantidad fija de entidades: 6,022×10<sup>23</sup>. Para el {O2}, 1 mol son 6,022×10<sup>23</sup> moléculas y pesa 32,00 g."
        },
        {
          id: "m1c2",
          type: "numeric",
          difficulty: "basico",
          prompt: "Los sensores miden el dióxido de carbono, {CO2}, que exhala la tripulación. Calcula su masa molar.",
          unit: "g/mol",
          answer: 44.01,
          tolerance: 0.003,
          traps: [
            { value: 28.01, msg: "Sumaste un solo oxígeno: ese valor corresponde al CO. El subíndice 2 indica dos átomos de O." },
            { value: 56.02, msg: "Multiplicaste también el carbono por 2. El subíndice 2 solo afecta al oxígeno." }
          ],
          hint: "Suma la masa del carbono y dos veces la del oxígeno.",
          explain: "M({CO2}) = 12,01 + 2(16,00) = 44,01 g/mol."
        },
        {
          id: "m1c3",
          type: "match",
          difficulty: "basico",
          prompt: "El manual de la base se desordenó. Une cada término con su definición.",
          pairs: [
            { left: "Mol", right: "Cantidad de sustancia con 6,022×10<sup>23</sup> entidades" },
            { left: "Masa molar", right: "Masa de un mol de sustancia, en g/mol" },
            { left: "Constante de Avogadro", right: "6,022×10<sup>23</sup> mol<sup>−1</sup>" },
            { left: "Masa atómica", right: "Masa promedio de un átomo de un elemento, en u" },
            { left: "Subíndice en una fórmula", right: "Número de átomos de ese elemento en la unidad fórmula" }
          ],
          hint: "Fíjate en las unidades: mol, g/mol, mol<sup>−1</sup> y u ayudan a reconocer cada término.",
          explain: "El mol cuenta entidades; la constante de Avogadro es el número de entidades por mol; la masa atómica (u) y la masa molar (g/mol) tienen el mismo valor numérico para un mismo elemento; los subíndices fijan la composición de la sustancia."
        },
        {
          id: "m1c4",
          type: "numeric",
          difficulty: "basico",
          prompt: "En el depósito de emergencia quedan 90,0 g de agua, {H2O}. ¿Cuántos moles de agua hay?",
          unit: "mol",
          answer: 4.996,
          tolerance: 0.01,
          traps: [
            { value: 1621.4, tol: 0.01, msg: "Multiplicaste la masa por la masa molar. Para pasar de gramos a moles se divide: n = m / M." },
            { value: 5.29, tol: 0.02, msg: "Usaste M = 17 g/mol. El agua tiene dos hidrógenos: M = 2(1,008) + 16,00 = 18,02 g/mol." },
            { value: 5.62, tol: 0.02, msg: "Usaste la masa del oxígeno (16,00) como masa molar del agua. Suma también los dos hidrógenos." }
          ],
          hint: "Primero calcula M({H2O}). Después usa n = m / M.",
          explain: "M({H2O}) = 18,02 g/mol. n = 90,0 g ÷ 18,02 g/mol = 4,99 mol de {H2O}."
        },
        {
          id: "m1c5",
          type: "numeric",
          difficulty: "basico",
          sci: true,
          prompt: "Un cartucho de respaldo contiene 0,250 mol de {O2}. ¿Cuántas moléculas de oxígeno contiene?",
          unit: "moléculas",
          answer: 1.5055e23,
          tolerance: 0.01,
          traps: [
            { value: 2.409e24, tol: 0.01, msg: "Dividiste N<sub>A</sub> entre 0,250. Para pasar de moles a partículas se multiplica: N = n × N<sub>A</sub>." },
            { value: 4.15e-25, tol: 0.02, msg: "Dividiste 0,250 entre N<sub>A</sub>. El número de moléculas tiene que ser enorme: N = n × N<sub>A</sub>." },
            { value: 3.011e23, tol: 0.01, msg: "Ese es el número de átomos de O (2 por molécula). La pregunta pide moléculas de {O2}." }
          ],
          hint: "N = n × N<sub>A</sub>. Escribe el resultado como 1,23e23.",
          explain: "N = 0,250 mol × 6,022×10<sup>23</sup> moléculas/mol = 1,51×10<sup>23</sup> moléculas de {O2}."
        }
      ]
    },

    // ───────────────────────────── MÓDULO 2
    {
      id: "m2",
      name: "Módulo 2 · Reactores en línea",
      short: "Ecuaciones químicas y balanceo",
      system: "Reactores",
      difficulty: "intermedio",
      briefing: {
        intro:
          "Los reactores de la base solo funcionan si cada ecuación está balanceada: la masa no se crea ni se destruye (ley de Lavoisier), así que cada átomo de los reactivos debe aparecer en los productos.",
        concepts: [
          "<b>Coeficientes:</b> los números delante de cada fórmula. Son lo único que se ajusta al balancear.",
          "<b>Subíndices:</b> nunca se cambian. Cambiar {H2O} por {H2O2} convierte el agua en peróxido de hidrógeno, otra sustancia.",
          "<b>Método por tanteo:</b> empieza por los elementos que aparecen en un solo compuesto de cada lado (metales, carbono), deja H y O para el final y verifica todos los átomos. Usa los enteros más pequeños posibles."
        ],
        example: {
          title: "Ejemplo resuelto",
          problem: "Balancea {H2 + O2 -> H2O}",
          steps: [
            "Oxígeno: 2 a la izquierda, 1 a la derecha. Coloca 2 delante del agua: {H2 + O2 -> 2H2O}",
            "Hidrógeno: ahora hay 4 a la derecha. Coloca 2 delante del {H2}: {2H2 + O2 -> 2H2O}",
            "Verificación: H 4 = 4, O 2 = 2. Coeficientes 2, 1, 2"
          ]
        }
      },
      challenges: [
        {
          id: "m2c1",
          type: "mcq",
          difficulty: "basico",
          prompt: "Un técnico quiere balancear {H2 + O2 -> H2O} escribiendo {H2 + O2 -> H2O2}. ¿Qué está mal?",
          options: [
            { text: "Cambió un subíndice, y con eso cambió la sustancia producida", correct: true },
            { text: "Nada: la ecuación queda balanceada y es válida", why: "Los átomos cuadran, pero {H2O2} es peróxido de hidrógeno, no agua. La ecuación ya no describe la reacción real." },
            { text: "Debió cambiar el subíndice del {O2} a {O1}", why: "Tampoco se pueden cambiar subíndices de reactivos: el oxígeno gaseoso es diatómico, {O2}." },
            { text: "Falta multiplicar todos los subíndices por 2", why: "Los subíndices nunca se modifican. Solo se ajustan los coeficientes." }
          ],
          hint: "Pregúntate si {H2O2} sigue siendo agua.",
          explain: "Al balancear solo se cambian coeficientes. Los subíndices definen la identidad de cada sustancia: {H2O} es agua y {H2O2} es peróxido de hidrógeno."
        },
        {
          id: "m2c2",
          type: "balance",
          difficulty: "intermedio",
          prompt: "El electrolizador separa agua en hidrógeno y oxígeno para respirar. Balancea la ecuación.",
          reactants: ["H2O"],
          products: ["H2", "O2"],
          answer: [2, 2, 1],
          hint: "Iguala primero el oxígeno: hay 1 a la izquierda y 2 a la derecha.",
          explain: "{2H2O -> 2H2 + O2}. H: 4 = 4; O: 2 = 2. Por cada 2 mol de agua se obtiene 1 mol de {O2}."
        },
        {
          id: "m2c3",
          type: "balance",
          difficulty: "intermedio",
          prompt: "El reactor Sabatier, que se usa en la Estación Espacial Internacional, recupera el {CO2} exhalado y lo convierte en metano y agua. Balancea la ecuación.",
          reactants: ["CO2", "H2"],
          products: ["CH4", "H2O"],
          answer: [1, 4, 1, 2],
          hint: "El carbono ya está igualado. Iguala el oxígeno con el agua y al final el hidrógeno.",
          explain: "{CO2 + 4H2 -> CH4 + 2H2O}. C: 1 = 1; O: 2 = 2; H: 8 = 4 + 4. El agua vuelve al electrolizador y el metano sirve como combustible."
        },
        {
          id: "m2c4",
          type: "order",
          difficulty: "intermedio",
          prompt: "Escribe el protocolo para balancear cualquier ecuación por tanteo. Ordena los pasos.",
          steps: [
            "Escribir las fórmulas correctas de reactivos y productos",
            "Contar los átomos de cada elemento a cada lado",
            "Ajustar coeficientes empezando por los elementos que aparecen en un solo compuesto de cada lado",
            "Ajustar el hidrógeno y después el oxígeno",
            "Verificar todos los átomos y reducir a los enteros más pequeños"
          ],
          hint: "No puedes contar átomos sin fórmulas, y no puedes verificar sin haber ajustado.",
          explain: "Fórmulas → conteo → elementos únicos (metales, C) → H y O → verificación. H y O suelen ir al final porque aparecen en muchos compuestos y se desajustan con cada cambio."
        },
        {
          id: "m2c5",
          type: "balance",
          difficulty: "avanzado",
          prompt: "Si el electrolizador falla, la base enciende velas de oxígeno: el clorato de sodio se descompone al calentarse. Balancea la ecuación.",
          reactants: ["NaClO3"],
          products: ["NaCl", "O2"],
          answer: [2, 2, 3],
          hint: "Hay 3 átomos de O a la izquierda y 2 a la derecha. El mínimo común múltiplo es 6.",
          explain: "{2NaClO3 -> 2NaCl + 3O2}. Na: 2 = 2; Cl: 2 = 2; O: 6 = 6. Es una reacción de descomposición: un solo reactivo da varios productos."
        }
      ]
    },

    // ───────────────────────────── MÓDULO 3
    {
      id: "m3",
      name: "Módulo 3 · Soporte vital",
      short: "Relaciones mol–mol y masa–masa",
      system: "Soporte vital",
      difficulty: "intermedio",
      briefing: {
        intro:
          "Una ecuación balanceada es una receta en moles. Los coeficientes dicen en qué proporción reaccionan y se forman las sustancias, y con eso puedes predecir cuánto producto obtendrás.",
        concepts: [
          "<b>Razón molar:</b> en {2H2 + O2 -> 2H2O}, 2 mol de {H2} reaccionan con 1 mol de {O2} y forman 2 mol de {H2O}. La proporción vale en moles, no en gramos.",
          "<b>Ruta masa–masa:</b> gramos de A → (÷ M<sub>A</sub>) → moles de A → (× razón molar B/A) → moles de B → (× M<sub>B</sub>) → gramos de B.",
          "La ecuación debe estar balanceada antes de usar cualquier razón molar."
        ],
        example: {
          title: "Ejemplo resuelto",
          problem: "¿Cuántos gramos de {O2} se obtienen al electrolizar 36,04 g de {H2O}? ({2H2O -> 2H2 + O2})",
          steps: [
            "Moles de agua: 36,04 g ÷ 18,02 g/mol = 2,000 mol {H2O}",
            "Razón molar: 1 mol {O2} / 2 mol {H2O} → 2,000 × ½ = 1,000 mol {O2}",
            "Masa: 1,000 mol × 32,00 g/mol = 32,00 g de {O2}"
          ]
        }
      },
      challenges: [
        {
          id: "m3c1",
          type: "mcq",
          difficulty: "basico",
          prompt: "Para la reacción {2H2 + O2 -> 2H2O}, ¿qué afirmación es correcta?",
          options: [
            { text: "2 mol de {H2} reaccionan con 1 mol de {O2}", correct: true },
            { text: "2 g de {H2} reaccionan con 1 g de {O2}", why: "Los coeficientes son proporciones en moles, no en gramos. 2 mol de {H2} pesan 4,03 g y 1 mol de {O2} pesa 32,00 g." },
            { text: "La masa de los productos es menor que la de los reactivos", why: "La masa se conserva: 4,03 g + 32,00 g = 36,03 g de agua." },
            { text: "2 moléculas de {H2} producen 1 molécula de {H2O}", why: "Según los coeficientes, 2 moléculas de {H2} producen 2 moléculas de agua." }
          ],
          hint: "Los coeficientes cuentan partículas o moles.",
          explain: "Los coeficientes indican la proporción en moles (o moléculas): 2 : 1 : 2. Las masas guardan otra proporción porque cada sustancia tiene distinta masa molar."
        },
        {
          id: "m3c2",
          type: "numeric",
          difficulty: "intermedio",
          prompt: "El reactor Sabatier ({CO2 + 4H2 -> CH4 + 2H2O}) recibe 3,00 mol de {CO2}. ¿Cuántos moles de {H2} se necesitan para que reaccione todo?",
          unit: "mol",
          answer: 12.0,
          tolerance: 0.01,
          traps: [
            { value: 0.75, msg: "Usaste la razón al revés (1/4). Por cada mol de {CO2} hacen falta 4 mol de {H2}: 3,00 × 4." },
            { value: 3.0, msg: "La proporción no es 1 : 1. Mira el coeficiente del {H2} en la ecuación balanceada." },
            { value: 6.0, msg: "Esa sería la razón del agua (2 mol por mol de {CO2}). Para el {H2} el coeficiente es 4." }
          ],
          hint: "Razón molar: 4 mol {H2} / 1 mol {CO2}.",
          explain: "3,00 mol {CO2} × (4 mol {H2} / 1 mol {CO2}) = 12,0 mol de {H2}."
        },
        {
          id: "m3c3",
          type: "order",
          difficulty: "intermedio",
          prompt: "Ordena el procedimiento para calcular cuántos gramos de producto B se obtienen a partir de una masa de reactivo A.",
          steps: [
            "Escribir y balancear la ecuación química",
            "Convertir la masa de A a moles dividiendo entre M<sub>A</sub>",
            "Multiplicar por la razón molar (coef. B / coef. A)",
            "Convertir los moles de B a gramos multiplicando por M<sub>B</sub>"
          ],
          hint: "Los coeficientes solo sirven para moles, así que primero hay que llegar a moles.",
          explain: "Ecuación balanceada → gramos de A a moles → razón molar → moles de B a gramos. Saltarse la conversión a moles es el error más común."
        },
        {
          id: "m3c4",
          type: "numeric",
          difficulty: "intermedio",
          prompt: "Una vela de oxígeno contiene 500 g de {NaClO3}. Con {2NaClO3 -> 2NaCl + 3O2}, ¿cuántos gramos de {O2} libera?",
          unit: "g",
          answer: 225.5,
          tolerance: 0.01,
          traps: [
            { value: 150.3, tol: 0.015, msg: "Usaste la razón 1 : 1. La ecuación indica 3 mol de {O2} por cada 2 mol de {NaClO3}." },
            { value: 112.7, tol: 0.015, msg: "Usaste la masa molar del O (16,00) en lugar de la del {O2} (32,00 g/mol)." },
            { value: 100.2, tol: 0.015, msg: "Usaste la razón 2/3 invertida. Debe ser 3 mol {O2} / 2 mol {NaClO3}." }
          ],
          hint: "M({NaClO3}) = 22,99 + 35,45 + 3(16,00) = 106,44 g/mol. Luego usa la razón 3/2.",
          explain: "n({NaClO3}) = 500 ÷ 106,44 = 4,697 mol → n({O2}) = 4,697 × 3/2 = 7,046 mol → m = 7,046 × 32,00 = 225 g de {O2}."
        },
        {
          id: "m3c5",
          type: "numeric",
          difficulty: "avanzado",
          prompt: "Cada astronauta exhala cerca de 1,00 kg de {CO2} al día. Los filtros de hidróxido de litio lo absorben: {2LiOH + CO2 -> Li2CO3 + H2O}. ¿Cuántos gramos de {LiOH} se consumen por astronauta al día?",
          unit: "g",
          answer: 1088,
          tolerance: 0.015,
          traps: [
            { value: 544.2, tol: 0.015, msg: "Olvidaste el coeficiente 2 del {LiOH}: por cada mol de {CO2} se gastan 2 mol de {LiOH}." },
            { value: 1.088, tol: 0.015, msg: "El resultado está en kilogramos. La pregunta pide gramos." }
          ],
          hint: "Pasa 1,00 kg a 1000 g. M({LiOH}) = 6,94 + 16,00 + 1,008 = 23,95 g/mol.",
          explain: "n({CO2}) = 1000 ÷ 44,01 = 22,72 mol → n({LiOH}) = 2 × 22,72 = 45,44 mol → m = 45,44 × 23,95 = 1,09×10<sup>3</sup> g. Por eso las misiones largas prefieren sistemas regenerables como el Sabatier."
        }
      ]
    },

    // ───────────────────────────── MÓDULO 4
    {
      id: "m4",
      name: "Módulo 4 · Planta de agua",
      short: "Reactivo limitante y rendimiento",
      system: "Planta de agua",
      difficulty: "avanzado",
      briefing: {
        intro:
          "En la práctica los reactivos casi nunca llegan en la proporción exacta. Uno se acaba primero y detiene la reacción: es el reactivo limitante. Además, en el laboratorio se obtiene menos producto que el calculado.",
        concepts: [
          "<b>Reactivo limitante:</b> el que se consume por completo. Para encontrarlo, divide los moles de cada reactivo entre su coeficiente: el menor cociente es el limitante.",
          "<b>Reactivo en exceso:</b> el que sobra al terminar la reacción.",
          "<b>Rendimiento teórico:</b> la cantidad máxima de producto, calculada a partir del limitante. <b>Rendimiento real:</b> lo que se obtiene de verdad.",
          "<b>Rendimiento porcentual</b> = (rendimiento real ÷ rendimiento teórico) × 100."
        ],
        example: {
          title: "Ejemplo resuelto",
          problem: "Se mezclan 4,0 mol de {H2} con 3,0 mol de {O2}: {2H2 + O2 -> 2H2O}. ¿Cuál es el limitante y cuánta agua se forma?",
          steps: [
            "Cocientes: {H2}: 4,0 ÷ 2 = 2,0; {O2}: 3,0 ÷ 1 = 3,0",
            "El menor es el del {H2}: es el limitante. El {O2} está en exceso",
            "Agua: 4,0 mol {H2} × (2 mol {H2O} / 2 mol {H2}) = 4,0 mol {H2O}; sobran 3,0 − 2,0 = 1,0 mol de {O2}"
          ]
        }
      },
      challenges: [
        {
          id: "m4c1",
          type: "mcq",
          difficulty: "intermedio",
          prompt: "Se cargan 2,0 mol de {CO2} y 6,0 mol de {H2} en el reactor Sabatier ({CO2 + 4H2 -> CH4 + 2H2O}). ¿Cuál es el reactivo limitante?",
          options: [
            { text: "{H2}", correct: true },
            { text: "{CO2}", why: "Hay menos moles de {CO2}, pero eso no basta: el {H2} se consume 4 veces más rápido. {CO2}: 2,0 ÷ 1 = 2,0; {H2}: 6,0 ÷ 4 = 1,5." },
            { text: "Ninguno: están en proporción exacta", why: "La proporción exacta sería 1 : 4. Con 2,0 mol de {CO2} harían falta 8,0 mol de {H2}." },
            { text: "Los dos se agotan al mismo tiempo", why: "Solo ocurre si los cocientes moles/coeficiente son iguales: aquí son 2,0 y 1,5." }
          ],
          hint: "No compares los moles directamente: divide cada uno entre su coeficiente.",
          explain: "{CO2}: 2,0 ÷ 1 = 2,0; {H2}: 6,0 ÷ 4 = 1,5. El menor cociente corresponde al {H2}, que es el limitante. El reactivo con menos moles no siempre es el limitante."
        },
        {
          id: "m4c2",
          type: "numeric",
          difficulty: "intermedio",
          prompt: "Con la carga anterior (2,0 mol de {CO2} y 6,0 mol de {H2}), ¿cuántos moles de {CH4} se forman como máximo?",
          unit: "mol",
          answer: 1.5,
          tolerance: 0.01,
          traps: [
            { value: 2.0, msg: "Calculaste a partir del {CO2}, que está en exceso. El producto se calcula siempre con el limitante ({H2})." },
            { value: 6.0, msg: "Usaste la razón 1 : 1 con el {H2}. Son 4 mol de {H2} por cada mol de {CH4}." },
            { value: 24.0, msg: "Multiplicaste por 4 en vez de dividir. La razón es 1 mol {CH4} / 4 mol {H2}." }
          ],
          hint: "Parte del limitante: 6,0 mol de {H2} × (1 mol {CH4} / 4 mol {H2}).",
          explain: "6,0 mol {H2} × (1 mol {CH4} / 4 mol {H2}) = 1,5 mol de {CH4}. Sobra 2,0 − 1,5 = 0,5 mol de {CO2}."
        },
        {
          id: "m4c3",
          type: "numeric",
          difficulty: "avanzado",
          prompt: "La celda de combustible de la planta de agua recibe 10,0 g de {H2} y 64,0 g de {O2} ({2H2 + O2 -> 2H2O}). ¿Cuál es la masa máxima de agua que puede formarse?",
          unit: "g",
          answer: 72.06,
          tolerance: 0.01,
          traps: [
            { value: 89.36, tol: 0.015, msg: "Calculaste a partir del {H2}, pero está en exceso. {H2}: 4,96 ÷ 2 = 2,48; {O2}: 2,00 ÷ 1 = 2,00. El limitante es el {O2}." },
            { value: 74.0, tol: 0.005, msg: "Sumaste las masas de los reactivos. No todo reacciona: el {H2} está en exceso y una parte sobra." },
            { value: 36.03, tol: 0.015, msg: "Usaste la razón 1 : 1 entre {O2} y agua. Por cada mol de {O2} se forman 2 mol de {H2O}." }
          ],
          hint: "Pasa ambos a moles (M({H2}) = 2,016; M({O2}) = 32,00), divide entre sus coeficientes y trabaja con el menor.",
          explain: "n({H2}) = 10,0 ÷ 2,016 = 4,96 mol; n({O2}) = 64,0 ÷ 32,00 = 2,00 mol. Cocientes: 2,48 y 2,00 → limitante {O2}. Agua: 2,00 × 2 = 4,00 mol × 18,02 = 72,1 g."
        },
        {
          id: "m4c4",
          type: "numeric",
          difficulty: "avanzado",
          prompt: "Al final del ciclo se recogen 63,4 g de agua, aunque el rendimiento teórico era 72,1 g. ¿Cuál es el rendimiento porcentual?",
          unit: "%",
          answer: 87.98,
          tolerance: 0.006,
          traps: [
            { value: 113.7, tol: 0.01, msg: "Invertiste la fracción. Es real ÷ teórico; el rendimiento no puede superar el 100 %." },
            { value: 0.8798, tol: 0.01, msg: "Ese es el cociente sin multiplicar por 100. Exprésalo como porcentaje." }
          ],
          hint: "Rendimiento % = (real ÷ teórico) × 100.",
          explain: "(63,4 g ÷ 72,1 g) × 100 = 88,0 %. Parte del agua se pierde como vapor y en reacciones incompletas."
        },
        {
          id: "m4c5",
          type: "match",
          difficulty: "intermedio",
          prompt: "Antes de la misión final, el sistema pide confirmar el vocabulario. Une cada concepto con su significado.",
          pairs: [
            { left: "Reactivo limitante", right: "Se consume primero y fija la cantidad de producto" },
            { left: "Reactivo en exceso", right: "Queda sin reaccionar al final" },
            { left: "Rendimiento teórico", right: "Cantidad máxima de producto calculada por estequiometría" },
            { left: "Rendimiento real", right: "Cantidad de producto obtenida en la práctica" },
            { left: "Rendimiento porcentual", right: "(real ÷ teórico) × 100" }
          ],
          hint: "«Teórico» se calcula en papel; «real» se mide en el laboratorio.",
          explain: "El limitante determina el rendimiento teórico; el exceso sobra; la comparación entre lo real y lo teórico da el rendimiento porcentual."
        }
      ]
    },

    // ───────────────────────────── MISIÓN FINAL
    {
      id: "m5",
      name: "Misión final · El taller de hierro",
      short: "Actividad integradora",
      system: "Taller",
      difficulty: "avanzado",
      final: true,
      briefing: {
        intro:
          "La tormenta rompió una pieza del casco y no hay repuestos. El suelo marciano es rojo por el óxido de hierro(III), {Fe2O3}. Puedes reducirlo con monóxido de carbono en el horno del taller para obtener hierro metálico. En esta misión usarás todo lo aprendido: balanceo, masa molar, reactivo limitante y rendimiento.",
        concepts: [
          "<b>Situación:</b> el horno recibe 320 g de {Fe2O3} y 140 g de {CO}. Productos: hierro ({Fe}) y {CO2}.",
          "<b>Tu tarea:</b> balancear, identificar el limitante, calcular el hierro que puede obtenerse y evaluar el rendimiento del horno.",
          "Los cuatro pasos están encadenados: cada resultado sirve para el siguiente."
        ],
        example: {
          title: "Recordatorio",
          problem: "Cadena completa de cálculo",
          steps: [
            "Balancear → pasar masas a moles → dividir entre coeficientes",
            "Menor cociente = limitante → producto teórico desde el limitante",
            "Rendimiento % = real ÷ teórico × 100"
          ]
        }
      },
      challenges: [
        {
          id: "m5c1",
          type: "balance",
          difficulty: "avanzado",
          prompt: "Paso 1. Balancea la reducción del óxido de hierro(III) en el horno.",
          reactants: ["Fe2O3", "CO"],
          products: ["Fe", "CO2"],
          answer: [1, 3, 2, 3],
          hint: "Iguala primero el Fe. Luego observa que cada {CO} gana un oxígeno al pasar a {CO2}: el {Fe2O3} aporta 3 oxígenos.",
          explain: "{Fe2O3 + 3CO -> 2Fe + 3CO2}. Fe: 2 = 2; C: 3 = 3; O: 3 + 3 = 6 = 6."
        },
        {
          id: "m5c2",
          type: "mcq",
          difficulty: "avanzado",
          prompt: "Paso 2. Con 320 g de {Fe2O3} (M = 159,70 g/mol) y 140 g de {CO} (M = 28,01 g/mol), ¿cuál es el reactivo limitante?",
          options: [
            { text: "{CO}", correct: true },
            { text: "{Fe2O3}", why: "n({Fe2O3}) = 2,00 mol → 2,00 ÷ 1 = 2,00. n({CO}) = 5,00 mol → 5,00 ÷ 3 = 1,67. El menor cociente es el del {CO}." },
            { text: "Ninguno: están en proporción exacta", why: "La proporción exacta exigiría 6,00 mol de {CO} para 2,00 mol de {Fe2O3}; solo hay 5,00 mol." },
            { text: "No se puede saber sin conocer el rendimiento", why: "El limitante depende solo de las cantidades iniciales y de la ecuación balanceada, no del rendimiento." }
          ],
          hint: "Calcula los moles de cada uno y divídelos entre 1 y 3, sus coeficientes.",
          explain: "n({Fe2O3}) = 320 ÷ 159,70 = 2,00 mol; n({CO}) = 140 ÷ 28,01 = 5,00 mol. Cocientes: 2,00 y 1,67 → el limitante es el {CO}."
        },
        {
          id: "m5c3",
          type: "numeric",
          difficulty: "avanzado",
          prompt: "Paso 3. ¿Cuántos gramos de hierro se pueden obtener como máximo? (M({Fe}) = 55,85 g/mol)",
          unit: "g",
          answer: 186.1,
          tolerance: 0.01,
          traps: [
            { value: 223.8, tol: 0.015, msg: "Calculaste desde el {Fe2O3}, que está en exceso. Parte de los 5,00 mol de {CO}, el limitante." },
            { value: 279.2, tol: 0.015, msg: "Usaste la razón 1 : 1 entre {CO} y {Fe}. Son 2 mol de {Fe} por cada 3 mol de {CO}." },
            { value: 418.8, tol: 0.015, msg: "Usaste la razón 3/2 invertida. Debe ser 2 mol {Fe} / 3 mol {CO}." }
          ],
          hint: "n({Fe}) = 5,00 mol {CO} × (2 mol {Fe} / 3 mol {CO}). Luego multiplica por 55,85.",
          explain: "n({Fe}) = 4,998 × 2/3 = 3,332 mol → m = 3,332 × 55,85 = 186 g de {Fe} (rendimiento teórico). Sobran unos 54 g de {Fe2O3}."
        },
        {
          id: "m5c4",
          type: "numeric",
          difficulty: "avanzado",
          prompt: "Paso 4. Del horno salen 167 g de hierro. ¿Cuál fue el rendimiento porcentual? Si supera el 85 %, la pieza del casco puede fabricarse.",
          unit: "%",
          answer: 89.74,
          tolerance: 0.006,
          traps: [
            { value: 74.6, tol: 0.01, msg: "Usaste como teórico 223,8 g, calculado desde el {Fe2O3}. El teórico se calcula con el limitante: 186 g." },
            { value: 111.4, tol: 0.01, msg: "Invertiste la fracción: es real ÷ teórico." }
          ],
          hint: "Rendimiento % = (167 g ÷ 186,1 g) × 100.",
          explain: "(167 ÷ 186,1) × 100 = 89,7 %. Supera el 85 %: la pieza se fabrica y la base queda restaurada."
        }
      ]
    }
  ],

  // Fundamentación química y bibliografía (página «Fundamentos»)
  foundation: [
    { title: "El mol y la masa molar", text: "El mol es la unidad del SI para la cantidad de sustancia y se define a partir de la constante de Avogadro, N<sub>A</sub> = 6,022 140 76×10<sup>23</sup> mol<sup>−1</sup> (valor exacto desde 2019). La masa molar, en g/mol, es numéricamente igual a la masa de la unidad fórmula en u y permite convertir masa en cantidad de sustancia: n = m / M." },
    { title: "Ecuaciones químicas y conservación de la masa", text: "Una ecuación química balanceada respeta la ley de conservación de la masa de Lavoisier: el número de átomos de cada elemento es igual en reactivos y productos. Se ajustan solo los coeficientes estequiométricos; los subíndices definen la identidad de cada sustancia." },
    { title: "Relaciones estequiométricas", text: "Los coeficientes de una ecuación balanceada expresan razones molares. Los cálculos masa–masa siguen la ruta gramos → moles → razón molar → moles → gramos." },
    { title: "Reactivo limitante y rendimiento", text: "El reactivo limitante se consume por completo y determina la cantidad máxima de producto (rendimiento teórico). El rendimiento porcentual compara lo obtenido experimentalmente con lo teórico: (real ÷ teórico) × 100." },
    { title: "Contexto real del escenario", text: "Las reacciones del juego se usan en vuelos espaciales: la electrólisis del agua y el reactor Sabatier forman parte del sistema de soporte vital de la Estación Espacial Internacional; los filtros de LiOH se usaron en las misiones Apolo; las velas de clorato de sodio son una fuente de oxígeno de emergencia. La reducción de Fe<sub>2</sub>O<sub>3</sub> con CO es la reacción principal del alto horno." }
  ],
  bibliography: [
    "Chang, R. y Goldsby, K. A. (2017). <i>Química</i> (12.ª ed.). McGraw-Hill Education.",
    "Brown, T. L., LeMay, H. E., Bursten, B. E., Murphy, C. J., Woodward, P. M. y Stoltzfus, M. W. (2014). <i>Química: la ciencia central</i> (12.ª ed.). Pearson Educación.",
    "Petrucci, R. H., Herring, F. G., Madura, J. D. y Bissonnette, C. (2011). <i>Química general</i> (10.ª ed.). Pearson Educación.",
    "Whitten, K. W., Davis, R. E., Peck, M. L. y Stanley, G. G. (2015). <i>Química</i> (10.ª ed.). Cengage Learning.",
    "Prohaska, T. et al. (2022). Standard atomic weights of the elements 2021 (IUPAC Technical Report). <i>Pure and Applied Chemistry</i>, 94(5), 573–600.",
    "NASA. (2023). <i>Environmental Control and Life Support System (ECLSS)</i>. National Aeronautics and Space Administration."
  ]
};
