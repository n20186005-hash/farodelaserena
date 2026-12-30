import { getLangFromUrl } from '../i18n/ui';

export const routeMapSlug = 'la-serena-travel-map';

type Source = readonly [label: string, href: string];
export const sources = {
  "regional": [
    "SERNATUR Coquimbo · La Serena",
    "https://turismoregiondecoquimbo.cl/wp-content/uploads/2026/04/Destino-La-Serena-Ingles.pdf"
  ],
  "plaza": [
    "Turismo La Serena · Plaza de Armas",
    "https://turismolaserena.cl/plaza-de-armas-de-la-serena"
  ],
  "archaeology": [
    "Museo Arqueológico de La Serena",
    "https://www.museoarqueologicolaserena.gob.cl/planifica-tu-visita"
  ],
  "market": [
    "Turismo La Serena · La Recova",
    "https://turismolaserena.cl/la-recova"
  ],
  "wetlands": [
    "Ministerio del Medio Ambiente · Humedales de la Bahía de Coquimbo",
    "https://gefhumedales.mma.gob.cl/wp-content/uploads/2025/01/Guia-de-los-humedales-de-la-Bhia-de-Coquimbo.pdf#page=2"
  ],
  "fishingVillage": [
    "Gobierno Regional de Coquimbo · Caleta San Pedro",
    "https://ide.gorecoquimbo.cl/noticias/archivos/Informe1_CaletasPesqueras_DIPLADE%202025.pdf#page=21"
  ],
  "elquiRiver": [
    "Ministerio del Medio Ambiente · Humedal Río Elqui",
    "https://gef.mma.gob.cl/humedales/rio-elqui-es-reconocido-como-primer-humedal-urbano-de-la-region-de-coquimbo/"
  ],
  "lighthouse": [
    "Turismo La Serena · Faro Monumental",
    "https://turismolaserena.cl/faro-la-serena"
  ],
  "beaches": [
    "DIRECTEMAR · Playas Chile",
    "https://www.directemar.cl/servicios-online/aplicaciones-moviles/playas-chile"
  ],
  "park": [
    "Turismo La Serena · Parque Pedro de Valdivia",
    "https://turismolaserena.cl/parque-pedro-de-valdivia"
  ],
  "garden": [
    "CMP · Kokoro No Niwa",
    "https://www.cmp.cl/en/jardin-japones/"
  ],
  "sculptures": [
    "Diario El Día · Inicio de la restauración del Museo al Aire Libre (prensa local)",
    "https://www.diarioeldia.cl/noticias/2026/11/11/156599-inician-restauracion-de-las-34-esculturas-del-museo-al-aire-libre-de-la-serena"
  ],
  "elMolle": [
    "SERNATUR · El Molle",
    "https://chile.travel/atractivos/el-molle/"
  ],
  "vicuna": [
    "SERNATUR · Vicuña",
    "https://chile.travel/atractivos/vicuna/"
  ],
  "vicunaPlaza": [
    "Camino a Gabriela Mistral · Plaza Gabriela Mistral de Vicuña",
    "https://www.caminoagabrielamistral.cl/ruta-cultural/vicuna/plaza-gabriela-mistral-de-vicuna"
  ],
  "vicunaMuseum": [
    "Servicio Nacional del Patrimonio Cultural · Museo Gabriela Mistral de Vicuña",
    "https://www.mgmistral.gob.cl/"
  ],
  "immigration": [
    "Servicio Nacional de Migraciones · Turismo",
    "https://serviciomigraciones.cl/permanencia-transitoria/subcategorias/turistas/"
  ],
  "emergency": [
    "Consulado de Chile · Emergencias",
    "https://www.consulado.gob.cl/emergencias-en-chile"
  ]
} satisfies Record<string, Source>;
export type SourceId = keyof typeof sources;

type Stop = { id: string; name: string; zh: string; x: number; y: number; number: number };
type Route = { id: string; color: string; dash: string; via?: string; sources: SourceId[]; stops: Stop[] };

