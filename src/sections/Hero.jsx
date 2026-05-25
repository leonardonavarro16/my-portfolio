import React, { useRef } from 'react'
import GradientButton from '../components/GradientButton'
import { Link } from 'react-router-dom'
import { gsap } from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from "gsap/SplitText";
import CurvedLoop from '../components/CurvedLoop';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const Hero = () => {
  const heroRef = useRef(null);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
      scrub: 1
    });

    gsap.from(".hero-badge", {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power2.out",
    });

    SplitText.create(".hero-h1", {
      type: "lines, words",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.from(self.words, {
          y: 100,
          opacity: 0,
          delay: 0.2,
          stagger: 0.08,
        });
      }
    });

    SplitText.create(".hero-h2", {
      type: "lines, words",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.from(self.words, {
          y: 100,
          opacity: 0,
          stagger: 0.06,
          delay: 0.35,
        });
      }
    });

    gsap.from(".hero-sub", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: "power2.out",
      delay: 0.8,
    });

    gsap.from(".hero-cta", {
      opacity: 0,
      y: 40,
      duration: 0.5,
      ease: "power2.out",
      delay: 1.0,
    });

    gsap.from(".star svg", {
      scale: 0,
      rotate: 180,
      opacity: 0,
      transformOrigin: "center center",
      duration: 1.3,
      ease: "back.out(1.7)",
      onComplete: () => {
        gsap.to(".star svg", {
          rotate: "+=360",
          transformOrigin: "center",
          duration: 20,
          ease: "linear",
          repeat: -1,
        });
      },
    });
  }, { scope: heroRef });

  return (
    <div ref={heroRef} className='relative overflow-hidden z-0'>

      {/* Star — centered in background */}
      <div className="star absolute inset-0 flex items-center justify-center -z-10 opacity-15 pointer-events-none">
        <svg className='w-[90vw] max-w-5xl' viewBox="0 0 653 631" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M290.361 1.55611L333.686 284.91L333.88 286.179L334.595 285.114L496.712 43.7172L530.894 66.1542L354.53 298.39L353.719 299.458L355.031 299.182L644.761 238.164L651.694 276.116L359.086 321.398L357.759 321.603L358.897 322.315L605.849 476.828L581.885 510.336L344.939 341.783L343.894 341.039L344.16 342.294L403.733 622.683L363.139 630.092L319.819 346.737L319.626 345.469L318.911 346.534L156.783 587.928L122.522 565.048L298.964 333.261L299.777 332.192L298.463 332.469L8.73045 393.474L1.564 354.212L294.405 310.247L295.74 310.046L294.596 309.329L47.5646 154.375L71.6092 121.305L308.567 289.864L309.612 290.609L309.345 289.353L249.767 8.96559L290.361 1.55611Z" stroke="url(#hero_grad)" strokeWidth="1.5" />
          <defs>
            <linearGradient id="hero_grad" x1="4.77595" y1="374.593" x2="648.724" y2="257.056" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF4D6D" />
              <stop offset="0.25" stopColor="#BD3EB2" />
              <stop offset="0.5" stopColor="#7B2FF7" />
              <stop offset="0.75" stopColor="#2F86F7" />
              <stop offset="1" stopColor="#2FF7ED" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Centered content */}
      <div className="main-container h-screen flex flex-col items-center justify-center text-center pb-24 px-4 lg:px-12">

    

        {/* Name */}
        <p className="hero-h1 text-white/40 font-heading font-medium uppercase tracking-[0.25em] text-sm lg:text-base mb-5">
          Leonardo Navarro · Full Stack Developer
        </p>

        {/* Headline — legible, máximo 2 líneas en desktop */}
        <h1 className="hero-h2 text-3xl md:text-5xl lg:text-[3.6vw] font-heading font-bold leading-tight tracking-tight mb-5 max-w-4xl">
          Desarrollador web especializado en arquitectura moderna y productos escalables.
        </h1>

        {/* CTAs */}
        <div className="hero-cta flex flex-wrap items-center justify-center gap-4 mt-3.5">
          <GradientButton text="Hablemos" link="mailto:leonardonavarro2403@gmail.com" />
          <Link
            to="/projects"
            className="btn btn-light uppercase font-heading border-2 border-transparent text-center px-10 py-2 lg:py-3 rounded-full text-black"
          >
            Ver proyectos
          </Link>
        </div>
      </div>

      <CurvedLoop
        marqueeText="Full Stack Developer ✦ React ✦ Node.js ✦ Next.js ✦ TypeScript ✦ PostgreSQL ✦ MongoDB ✦ AWS ✦ Docker ✦ Kubernetes ✦ CI/CD ✦ Microservicios"
        speed={3}
        curveAmount={140}
        direction="right"
        interactive={true}
        className="custom-text-style fill-white"
        containerClassName="absolute bottom-0 w-full z-10"
      />
    </div>
  )
}

export default Hero
