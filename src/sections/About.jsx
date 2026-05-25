import React from 'react'
import profilePhoto from '../assets/images/projects/leonardo.jpg'

const About = () => {
  return (
    <section className="bg-[#0a0a0a] text-white relative z-10">

      {/* Top metadata bar */}
      <div className="grid grid-cols-2 md:grid-cols-3 items-center px-8 lg:px-14 py-4 border-b border-white/[0.07] text-[10px] uppercase tracking-[0.18em] text-white/30 font-body">
      </div>

      {/* Main two-column */}
      <div className="flex flex-col md:flex-row md:min-h-[80vh]">

        {/* Left: photo */}
        <div className="w-full md:w-[36%] shrink-0 h-64 md:h-auto">
          <img
            src={profilePhoto}
            alt="Leonardo Navarro"
            className="w-full h-full object-cover object-top rounded-b-sm "
          />
        </div>

        {/* Right: content */}
        <div className="flex-1 flex flex-col px-8 py-10 md:px-12 lg:px-16 xl:px-20 lg:py-14">

          {/* Statement */}
          <div className="flex-1 flex items-center">
            <div>
              <p className="text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[1.15] font-body font-normal max-w-2xl">
                2 años construyendo aplicaciones funcionales. <br />Desarrollador con disciplina técnica, comunicación clara y capacidad de entrega en entornos de equipos exigentes.
              </p>
              <div className="mt-10">
                <a
                  href="mailto:leonardonavarro2403@gmail.com"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-white/20 text-white text-[10px] font-body uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-all duration-300"
                >
                  Contactar
                </a>
              </div>
            </div>
          </div>

          {/* Bottom-right: social */}
          <div className="flex justify-end pt-10">
            <a
              href="https://www.linkedin.com/in/lnjaramillo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-white/60 transition-colors duration-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>

        </div>
      </div>

      {/* Bottom descriptor strip */}
      <div className="border-t mt-10 border-white/[0.07] px-8 lg:px-14 py-4 flex items-center justify-between">
        {["Full Stack", "Trabajo en Equipo", "Metodologías Ágiles", "Disponible"].map(tag => (
          <span key={tag} className="text-[10px] text-white/30 uppercase tracking-[0.18em] font-body">
            {tag}
          </span>
        ))}
      </div>

    </section>
  )
}

export default About
