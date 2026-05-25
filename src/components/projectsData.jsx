import smilify from '../assets/images/projects/smilify.png'
import geoespacial from '../assets/images/projects/geo-espacial-ia.png'
import landingAlarma from '../assets/images/projects/landing-alarma.png'
import minitrello from '../assets/images/projects/minitrello.png'
const projects = [
  {
    id: 1,
    slug: "smilify",
    name: "Smilify",
    description: "CRM para clínicas dentales con gestión de pacientes, citas y recordatorios con IA integrada.",
    image: smilify,
    tech: ["React", "Node.js", "PostgreSQL"],
    link: "https://www.smilify.es",
    year: "2026",
  },
  {
    id: 2,
    slug: "geoespacial",
    name: "Geoespacial",
    description: "Plataforma de análisis geoespacial con mapas interactivos, visualización de datos y API de geolocalización.",
    image: geoespacial,
    tech: ["React", "Mapbox", "Node.js"],
    link: "https://proyecto-ia-geoespacial.vercel.app/",
    year: "2026",
  },
  {
    id: 3,
    slug: "landing-alarma-madrid",
    name: "Landing Page Alarma Madrid",
    description: "Landing page optimizada para generación de leads, con diseño atractivo, formulario de contacto y análisis de conversiones.",
    image: landingAlarma,
    tech: ["React", "Tailwind CSS", "Google Analytics"],
    link: "https://www.alarmamadrid.com",
    year: "2026",
  },
  {
    id: 4,
    slug: "mini-trello",
    name: "mini Trello",
    description: "Implementación minimalista de Trello con funcionalidades básicas de gestión de tareas.",
    image: minitrello,
    tech: ["React", "Node.js", "typescript"],
    link: "https://mini-trello-flame.vercel.app/",
    year: "2026",
  },
];

export default projects;
