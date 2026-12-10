/* ============================================================
   DATOS DEL PITCH · ORIENTA
   Todo lo que cambia está aquí. Si un valor es null, la lámina
   lo muestra como «Pendiente» hasta que se complete.
   ============================================================ */
window.PITCH = {
  enlaces: {
    app: "https://emprendimiento-mvp.onrender.com",
    video: "https://www.youtube.com/watch?v=t7AE_z4LNlQ",
    repo: "https://github.com/orienta-ovp-puce/emprendimiento-mvp"
  },

  equipo: [
    { nombre: "Joselyn Cadena", rol: "Product Manager" },
    { nombre: "Paúl Rosero", rol: "Líder técnico" },
    { nombre: "Alejandro Flores", rol: "Backend y operaciones" },
    { nombre: "Gabriel Aguinaga", rol: "Diseño UX/UI" }
  ],

  // Bloque 1 · Problema (opcional: una frase textual de una entrevista)
  problema: {
    frase: null,          // ej.: "Elegí por descarte, nadie me explicó qué se ve en primer semestre."
    quien: null           // ej.: "Estudiante de 3.º de Bachillerato, Quito"
  },

  // Bloque 3 · Validación con las cinco personas externas
  validacion: {
    participantes: [
      { perfil: "Estudiante", detalle: "3.º de Bachillerato", sus: 97.5 },
      { perfil: "Estudiante", detalle: "3.º de Bachillerato", sus: 95 },
      { perfil: "Estudiante", detalle: "3.º de Bachillerato", sus: 72.5 },
      { perfil: "Estudiante", detalle: "1.er semestre universitario", sus: 77.5 },
      { perfil: "Estudiante", detalle: "1.er semestre universitario", sus: 77.5 }
    ],
    hallazgo: "3 de 5 tuvieron dificultad para encontrar el botón de Aurelio Bot en el celular",
    fraseHallazgo: null,  // frase textual del participante
    cambio: "Aurelio Bot pasó de estar dentro de una lista a ser una burbuja desplegable con colores que contrastan con el fondo, y el botón «Hacer test vocacional» ahora tiene animación.",
    imgAntes: null,       // ej.: "img/cambio-antes.webp"
    imgDespues: null      // ej.: "img/cambio-despues.webp"
  },

  // Bloque 5 · Próximo paso (confirmar con el equipo)
  proximo: {
    meses: [
      { mes: "Meses 1 a 3", titulo: "Plan gratuito", texto: "Fe y Alegría sigue usando Orienta sin costo: hoy funciona con USD 0 en planes gratuitos." },
      { mes: "En análisis", titulo: "Convenio con la PUCE", texto: "Estamos investigando un convenio para sostener estos 3 meses de desarrollo que quedan." },
      { mes: "Próximo año", titulo: "Financiamiento PUCE", texto: "Que Orienta entre en la línea base de financiamiento de la PUCE para seguir desarrollándose." }
    ],
    pedimos: [
      "Los requisitos salieron de lo que nos pidió Fe y Alegría",
      "Código en GitHub con manual y base de datos documentada",
      "Tecnologías comunes: HTML, JavaScript y Supabase"
    ]
  },

  // Enlaces de la última lámina (BMC y plan financiero)
  anexos: {
    bmc: null,        // ej.: "docs/BMC_Orienta.pdf"
    financiero: null  // ej.: "docs/PE_ORIENTA.xlsx"
  }
};