export const routes: Route[] = [
  {
    "id": "heritage",
    "color": "#923f2c",
    "dash": "8 5",
    "sources": [
      "plaza",
      "archaeology",
      "market"
    ],
    "stops": [
      {
        "id": "plaza-de-armas",
        "name": "Plaza de Armas de La Serena",
        "zh": "拉塞雷纳武器广场",
        "x": 280,
        "y": 296,
        "number": 1
      },
      {
        "id": "museo-arqueologico",
        "name": "Museo Arqueológico de La Serena",
        "zh": "拉塞雷纳考古博物馆",
        "x": 344,
        "y": 296,
        "number": 2
      },
      {
        "id": "la-recova",
        "name": "Mercado La Recova",
        "zh": "拉雷科瓦市场",
        "x": 378,
        "y": 271,
        "number": 3
      }
    ]
  },
  {
    "id": "wetlands",
    "color": "#326344",
    "dash": "3 6",
    "via": "105,78 165,94 166,127 128,145 167,160 163,175 113,183",
    "sources": [
      "regional",
      "wetlands",
      "fishingVillage",
      "elquiRiver"
    ],
    "stops": [
      {
        "id": "punta-teatinos",
        "name": "Humedal Laguna Saladita de Punta Teatinos",
        "zh": "特阿蒂诺斯角萨拉迪塔潟湖湿地",
        "x": 105,
        "y": 78,
        "number": 4
      },
      {
        "id": "caleta-san-pedro",
        "name": "Caleta San Pedro",
        "zh": "圣佩德罗渔村",
        "x": 128,
        "y": 145,
        "number": 5
      },
      {
        "id": "rio-elqui",
        "name": "Desembocadura del río Elqui",
        "zh": "埃尔基河河口",
        "x": 113,
        "y": 183,
        "number": 6
      }
    ]
  },
  {
    "id": "coast",
    "color": "#1c6090",
    "dash": "11 5",
    "sources": [
      "regional",
      "lighthouse",
      "beaches"
    ],
    "stops": [
      {
        "id": "faro-monumental",
        "name": "Faro Monumental de La Serena",
        "zh": "拉塞雷纳纪念灯塔",
        "x": 110,
        "y": 256,
        "number": 7
      },
      {
        "id": "playa-la-barca",
        "name": "Playa La Barca",
        "zh": "拉巴尔卡海滩",
        "x": 107,
        "y": 319,
        "number": 8
      },
      {
        "id": "playa-cuatro-esquinas",
        "name": "Playa Cuatro Esquinas",
        "zh": "四角海滩",
        "x": 111,
        "y": 376,
        "number": 9
      }
    ]
  },
  {
    "id": "family",
    "color": "#663f87",
    "dash": "10 4 2 4",
    "sources": [
      "park",
      "garden",
      "sculptures"
    ],
    "stops": [
      {
        "id": "parque-pedro-de-valdivia",
        "name": "Parque Pedro de Valdivia",
        "zh": "佩德罗·德·巴尔迪维亚公园",
        "x": 222,
        "y": 271,
        "number": 10
      },
      {
        "id": "kokoro-no-niwa",
        "name": "Jardín del Corazón (Kokoro No Niwa)",
        "zh": "日式庭园（心之庭园）",
        "x": 220,
        "y": 334,
        "number": 11
      },
      {
        "id": "alameda-francisco-de-aguirre",
        "name": "Museo al Aire Libre de la Alameda Francisco de Aguirre",
        "zh": "弗朗西斯科·德·阿吉雷大道露天雕塑馆",
        "x": 264,
        "y": 363,
        "number": 12
      }
    ]
  },
  {
    "id": "valley",
    "color": "#855500",
    "dash": "7 4 2 4",
    "via": "45,502 113,501 164,486 205,491 228,486 280,492 306,503 365,495",
    "sources": [
      "regional",
      "elMolle",
      "vicuna",
      "vicunaPlaza",
      "vicunaMuseum"
    ],
    "stops": [
      {
        "id": "algarrobito",
        "name": "Algarrobito",
        "zh": "阿尔加罗维托",
        "x": 113,
        "y": 501,
        "number": 13
      },
      {
        "id": "el-molle",
        "name": "El Molle",
        "zh": "埃尔莫列",
        "x": 205,
        "y": 491,
        "number": 14
      },
      {
        "id": "plaza-gabriela-mistral",
        "name": "Plaza Gabriela Mistral de Vicuña",
        "zh": "比库尼亚加夫列拉·米斯特拉尔广场",
        "x": 306,
        "y": 503,
        "number": 15
      },
      {
        "id": "museo-gabriela-mistral",
        "name": "Museo Gabriela Mistral de Vicuña",
        "zh": "比库尼亚加夫列拉·米斯特拉尔博物馆",
        "x": 365,
        "y": 495,
        "number": 16
      }
    ]
  }
];

