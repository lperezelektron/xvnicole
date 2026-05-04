/**
 * invitados.js — XV Años · Nicole Ontiveros
 *
 * Uso: cada invitación se abre con la URL ?i=ID
 *   Ejemplo: https://tusitio.com/?i=01
 *
 * tipo:
 *   "mama"        → confirma al teléfono de mamá
 *   "papa"        → confirma al teléfono de papá
 *   "quinceanera" → confirma al teléfono de la quinceañera
 */

window.INVITADOS = {

  // ── LADO MAMÁ / ONTIVEROS ─────────────────────────────
  "01": { familia:"Familia Jiménez Ontiveros",
    miembros:["Mayra Ontiveros","Julio Jiménez","Mercedes Ontiveros","Nicole Ontiveros"],
    adultos:4, ninos:0, tipo:"quinceanera" },

  "02": { familia:"Familia Rendon Ontiveros",
    miembros:["Ivonne Ontiveros","Luis Rendón"],
    adultos:2, ninos:0, tipo:"mama" },

  "03": { familia:"Familia Aguilar Barajas",
    miembros:["Elizabeth Barajas","Jose de Jesús Aguilar","Guadalupe Barajas","Ambrocio Barajas"],
    adultos:4, ninos:0, tipo:"mama" },

  "04": { familia:"Familia Mojica Ontiveros",
    miembros:["Jeanette Ontiveros","Juan Mojica","Fernando Mojica","Daniel Mojica"],
    adultos:4, ninos:0, tipo:"mama" },

  "05": { familia:"Familia Ontiveros Hernández",
    miembros:["María Luisa Hernández","Efrén Ontiveros"],
    adultos:2, ninos:0, tipo:"mama" },

  "06": { familia:"Familia Ontiveros Palacios",
    miembros:["Efrén Ontiveros","Juana Sofía Palacios","Emmanuel Ontiveros","Evelyn Ontiveros","Kevin Ontiveros"],
    adultos:4, ninos:1, tipo:"mama" },

  "07": { familia:"Familia Ontiveros Martínez",
    miembros:["José Luis Ontiveros","Mary Cruz Martínez"],
    adultos:2, ninos:0, tipo:"mama" },

  "08": { familia:"Familia Ontiveros Murillo",
    miembros:["Carlos Ontiveros","María del Carmen Murillo","Carlos Ontiveros","Matias Ontiveros"],
    adultos:2, ninos:2, tipo:"mama" },

  "09": { familia:"Familia Ontiveros Súñiga",
    miembros:["Patricio Ontiveros","Lourdes Súñiga"],
    adultos:2, ninos:0, tipo:"mama" },

  "10": { familia:"Familia Ontiveros Salinas",
    miembros:["Eusevio Ontiveros","Araceli Ontiveros","Doris Ontiveros","Uriel Ontiveros","Alejandro Ontiveros","Rosa Clemente","Alexa Ontiveros","Magali Ontiveros"],
    adultos:7, ninos:1, tipo:"mama" },

  "11": { familia:"Familia Ontiveros Mena",
    miembros:["Ma. de la Luz Ontiveros","Jose Antonio"],
    adultos:1, ninos:1, tipo:"mama" },

  "12": { familia:"Familia Torres Ontiveros",
    miembros:["Lucía Ontiveros","Luis Torres","Luis Ángel Torres","Reyna Cervantes","Ulises Torres","Alejandra Torres","Mía Torres"],
    adultos:6, ninos:1, tipo:"mama" },

  "13": { familia:"Familia Méndez López",
    miembros:["Petra López","Felipe Méndez","Anahí Méndez","Edgar Lira","Alejandro Castro","Sandra Méndez"],
    adultos:6, ninos:0, tipo:"mama" },

  "14": { familia:"Familia Nachez López",
    miembros:["Dyana Nachez","Romina Nachez","Sara López","José Nachez","Vanesa Nachez","Verónica Nachez","Arturo Nachez","Iván Nachez","Iván Nachez Saucedo"],
    adultos:8, ninos:1, tipo:"mama" },

  "15": { familia:"Familia Nachez Guevara",
    miembros:["Luis Nachez","Brenda Guevara","Matias Nachez"],
    adultos:2, ninos:1, tipo:"mama" },

  // ── LADO PAPÁ / JIMÉNEZ ──────────────────────────────
  "16": { familia:"Familia Jiménez Preciado",
    miembros:["Javier Jiménez","Martha Preciado","Marcos Jiménez"],
    adultos:3, ninos:0, tipo:"papa" },

  "17": { familia:"Familia Lazo Jiménez",
    miembros:["Cristina Jiménez","Jorge Lazo","Andrea Lazo","Emiliano Lazo"],
    adultos:3, ninos:1, tipo:"papa" },

  "18": { familia:"Familia Fernández Jiménez",
    miembros:["Cynthia Jiménez","Pablo Fernández","Angel Fernández","Santiago Fernández"],
    adultos:2, ninos:2, tipo:"papa" },

  // ── PADRINOS Y AMIGOS ────────────────────────────────
  "19": { familia:"Familia López Gómez", nota:"Padrinos",
    miembros:["Laura Gómez","Iván López","Leonel López","Monse López","Sra. Chela","Ivanna López"],
    adultos:5, ninos:1, tipo:"quinceanera" },

  "20": { familia:"Familia Gómez Lara",
    miembros:["Reyna Gómez","Bárbara Gómez","Matias Gómez"],
    adultos:2, ninos:1, tipo:"quinceanera" },

  "21": { familia:"Familia Jaime Falcón",
    miembros:["Julio Jaime","Liliana Falcón","Natalia Jaime"],
    adultos:2, ninos:1, tipo:"papa" },

  "22": { familia:"Familia Huerta Hernández",
    miembros:["Ana Hernández","Eduardo Huerta","Lionel Huerta","Axel Huerta"],
    adultos:4, ninos:0, tipo:"quinceanera" },

  "23": { familia:"Familia Mares",
    miembros:["Esther Mares","Paloma Mares","Andrei Mares"],
    adultos:3, ninos:0, tipo:"mama" },

  "24": { familia:"Familia Castillo Reyes",
    miembros:["María Dolores Reyes","Ignacio Castillo","Ariel Castillo"],
    adultos:3, ninos:0, tipo:"mama" },

  "25": { familia:"Familia Martínez Juarez",
    miembros:["Kevin Martínez","Andrea Juarez"],
    adultos:2, ninos:0, tipo:"papa" },

  "26": { familia:"Familia Rodríguez Torres",
    miembros:["Javier Rodríguez","Guadalupe Torres","Javier Aldair Rodríguez","Katia Rodríguez","Ximena Rodríguez","Bruno Rodríguez"],
    adultos:5, ninos:1, tipo:"papa" },

  "27": { familia:"Familia Pérez Ornelas",
    miembros:["Luis Guillermo","Mayra Teresa"],
    adultos:2, ninos:0, tipo:"papa" },

  // ── AMIGOS DE LA QUINCEAÑERA (individuales) ──────────
  "28": { familia:"Dafne Janeth",        miembros:["Dafne Janeth"],        adultos:1, ninos:0, tipo:"quinceanera" },
  "29": { familia:"Denisse Esmeralda",   miembros:["Denisse Esmeralda"],   adultos:1, ninos:0, tipo:"quinceanera" },
  "30": { familia:"Frida Sofía",         miembros:["Frida Sofía"],         adultos:1, ninos:0, tipo:"quinceanera" },
  "31": { familia:"Lesly Abigail",       miembros:["Lesly Abigail"],       adultos:1, ninos:0, tipo:"quinceanera" },
  "32": { familia:"Melanie García",      miembros:["Melanie García"],      adultos:1, ninos:0, tipo:"quinceanera" },
  "33": { familia:"María Camila",        miembros:["María Camila"],        adultos:1, ninos:0, tipo:"quinceanera" },
  "34": { familia:"Valentín Velásquez",  miembros:["Valentín Velásquez"],  adultos:1, ninos:0, tipo:"quinceanera" },
  "35": { familia:"Idania Bravo",        miembros:["Idania Bravo"],        adultos:1, ninos:0, tipo:"quinceanera" },
  "36": { familia:"Suri Sadai",          miembros:["Suri Sadai"],          adultos:1, ninos:0, tipo:"quinceanera" },
  "37": { familia:"Yaret Guadalupe",     miembros:["Yaret Guadalupe"],     adultos:1, ninos:0, tipo:"quinceanera" },
  "38": { familia:"Valeria Jazmín",      miembros:["Valeria Jazmín"],      adultos:1, ninos:0, tipo:"quinceanera" },
  "39": { familia:"Camila Marisol",      miembros:["Camila Marisol"],      adultos:1, ninos:0, tipo:"quinceanera" },

  // ── OTROS ────────────────────────────────────────────
  "40": { familia:"Brenda María Martínez", miembros:["Brenda María Martínez"], adultos:1, ninos:0, tipo:"mama" },
  "41": { familia:"Jorgue Ramírez", adultos: 1, ninos: 0, tipo:"mama" }

};

// Auto-carga desde ?i=ID en la URL
(function () {
  var id = new URLSearchParams(window.location.search).get("i");
  if (!id || !window.INVITADOS[id]) return;
  var inv = window.INVITADOS[id];
  window.invitacionData = {
    data: {
      n:           inv.familia,
      miembros:    inv.miembros    || [],
      nota:        inv.nota        || "",
      maxAdults:   inv.adultos     || 0,
      maxChildren: inv.ninos       || 0,
      tipo:        inv.tipo        || "quinceanera"
    }
  };
})();