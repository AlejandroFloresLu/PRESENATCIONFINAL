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
      { mes: "Mes 1", titulo: "Pulir", texto: "Malla y mini-reto visibles en cada tarjeta del Top 3, y Aurelio con memoria de la conversación." },
      { mes: "Mes 2", titulo: "Piloto", texto: "Orienta con los estudiantes de 3.º de Bachillerato de Fe y Alegría, midiendo su seguridad antes y después." },
      { mes: "Mes 3", titulo: "Escalar", texto: "Convenio con la universidad que paga y entrega del sistema al técnico de Fe y Alegría." }
    ],
    pedimos: [
      "Un docente enlace en 3.º de Bachillerato",
      "Una hora de laboratorio con sus estudiantes",
      "Permiso para medir su seguridad antes y después del test"
    ]
  },

  // Enlaces de la última lámina (BMC y plan financiero)
  anexos: {
    bmc: null,        // ej.: "docs/BMC_Orienta.pdf"
    financiero: null  // ej.: "docs/PE_ORIENTA.xlsx"
  }
};
