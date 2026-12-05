/* ============================================================
   DATOS DEL PITCH · ORIENTA
   Todo lo que cambia está aquí. Si un valor es null, la lámina
   lo muestra como «Pendiente» hasta que se complete.
   ============================================================ */
window.PITCH = {
  enlaces: {
    app: "https://emprendimiento-mvp.onrender.com",
    video: "https://www.youtube.com/watch?v=t7AE_z4LNlQ",
    repo: "https://github.com/LizzuDev/emprendimiento-mvp"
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
      // { perfil: "Docente", detalle: "Docente de Arquitectura", sus: 85 },
      null, null, null, null, null
    ],
    hallazgo: null,       // ej.: "4 de 5 no encontraron la malla en los resultados"
    fraseHallazgo: null,  // frase textual del participante
    cambio: null,         // ej.: "Botón de malla y mini-reto dentro de cada tarjeta del Top 3"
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
