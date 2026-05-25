import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import projects from '../components/projectsData'
import useReveal from '../hooks/useReveal'

const placeholderGradients = [
  'from-[#16121e] to-[#0d0a14]',
  'from-[#0e1620] to-[#090e14]',
  'from-[#1a1510] to-[#0e0c0a]',
  'from-[#1a1010] to-[#0e0808]',
  'from-[#0e1a12] to-[#090e0c]',
  'from-[#181818] to-[#0d0d0d]',
]

const ProjectCard = ({ project, index }) => (
  <Link
    to={`/projects/${project.slug}`}
    data-reveal
    className={`group relative overflow-hidden rounded-2xl bg-linear-to-br ${placeholderGradients[index % placeholderGradients.length]} aspect-4/3 block`}
  >
    {project.image ? (
      <img
        src={project.image}
        alt={project.name}
        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
    ) : (
      <div className="absolute inset-0 flex items-center justify-center select-none">
        <span className="text-white/4 text-[6rem] font-heading font-black tabular-nums leading-none">
          {String(project.id).padStart(2, '0')}
        </span>
      </div>
    )}

    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/30">
      <span className="px-6 py-2.5 rounded-full bg-white text-black text-[10px] font-body uppercase tracking-[0.18em]">
        Ver
      </span>
    </div>

    <div className="absolute bottom-0 left-0 right-0 px-5 py-4 flex items-center justify-between">
      <span className="text-white/75 text-sm font-body">{project.name}</span>
      <span className="text-white/30 text-xs font-body tabular-nums">({String(project.id).padStart(2, '0')})</span>
    </div>
  </Link>
)

const Work = () => {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <div ref={ref} className="bg-[#0a0a0a] relative z-10 py-16 lg:py-24">
      <div className="main-container">

        {/* Header row */}
        <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-14">
          <p className="text-white/50 text-sm leading-relaxed font-body max-w-sm">
            Proyectos reales que muestran mi capacidad técnica y mi proceso de trabajo.
            Cada uno representa un problema resuelto con código, criterio y entrega.
          </p>
          <Link
            to="/projects"
            className="self-start md:self-auto inline-flex items-center justify-center px-7 py-3 rounded-full border border-white/20 text-white text-[10px] font-body uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-all duration-300 shrink-0"
          >
            Ver todos
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Work
