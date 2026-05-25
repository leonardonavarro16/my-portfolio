import React, { useRef } from "react";
import GradientButton from "./GradientButton";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const included = [
  "Código limpio y documentado",
  "Entregas semanales con revisiones ilimitadas",
  "Comunicación directa sin intermediarios",
  "Soporte post-entrega incluido",
  "Adaptación a tu stack o elección del stack ideal",
  "Cancelación o pausa sin complicaciones",
];

const CTA = () => {
  const ctaRef = useRef(null);

  useGSAP(() => {
    gsap.from(".cta-card", {
      y: 50,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ctaRef.current,
        start: "top bottom",
        invalidateOnRefresh: true,
        once: true,
      },
    });
  });

  return (
    <div ref={ctaRef} className="bg-black text-white py-24 lg:py-36 border-t border-white/5">
      <div className="main-container flex flex-col items-center text-center">

        <span className="text-sm uppercase tracking-widest text-white/40 font-body mb-4">¿Tienes un proyecto?</span>
        <h2 className="text-3xl md:text-4xl xl:text-5xl font-heading font-bold mb-4 max-w-3xl leading-tight">
          ¿Listo para construir algo grande?
        </h2>
        <p className="text-white/50 text-lg max-w-lg mb-12">
          Reserva una llamada gratuita de 30 minutos. Sin compromisos, sin presiones.
        </p>

        {/* Pricing-style card — inspired by Limitless */}
        <div className="cta-card border border-white/15 rounded-3xl p-8 lg:p-12 max-w-xl w-full text-left">

          <div className="flex items-center gap-3 mb-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-sm text-white/50 uppercase tracking-widest font-body">Disponible ahora · 2 spots</span>
          </div>

          <div className="flex items-end gap-2 mb-8 mt-4">
            <span className="text-5xl lg:text-6xl font-heading font-bold">Hablemos</span>
            <span className="text-white/30 mb-2 text-lg">/ gratis</span>
          </div>

          <ul className="flex flex-col gap-3 mb-10">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/70">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-emerald-400">
                  <path d="M2 8L6 12L14 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-4">
            <GradientButton text="Reserva una llamada" link="mailto:leonardonavarro2403@gmail.com" />
            <a
              href="https://www.linkedin.com/in/lnjaramillo"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 text-white/50 hover:text-white transition-colors duration-200 font-heading uppercase text-sm tracking-wide"
            >
              LinkedIn <span>→</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CTA;