const copy = {
  "es": {
    "title": "Mapa de La Serena: 5 rutas del Faro al Valle de Elqui",
    "description": "Elige entre cinco rutas por La Serena y el Valle de Elqui. Consulta el mapa, los tiempos a pie o en auto y los accesos antes de salir.",
    "nav": "Mapa turístico y rutas de La Serena",
    "intro": "El centro histórico se recorre a pie, el paseo costero va hacia el sur desde el Faro y los humedales quedan al norte. Elige entre patrimonio, observación de aves, costa, un paseo familiar y una escapada al Valle de Elqui. Si tienes un día, combina el centro por la mañana con la costa por la tarde y deja el valle para otra jornada.",
    "map": {
      "title": "Ubicación de las 16 paradas",
      "description": "El Pacífico queda al oeste; el río Elqui desemboca al norte del Faro y el valle continúa hacia el este. Los recuadros amplían el centro y el valle.",
      "caption": "Mapa esquemático. Los trazos indican el orden de las paradas; usa las calles y accesos señalizados sobre el terreno.",
      "ocean": "Océano Pacífico",
      "centre": "Centro de La Serena",
      "valley": "Valle de Elqui · Ruta 41",
      "north": "N",
      "index": "Índice de paradas"
    },
    "headings": {
      "routes": "Las cinco rutas",
      "tips": "Consejos para organizar el viaje",
      "faq": "Preguntas frecuentes",
        "sources": "Fuentes para tu visita"
    },
    "links": [
      "Historia del Faro",
      "Cómo llegar al Faro",
      "Horarios y entrada",
      "Tiempo y condiciones costeras"
    ],
    "routes": [
      {
        "title": "Patrimonio del centro",
        "duration": "2–3 h · a pie · Plaza de Armas → La Recova",
        "description": "Para quienes quieren entender la ciudad a través de su plaza, la arqueología regional y el mercado. Elige la mañana para visitar primero el museo y llegar a la Recova cerca del almuerzo.",
        "planning": "Haz el circuito por tu cuenta. Consulta las visitas guiadas y la agenda con el museo si viajas en grupo.",
        "stops": [
          "20–30 min, por la mañana. Empieza en el espacio público de la plaza; desde el lado de calle Los Carrera puedes ver la fachada de la Catedral.",
          "45–70 min. Desde la plaza, 6–10 min a pie hacia el este por Cordovez hasta Cienfuegos. La entrada general es gratuita; consulta el horario y las actividades del día.",
          "30–50 min hacia el mediodía. Desde el museo, 3–6 min a pie por Cienfuegos hacia Cantournet. Recorre el mercado y sus artesanías; las compras y la comida se pagan aparte."
        ]
      },
      {
        "title": "Aves y humedales del norte",
        "duration": "3–4 h · auto o taxi acordado · Punta Teatinos → borde norte del río Elqui",
        "description": "Sal desde La Serena temprano. Combina una laguna costera, una caleta y un estuario. Mantente en accesos públicos habilitados y observa las aves con binoculares desde suelo firme.",
        "planning": "Si vas en taxi, acuerda la espera y la vuelta antes de salir. Con camino cerrado, marejadas o acceso dudoso, dedica la mañana a la caleta; respeta las barreras y evita dunas y desembocaduras.",
        "stops": [
          "35–50 min, idealmente temprano. Desde el centro, calcula 25–40 min en auto por Ruta 5 Norte y el camino final de tierra. Usa solo el acceso público señalizado; confirma su estado antes de salir.",
          "30–45 min a media mañana. Regresa a Ruta 5 y calcula 15–25 min en auto hacia la caleta. Observa el litoral desde los espacios públicos; la comida se paga aparte y cada local fija sus horarios.",
          "20–35 min todavía de día. Desde la caleta, reserva 10–20 min en auto para acercarte al sector de la desembocadura por el mismo lado del río, según el acceso abierto. Haz la observación desde un borde público habilitado; si está cerrado, termina en la caleta. Calcula otros 15–25 min de regreso al centro."
        ]
      },
      {
        "title": "Paseo costero desde el Faro",
        "duration": "2–3 h · a pie · Faro Monumental → Cuatro Esquinas",
        "description": "Para ver el Pacífico y fotografiar el Faro. Sigue la vereda de Avenida del Mar hacia el sur y detente en dos sectores de playa. El tiempo incluye una pausa y el regreso en taxi. Si vuelves a pie, reserva hasta una hora adicional.",
        "planning": "El paseo exterior se hace por libre. Si quieres entrar al Faro, comprueba el horario antes. Quédate en el paseo si hay marejadas y báñate solo donde esté autorizado por la autoridad marítima y la señalización del día.",
        "stops": [
          "25–40 min. Empieza en la explanada. La tarde puede dar buena luz; para entrar, ajusta el inicio al horario vigente.",
          "15–25 min. Camina unos 25–35 min hacia el sur por Avenida del Mar. El paseo público permite mirar el mar sin bajar a la arena.",
          "25–40 min. Continúa 10–20 min a pie por la costanera. Termina cerca del cruce con avenida Cuatro Esquinas y vuelve por la misma vereda o toma un taxi desde la avenida."
        ]
      },
      {
        "title": "Mañana en familia",
        "duration": "2–3 h · a pie · Parque Pedro de Valdivia → Alameda Francisco de Aguirre",
        "description": "Para familias que prefieren tramos cortos y margen para pausas. Empieza en el parque y reserva el jardín japonés para cuando abra; deja el tramo de esculturas como un paseo breve.",
        "planning": "Consulta con CMP el horario y la entrada del jardín. Si la Alameda tiene cierres por trabajos, evita el tramo cercado y alarga la visita al jardín.",
        "stops": [
          "35–55 min por la mañana. Comienza en el parque por calle Brasil, en el sector de Pedro Pablo Muñoz. Da prioridad a los espacios recreativos abiertos y consulta el acceso municipal ante cierres.",
          "40–60 min. Camina 8–15 min al jardín, con entrada por Eduardo de la Barra. Recorre los senderos alrededor del agua y confirma el valor de la entrada con CMP.",
          "15–25 min. Desde el jardín, 5–10 min a pie hasta el paseo de la Alameda. Cruza por pasos señalizados. Es un espacio público; durante la restauración algunas esculturas pueden quedar ocultas."
        ]
      },
      {
        "title": "Pueblos del Valle de Elqui",
        "duration": "6–8 h · auto recomendado · La Serena → Vicuña → La Serena",
        "description": "Para dedicar un día a la vida del valle y a Gabriela Mistral. Sigue la Ruta 41 al este, visita dos localidades antes de Vicuña y deja tiempo para comer y volver.",
        "planning": "Sin auto, la opción sencilla es el bus interurbano directo a Vicuña y las dos paradas urbanas a pie. Si quieres bajar en los pueblos, comprueba las paradas y el último regreso con el operador antes de salir.",
        "stops": [
          "20–35 min a media mañana. Desde La Serena, unos 15–25 min por Ruta 41 en auto. Da un paseo por el pueblo; si encuentras un comercio abierto, prueba un producto local de papaya.",
          "30–45 min antes del almuerzo. Desde Algarrobito, unos 20–35 min en auto por Ruta 41. Pasea por las calles públicas del poblado; confirma por separado cualquier visita privada.",
          "20–35 min cerca del mediodía. Desde El Molle, calcula 25–40 min en auto. La plaza pública es un buen punto para comer cerca y tomar sombra.",
          "45–75 min, idealmente al comienzo de la tarde si el museo abre. Camina 8–12 min hacia el este por calle Gabriela Mistral hasta el número 759. Consulta la cartelera y el horario oficial; reserva 60–80 min para conducir de vuelta a La Serena."
        ]
      }
    ],
    "tips": [
      [
        "Hora y temporada",
        "En enero y febrero, sal temprano hacia la costa. Si el viento, la nubosidad o las marejadas cambian el plan, prioriza el centro. Para el valle lleva agua y una capa para la vuelta. Los tiempos son orientativos e incluyen pausas donde se indican."
      ],
      [
        "Entradas y traslados",
        "Comprueba la agenda del museo o del jardín el día anterior. Para el valle, pregunta primero por el último bus; para la laguna, acuerda el taxi de vuelta antes de salir. En la costa consulta la Dirección Meteorológica de Chile y los avisos marítimos."
      ],
      [
        "Documentos y conectividad",
        "Revisa los requisitos de ingreso según tu pasaporte con Migraciones. Guarda sin conexión el itinerario, el mapa y una copia de los documentos y de tu seguro. Lleva pesos chilenos en efectivo para compras pequeñas y pregunta por el pago con tarjeta en comercios rurales."
      ],
      [
        "Seguridad y respeto local",
        "Sigue los avisos de la Armada y los desvíos locales. En zonas húmedas mantén distancia de las aves y no atravieses cauces. Evita interrumpir servicios si entras en una iglesia. En Chile, llama al 131 para una ambulancia y al 133 para Carabineros."
      ]
    ],
    "faq": [
      [
        "¿Qué ruta conviene si solo tengo un día en La Serena?",
        "Haz el centro por la mañana y empieza el paseo costero en el Faro por la tarde. Si el interior del monumento es prioritario, visita primero el Faro según su horario."
      ],
      [
        "¿Se puede seguir el mapa sin auto?",
        "Sí: el centro, la ruta familiar y la costa son caminables. Para los humedales conviene acordar un taxi de ida y vuelta. Para Vicuña hay buses interurbanos; confirma horarios y paradas."
      ],
      [
        "¿Cuál es el mejor horario para ver aves en los humedales?",
        "Empieza temprano, con luz de día y tiempo para regresar. Consulta los avisos marítimos y el estado del acceso, y observa desde fuera del hábitat con binoculares."
      ],
      [
        "¿Qué plan conviene con niños si la playa no está habilitada para el baño?",
        "Haz el Parque Pedro de Valdivia y el jardín japonés, o recorre la explanada y la vereda costera si las condiciones lo permiten. Respeta las barreras y banderas de cada playa."
      ]
    ]
  },
  "en": {
    "title": "La Serena travel map: 5 routes from the lighthouse to Elqui Valley",
    "description": "Choose from five routes in La Serena and the Elqui Valley. Check the map, walking and driving times, and access before you set out.",
    "nav": "La Serena travel map and routes",
    "intro": "Walk the historic centre, head south from the lighthouse along the waterfront or go north for the wetlands. Choose from heritage, birdwatching, the coast, a family morning and a day in the Elqui Valley. For a one-day visit, pair the centre in the morning with the coast in the afternoon and save the valley for another day.",
    "map": {
      "title": "Locations of the 16 stops",
      "description": "The Pacific lies west; the Elqui River meets the sea north of the lighthouse, with the valley extending east. The insets show downtown and the valley in more detail.",
      "caption": "Schematic map. Lines show stop order. Follow marked streets and public entrances on the ground.",
      "ocean": "Pacific Ocean",
      "centre": "Downtown La Serena",
      "valley": "Elqui Valley · Route 41",
      "north": "N",
      "index": "Stop index"
    },
    "headings": {
      "routes": "Five routes",
      "tips": "Trip planning tips",
      "faq": "Frequently asked questions",
        "sources": "Sources for planning your visit"
    },
    "links": [
      "Lighthouse history",
      "Directions to the lighthouse",
      "Opening hours and admission",
      "Weather and coastal conditions"
    ],
    "routes": [
      {
        "title": "Historic centre",
        "duration": "2–3 hr · on foot · Plaza de Armas → La Recova",
        "description": "See the city’s main square, regional archaeology and the market in one walk. Go in the morning to visit the museum before reaching La Recova near lunchtime.",
        "planning": "Walk independently. If you are travelling in a group, check guided visits and events with the museum.",
        "stops": [
          "20–30 min in the morning. Start in the public square, where the Los Carrera side faces the cathedral’s façade.",
          "45–70 min. Walk 6–10 min east along Cordovez to Cienfuegos. General admission is free. Check opening hours and activities for your date.",
          "30–50 min around midday. Walk 3–6 min along Cienfuegos towards Cantournet. Browse the market and crafts. Food and purchases are paid separately."
        ]
      },
      {
        "title": "Birds and northern wetlands",
        "duration": "3–4 hr · car or prearranged taxi · Punta Teatinos → north side of the Elqui River",
        "description": "Leave La Serena early for a coastal lagoon, a fishing village and an estuary. Stay on open public approaches and watch birds through binoculars from firm ground.",
        "planning": "Agree on waiting time and a pickup before setting out by taxi. If roads are closed, surf is heavy or public access is unclear, spend the morning at the village. Keep out of dunes and river mouths and observe barriers.",
        "stops": [
          "35–50 min, ideally early. Allow 25–40 min from downtown by car via Ruta 5 Norte and the final dirt road. Use the signed public approach and verify road conditions beforehand.",
          "30–45 min in midmorning. Return to Ruta 5 and drive 15–25 min towards the village. Watch the coast from public areas. Food costs extra and each business sets its own hours.",
          "20–35 min in daylight. Allow 10–20 min by car from the village to reach the river-mouth area on the same side of the river, depending on the open approach. Observe from an open public edge and finish at the village if the approach is closed. Allow another 15–25 min back downtown."
        ]
      },
      {
        "title": "Waterfront walk from the lighthouse",
        "duration": "2–3 hr · on foot · Faro Monumental → Cuatro Esquinas",
        "description": "See the Pacific and photograph the lighthouse. Follow the Avenida del Mar footway south with two beachside stops. The timing includes a break and a taxi ride back. If you are walking both ways, allow up to another hour.",
        "planning": "The promenade is self-guided. Check current hours for lighthouse entry. During high surf, stay on the promenade. Swim only where the maritime authority and signs on the day permit it.",
        "stops": [
          "25–40 min. Start on the forecourt. Afternoon light can suit photos. If you plan to go inside, choose a start time that fits opening hours.",
          "15–25 min. Walk about 25–35 min south along Avenida del Mar. The public promenade offers sea views from above the sand.",
          "25–40 min. Continue 10–20 min on foot along the waterfront. Finish near Avenida Cuatro Esquinas and return on the same footway or take a taxi from the avenue."
        ]
      },
      {
        "title": "A family morning outdoors",
        "duration": "2–3 hr · on foot · Parque Pedro de Valdivia → Alameda Francisco de Aguirre",
        "description": "Choose this route for short walks and room for breaks. Start at the park, visit the Japanese garden after it opens and finish with a short walk along the sculpture promenade.",
        "planning": "Check garden hours and admission with CMP. If restoration works close parts of the Alameda, pass around the fenced section and stay longer in the garden.",
        "stops": [
          "35–55 min in the morning. Start at the park on Calle Brasil near Pedro Pablo Muñoz. Focus on open recreation areas and check with the municipality if access is restricted.",
          "40–60 min. Walk 8–15 min to the garden entrance on Eduardo de la Barra. Follow the paths around the water and confirm admission with CMP.",
          "15–25 min. Walk 5–10 min from the garden to the Alameda and cross at marked crossings. The promenade is public. Some sculptures may be covered during restoration."
        ]
      },
      {
        "title": "Villages of the Elqui Valley",
        "duration": "6–8 hr · car recommended · La Serena → Vicuña → La Serena",
        "description": "Set aside a day for valley life and Gabriela Mistral. Follow Route 41 east through two villages before Vicuña and build in time for lunch and the return.",
        "planning": "Without a car, take a direct intercity bus to Vicuña and walk the two town stops. For village stops, check boarding points and the last return with the bus operator before leaving.",
        "stops": [
          "20–35 min in midmorning. Drive about 15–25 min from La Serena along Route 41. Walk through the village and try a local papaya product if you find a shop open.",
          "30–45 min before lunch. Drive about 20–35 min from Algarrobito on Route 41. Walk the village’s public streets and enquire separately about any private visit.",
          "20–35 min around midday. Allow 25–40 min from El Molle by car. The public square offers shade and makes a convenient base for lunch nearby.",
          "45–75 min, ideally in the early afternoon if the museum is open. Walk 8–12 min east along Calle Gabriela Mistral to number 759. Check the museum’s programme and official hours. Allow 60–80 min to drive back to La Serena."
        ]
      }
    ],
    "tips": [
      [
        "Time and season",
        "Set off early for the coast in January and February. If wind, cloud or heavy surf changes your plans, put the historic centre first. Take water into the valley and a layer for the way back. Travel times are estimates and include breaks where indicated."
      ],
      [
        "Admission and transport",
        "Check museum or garden listings the day before. Ask about the last bus back from the valley and prearrange a return taxi for the lagoon. For the coast, check Chile’s Meteorological Directorate and maritime advisories."
      ],
      [
        "Documents and connectivity",
        "Check entry requirements for your passport with Chilean immigration. Save your itinerary, map, document copies and insurance details offline. Carry Chilean pesos for small purchases and ask rural shops if they take cards."
      ],
      [
        "Safety and local courtesy",
        "Follow Navy advisories and local diversions. Keep your distance from birds in wetlands and stay out of river channels. Avoid disrupting any services if you enter a church. In Chile, call 131 for an ambulance and 133 for police."
      ]
    ],
    "faq": [
      [
        "Which route should I take if I have one day in La Serena?",
        "Walk the centre in the morning and start the waterfront walk at the lighthouse in the afternoon. If going inside the lighthouse is a priority, visit it first according to opening hours."
      ],
      [
        "Can I follow the map without a car?",
        "Yes. The centre, family and waterfront routes are walkable. Prearrange a return taxi for the wetlands. Intercity buses serve Vicuña. Check times and stops first."
      ],
      [
        "What time is best for birdwatching in the wetlands?",
        "Start early in daylight and leave time for the return. Check maritime advisories and access, then watch from outside the habitat with binoculars."
      ],
      [
        "What can I do with children if swimming is closed?",
        "Visit Parque Pedro de Valdivia and the Japanese garden, or walk the lighthouse forecourt and promenade if conditions allow. Follow barriers and flag signals at each beach."
      ]
    ]
  },
  "zh": {
    "title": "拉塞雷纳旅游地图：从纪念灯塔到埃尔基谷的 5 条路线",
    "description": "用地图挑选智利拉塞雷纳与埃尔基谷的五条路线。查步行与车程、景点入口和出发前的天气安排。",
    "nav": "拉塞雷纳旅游地图与路线",
    "intro": "历史中心适合步行，滨海步道从灯塔往南延伸，湿地则在北边。按兴趣选人文、观鸟、滨海、亲子或埃尔基谷乡野路线。只有一天，可上午逛老城、下午走海滨，把进谷留给另一天。",
    "map": {
      "title": "16 个停留点的位置",
      "description": "太平洋在西侧，埃尔基河在灯塔北面入海，埃尔基谷往东延伸。两个局部框分别放大市中心和河谷。",
      "caption": "示意地图。虚线表示停留顺序，实地请走有标识的道路和公共入口。",
      "ocean": "太平洋",
      "centre": "拉塞雷纳市中心",
      "valley": "埃尔基谷 · 41 号公路",
      "north": "北",
      "index": "完整地名索引"
    },
    "headings": {
      "routes": "五条主题路线",
      "tips": "出行贴士",
      "faq": "常见问题",
        "sources": "出行参考来源"
    },
    "links": [
      "灯塔历史",
      "怎么去灯塔",
      "开放时间与入场",
      "天气与沿岸海况"
    ],
    "routes": [
      {
        "title": "老城人文线",
        "duration": "2–3 小时 · 步行 · 武器广场 → 拉雷科瓦市场",
        "description": "一段步行串起市中心广场、地区考古和传统市场。安排在上午，先逛博物馆，午餐前后再到市场。",
        "planning": "可自行参观。团体如需导览，先向博物馆查询活动和安排。",
        "stops": [
          "上午停留 20–30 分钟。从公共广场出发，洛斯卡雷拉斯街一侧可看主教座堂正面。",
          "停留 45–70 分钟。从广场沿科尔多韦斯街向东走约 6–10 分钟，到辛富戈斯街路口。常规入场免费，出发前查当天开放和活动。",
          "近中午停留 30–50 分钟。从博物馆沿辛富戈斯街往坎图尔内特街走约 3–6 分钟。逛手工艺摊位，餐饮与购物另付。"
        ]
      },
      {
        "title": "北部湿地观鸟线",
        "duration": "3–4 小时 · 自驾或约车 · 特阿蒂诺斯角 → 埃尔基河北侧",
        "description": "清早从拉塞雷纳出发，依次看沿海潟湖、渔村和河口。只走开放的公共通道，在稳固地面用望远镜观察。",
        "planning": "搭出租车先约好等候和返程。遇封路、涌浪或无法确认公共入口，可在渔村多留一会。遵守围栏标识，避开沙丘与入海口。",
        "stops": [
          "建议清早停留 35–50 分钟。从市中心走北向 5 号公路和最后一段土路，车程约 25–40 分钟。出发前确认路况，只用有标识的公共入口。",
          "上午稍晚停留 30–45 分钟。回到 5 号公路后向南开约 15–25 分钟到渔村。可在公共空间看海，餐饮另付，各店自定营业时间。",
          "白天停留 20–35 分钟。从渔村沿河的同一侧，按开放通道预留约 10–20 分钟车程抵达河口一带。只在开放的公共边缘观察，入口关闭就以渔村作终点。另留 15–25 分钟开回市中心。"
        ]
      },
      {
        "title": "从灯塔出发的滨海线",
        "duration": "2–3 小时 · 步行 · 纪念灯塔 → 四角海滩",
        "description": "适合看太平洋和拍灯塔。沿海滨大道的人行道一路向南，在两段海滩旁停留。时间含短休与搭车返程。如步行走回，另留最多约一小时。",
        "planning": "海滨步道可自行游览。想进灯塔先查开放时间；遇涌浪留在步道上。只有海事部门与现场标识均准许时才下水。",
        "stops": [
          "停留 25–40 分钟。从灯塔前广场出发，下午光线适合拍照；如想入内，要配合当日开放时间。",
          "停留 15–25 分钟。沿海滨大道南行约 25–35 分钟，留在公共步道也能看海。",
          "停留 25–40 分钟。沿海滨再走约 10–20 分钟，到四角大道路口附近。可沿原步道返回，也可在大道搭车。"
        ]
      },
      {
        "title": "亲子公园晨游",
        "duration": "2–3 小时 · 步行 · 佩德罗·德·巴尔迪维亚公园 → 弗朗西斯科·德·阿吉雷大道步行带",
        "description": "适合希望路程短、方便随时休息的家庭。先去公园，等日式庭园开门，再到雕塑步道走一小段。",
        "planning": "到 CMP 查询庭园开放和入场信息。大道修复期间如遇封闭区域，可绕行或延长庭园停留时间。",
        "stops": [
          "上午停留 35–55 分钟。从巴西街和佩德罗·巴勃罗·穆尼奥斯街一带进公园。优先使用开放的活动空间，遇关闭向市政部门确认。",
          "停留 40–60 分钟。步行约 8–15 分钟到爱德华多·德拉巴拉街的庭园入口。可沿水景散步，票价向 CMP 核实。",
          "停留 15–25 分钟。从庭园步行约 5–10 分钟到大道步行带，过街使用有标识的设施。这里是公共空间，修复期间部分雕塑可能被围挡遮住。"
        ]
      },
      {
        "title": "埃尔基谷乡野线",
        "duration": "6–8 小时 · 推荐自驾 · 拉塞雷纳 → 比库尼亚 → 拉塞雷纳",
        "description": "给河谷村镇和加夫列拉·米斯特拉尔留出一天。沿 41 号公路向东，先逛两个村落，再去比库尼亚，并留出午饭和回程时间。",
        "planning": "无车可坐城际巴士直达比库尼亚，再步行逛镇内两站。想在村落中途下车，出发前向运营方确认停靠点和末班回程。",
        "stops": [
          "上午稍晚停留 20–35 分钟。从拉塞雷纳沿 41 号公路开约 15–25 分钟。可在村里走走，遇到营业的店铺可试试本地木瓜制品。",
          "午饭前停留 30–45 分钟。从阿尔加罗维托沿 41 号公路开约 20–35 分钟。可走村内公共街道，私人场所另行确认参观安排。",
          "近午停留 20–35 分钟。从埃尔莫列开约 25–40 分钟。公共广场有树荫，也方便安排在附近用餐。",
          "如博物馆开放，建议午后较早时段停留 45–75 分钟。沿加夫列拉·米斯特拉尔街向东步行约 8–12 分钟，到 759 号。查馆方开放时间和活动，另留 60–80 分钟开回拉塞雷纳。"
        ]
      }
    ],
    "tips": [
      [
        "时段与季节",
        "1、2 月走海滨可早点出发。大风、低云或涌浪影响行程时，先逛老城。进谷带水，回程备一件外套。文中的走路和车程为规划估算，总时间已计入注明的休息。"
      ],
      [
        "门票与交通",
        "博物馆和庭园的活动可在前一天查。去山谷先问末班车，去潟湖提前约好返程。走海滨前查智利气象局预报和海事警报。"
      ],
      [
        "证件与联网",
        "按护照所对应的要求，向智利移民主管部门查入境条件。离线保存行程、地图、证件和保险备份。备少量智利比索作小额消费，乡村店铺先问能否刷卡。"
      ],
      [
        "安全与礼节",
        "遵守海军警报和现场绕行指示。在湿地与鸟群保持距离，避开河道。进入教堂时注意不要打扰礼拜。智利急救电话为 131，警察紧急电话为 133。"
      ]
    ],
    "faq": [
      [
        "在拉塞雷纳只有一天，先走哪条线？",
        "上午走老城线，下午从灯塔走滨海线。如果最想进灯塔，先按开放时间安排灯塔，再去老城。"
      ],
      [
        "不开车能照着路线玩吗？",
        "可以步行串起老城、亲子和滨海路线。湿地适合提前约往返车辆，比库尼亚有城际巴士，出发前核对班次和停靠点。"
      ],
      [
        "什么时候适合到湿地观鸟？",
        "在有日光的清早出发，给返程留时间。先查海事警报和入口情况，到现场用望远镜从栖息地外围观察。"
      ],
      [
        "海滩不开放游泳，带孩子去哪？",
        "可去佩德罗·德·巴尔迪维亚公园和日式庭园。天气和海况允许时，也可走灯塔广场和海滨步道，并遵守各处旗帜和围栏提示。"
      ]
    ]
  }
};

export function getRouteMapCopy(url: URL) {
  const lang = getLangFromUrl(url);
  return copy[lang as keyof typeof copy];
}
