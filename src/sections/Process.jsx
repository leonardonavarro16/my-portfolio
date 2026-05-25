import React, { useRef } from 'react'
import { gsap } from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description: "Entiendo tu proyecto, objetivos de negocio y usuarios. Definimos el alcance, tiempos y tecnologías antes de escribir una línea de código.",
  },
  {
    number: "02",
    title: "Desarrollo",
    description: "Construcción iterativa con entregas semanales. Tienes visibilidad del avance en todo momento y espacio para ajustes. Sin bloqueos.",
  },
  {
    number: "03",
    title: "Entrega",
    description: "Lanzamiento limpio, documentación clara y soporte post-entrega. Tu equipo puede mantener el producto sin depender de mí.",
  },
];

const Process = () => {
  const processRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      ".process-card",
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: processRef.current,
          start: "top bottom",
          invalidateOnRefresh: true,
          once: true,
        },
      }
    );

    gsap.fromTo(
      ".process-arrow",
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.2,
        duration: 0.6,
        delay: 0.4,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: processRef.current,
          start: "top bottom",
          invalidateOnRefresh: true,
          once: true,
        },
      }
    );
  }, { scope: processRef });

  return (
    <div ref={processRef} className="bg-white text-black py-24 lg:py-32 border-t border-black/5">
      <div className="main-container">

        {/* Header — centered like Limitless */}
        <div className="text-center mb-16 lg:mb-20">
          <h3 className="mb-4">Cómo funciona</h3>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Tus proyectos, entregados sin fricción. Un proceso simple de tres pasos.
          </p>
        </div>

        {/* Steps with arrows */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 items-start">

          {steps.map(({ number, title, description }, i) => (
            <React.Fragment key={number}>
              {/* Card */}
              <div className="process-card border border-black/10 rounded-2xl p-8 lg:p-10 flex flex-col gap-5 hover:border-black/25 transition-colors duration-300 md:col-span-1">
                <span className="text-4xl font-heading font-bold text-black/15">{number}</span>
                <h4 className="text-2xl font-heading font-bold leading-tight">{title}</h4>
                <p className="text-gray-500 leading-relaxed text-base">{description}</p>
              </div>

              {/* Arrow between steps */}
              {i < steps.length - 1 && (
                <div className="process-arrow hidden md:flex items-center justify-center col-span-1 pt-16">
                  <svg width="48" height="16" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 8H44M44 8L37 1M44 8L37 15" stroke="black" strokeOpacity="0.2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}

        </div>
      </div>
    </div>
  )
}

export default Process
