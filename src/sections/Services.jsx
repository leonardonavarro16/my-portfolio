import React, { useRef } from 'react'
import useReveal from '../hooks/useReveal'

const skills = [
  {
    id: "01",
    title: "Frontend · React / Next.js",
    description: "Interfaces rápidas, accesibles y escalables. Componentes reutilizables, animaciones fluidas y rendimiento optimizado para producción.",
    tags: ["React", "Next.js", "Tailwind CSS", "GSAP"],
  },
  {
    id: "02",
    title: "Backend · Node.js / Express",
    description: "APIs REST robustas, autenticación segura y arquitecturas limpias que crecen con tu negocio sin acumular deuda técnica.",
    tags: ["Node.js", "Express", "REST APIs", "JWT"],
  },
  {
    id: "03",
    title: "Desarrollo Shopify",
    description: "Tiendas personalizadas que convierten. Temas a medida, integraciones con apps de terceros y optimización de checkout.",
    tags: ["Shopify", "Liquid", "Shopify API", "Apps"],
  },
  {
    id: "04",
    title: "UI/UX Design",
    description: "Diseño centrado en el usuario. Wireframes, prototipos en Figma y sistemas de diseño coherentes con tu marca.",
    tags: ["Figma", "Prototipado", "Design System"],
  },
  {
    id: "05",
    title: "Bases de Datos",
    description: "Modelado de datos SQL y NoSQL según las necesidades del proyecto. Queries eficientes y migraciones sin interrupciones.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "06",
    title: "Integraciones y APIs",
    description: "Conectamos tu producto con cualquier servicio externo: pagos, notificaciones, CRMs, ERPs o cualquier API de terceros.",
    tags: ["Stripe", "Webhooks", "REST", "OAuth"],
  },
];

const Services = () => {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <div ref={ref} className="bg-black text-white py-24 lg:py-32">
      <div className="main-container">
        <div data-reveal className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">Me especializo en</h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Tecnologías y disciplinas con las que construyo productos desde cero hasta producción.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {skills.map(({ id, title, description, tags }) => (
            <div
              data-reveal
              key={id}
              className="border border-white/10 rounded-2xl p-7 lg:p-8 flex flex-col gap-5 hover:border-white/30 hover:bg-white/5 transition-all duration-300 group"
            >
              <span className="text-3xl font-heading font-bold text-white/20 group-hover:text-white/40 transition-colors">{id}</span>
              <h4 className="text-xl lg:text-2xl font-heading font-bold leading-tight">{title}</h4>
              <p className="text-white/60 leading-relaxed flex-1">{description}</p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full border border-white/20 text-white/50 font-body">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
