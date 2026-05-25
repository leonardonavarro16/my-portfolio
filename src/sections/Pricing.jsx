import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'

const competencies = [
  {
    id: 1,
    label: "skillset",
    title: "Hábilidades tecnicas",
    description: "Escribo código limpio, mantenible y bien estructurado. Entrego soluciones que escalan y son fáciles de mantener por cualquier miembro del equipo.",
    points: [
      "React, Node.js, PostgreSQL",
      "REST APIs e integraciones",
      "Git y flujo de pull requests",
      "Diseño responsive",
      "Debugging y optimización",
      "Buenas prácticas (SOLID, DRY)",
    ],
    cta: "Ver proyectos",
    href: "/projects",
    highlight: false,
  },
  {
    id: 2,
    label: "Trabajo en Equipo",
    title: "Colaborativo",
    description: "Me integro rápido, comunico proactivamente y respeto los procesos del equipo. Participo en code reviews y asumo responsabilidades con autonomía.",
    points: [
      "Scrum y Kanban",
      "Daily standups",
      "Code reviews",
      "Documentación clara",
      "Comunicación proactiva",
      "Entrega constante en plazos",
    ],
    cta: "Hablar",
    href: "mailto:leonardonavarro2403@gmail.com",
    highlight: true,
  },
  {
    id: 3,
    label: "Mentalidad de Crecimiento",
    title: "Adaptable",
    description: "Aprendo tecnologías nuevas con rapidez. Me mantengo actualizado y busco mejorar continuamente — no espero que me digan qué aprender.",
    points: [
      "Aprendizaje autónomo",
      "Proyectos personales activos",
      "Adaptación a nuevos stacks",
      "El feedback como herramienta",
      "Mejora continua",
      "Remoto, híbrido o presencial",
    ],
    cta: "Ver proyectos",
    href: "/projects",
    highlight: false,
  },
]

const Competencies = () => {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <div ref={ref} className="bg-white py-24 lg:py-32">
      <div className="main-container">

        <div data-reveal className="mb-12 lg:mb-16">
          <h3 className="text-black max-w-lg bold text-3xl">Lo que aportaria al equipo</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {competencies.map(item => (
            <div
              data-reveal
              key={item.id}
              className={`flex flex-col gap-6 p-7 lg:p-8 border rounded-2xl ${
                item.highlight
                  ? 'border-black bg-black text-white'
                  : 'border-gray-100 bg-white text-black'
              }`}
            >
              <div>
                <p className={`text-xs uppercase tracking-widest font-body mb-4 ${item.highlight ? 'text-white/50' : 'text-gray-400'}`}>
                  {item.label}
                </p>
                <p className={`text-3xl lg:text-4xl font-heading font-black leading-none ${item.highlight ? 'text-white' : 'text-black'}`}>
                  {item.title}
                </p>
              </div>

              <p className={`text-sm leading-relaxed font-body ${item.highlight ? 'text-white/70' : 'text-gray-500'}`}>
                {item.description}
              </p>

              <ul className="flex flex-col gap-3 flex-1">
                {item.points.map(p => (
                  <li key={p} className={`flex items-start gap-2.5 text-sm font-body ${item.highlight ? 'text-white/80' : 'text-gray-600'}`}>
                    <span className={`mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full ${item.highlight ? 'bg-white/50' : 'bg-gray-300'}`} />
                    {p}
                  </li>
                ))}
              </ul>

              {item.href.startsWith('/') ? (
                <Link
                  to={item.href}
                  className={`mt-2 text-center py-3 px-6 rounded-full text-sm font-heading uppercase tracking-wide transition-all duration-300 ${
                    item.highlight
                      ? 'bg-white text-black hover:bg-gray-100'
                      : 'border border-black text-black hover:bg-black hover:text-white'
                  }`}
                >
                  {item.cta}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className={`mt-2 text-center py-3 px-6 rounded-full text-sm font-heading uppercase tracking-wide transition-all duration-300 ${
                    item.highlight
                      ? 'bg-white text-black hover:bg-gray-100'
                      : 'border border-black text-black hover:bg-black hover:text-white'
                  }`}
                >
                  {item.cta}
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Competencies
