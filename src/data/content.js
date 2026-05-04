// Datos fáciles de actualizar para la página
// Instituto de Inclusión Educativa

export const siteData = {
  // Información General
  companyName: "Instituto de Inclusión Educativa",
  tagline: "Educación accesible para todos",
  contactEmail: "contacto@inclusioneducativa.com",

  // Oferta de Cursos
  courses: [
    {
      id: "curso-lsm",
      title: "Lengua de Señas Básica",
      description: "Aprende los fundamentos de la Lengua de Señas para facilitar la comunicación con personas sordas.",
      price: 500, // Precio en moneda local
      currency: "MXN",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
      instructor: "María López",
      duration: "4 semanas",
      materials: ["Guía en PDF", "Glosario visual"]
    },
    {
      id: "curso-accesibilidad",
      title: "Diseño Universal para el Aprendizaje",
      description: "Estrategias prácticas para adaptar el aula y los materiales a diversas necesidades de aprendizaje.",
      price: 850,
      currency: "MXN",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
      instructor: "Carlos Rivera",
      duration: "6 semanas",
      materials: ["Plantillas de diseño", "Presentaciones"]
    },
    {
      id: "curso-tea",
      title: "Inclusión de Alumnos con TEA",
      description: "Herramientas y metodologías para apoyar a estudiantes en el Espectro Autista en el entorno escolar regular.",
      price: 700,
      currency: "MXN",
      image: "https://images.unsplash.com/photo-1603354350317-6f7aff2b186d?auto=format&fit=crop&q=80&w=800",
      instructor: "Dra. Ana Gómez",
      duration: "5 semanas",
      materials: ["Casos prácticos", "Guía de apoyo"]
    }
  ],

  // Noticias y Actualizaciones
  news: [
    {
      id: 1,
      title: "Nueva alianza con instituciones de educación especial",
      date: "15 de Mayo, 2026",
      summary: "Hemos firmado un convenio para ampliar nuestras becas a maestros de educación pública.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Lanzamos nuestra nueva plataforma",
      date: "10 de Mayo, 2026",
      summary: "Bienvenidos al nuevo sitio del Instituto de Inclusión Educativa, diseñado pensando en todos.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
    }
  ]
};
