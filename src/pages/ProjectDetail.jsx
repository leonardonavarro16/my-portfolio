import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import projects from '../components/projectsData'

const ProjectDetail = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 font-body mb-4">Proyecto no encontrado</p>
          <Link to="/" className="text-black font-heading uppercase text-sm tracking-widest underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Top bar */}
      <div className="main-container py-6 flex items-center justify-between border-b border-gray-100">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-black transition-colors duration-200 font-body text-xs uppercase tracking-[0.18em]"
        >
          ← Volver
        </button>
        <div className="flex items-center gap-6 text-[10px] text-gray-400 uppercase tracking-[0.18em] font-body">
          <span>{project.year}</span>
          <span>0{project.id}</span>
        </div>
      </div>

      {/* Project title */}
      <div className="main-container pt-12 pb-8">
        <h1 className="font-heading font-black text-black uppercase tracking-tighter text-5xl lg:text-7xl leading-none">
          {project.name}
        </h1>
      </div>

      {/* Screenshot */}
      <div className="main-container pb-12">
        {project.image ? (
          <div className="rounded-2xl overflow-hidden border border-gray-100">
            <img
              src={project.image}
              alt={project.name}
              className="w-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 h-72 flex items-center justify-center">
            <span className="text-gray-300 text-xs uppercase tracking-widest font-body">
              Imagen próximamente
            </span>
          </div>
        )}
      </div>

      {/* Info section */}
      <div className="main-container pb-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 pt-4 border-t border-gray-100">

          {/* Description */}
          <div className="flex-1">
            <p className="text-xs text-gray-400 uppercase tracking-[0.18em] font-body mb-4">Descripción</p>
            <p className="text-gray-600 text-lg leading-relaxed font-body max-w-xl">
              {project.description}
            </p>
          </div>

          {/* Meta */}
          <div className="lg:w-72 shrink-0 flex flex-col gap-8">

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-[0.18em] font-body mb-3">Stack tecnológico</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full font-body">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-[0.18em] font-body mb-3">Año</p>
              <p className="text-black font-heading font-bold">{project.year}</p>
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3.5 rounded-full text-xs font-heading uppercase tracking-[0.18em] hover:bg-gray-800 transition-colors duration-300"
              >
                Ver proyecto en vivo <span>↗</span>
              </a>
            )}

          </div>
        </div>
      </div>

      {/* Next project */}
      <div className="border-t border-gray-100">
        <div className="main-container py-10 flex items-center justify-between">
          <span className="text-xs text-gray-400 uppercase tracking-[0.18em] font-body">Siguiente proyecto</span>
          {(() => {
            const next = projects[(project.id % projects.length)]
            return (
              <Link
                to={`/projects/${next.slug}`}
                className="flex items-center gap-3 group"
              >
                <span className="font-heading font-bold text-xl text-black group-hover:translate-x-1 transition-transform duration-300">
                  {next.name}
                </span>
                <span className="text-gray-400 group-hover:text-black transition-colors duration-200">→</span>
              </Link>
            )
          })()}
        </div>
      </div>

    </div>
  )
}

export default ProjectDetail
