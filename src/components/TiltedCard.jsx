import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const TiltedCard = ({
    children,
    className = "",
    containerHeight = "800px",
    containerWidth = "100%",
    imageSrc,
    altText = "Portfolio Image",
    captionText = "Leonardo Navarro",
    subCaptionText = "Web Developer",
    showMobileWarning = false,
    showTooltip = true,
    displayOverlayContent = false,
    overlayContent = null
}) => {
    const ref = useRef(null);
    const [isHovering, setIsHovering] = useState(false);

    useGSAP(() => {
        const element = ref.current;
        if (!element) return;

        const handleMouseMove = (e) => {
            if (!isHovering) return;

            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const xPct = x / rect.width - 0.5;
            const yPct = y / rect.height - 0.5;

            const xTilt = yPct * 20; // Max tilt degrees
            const yTilt = -xPct * 20;

            gsap.to(element, {
                rotationX: xTilt,
                rotationY: yTilt,
                transformPerspective: 1000,
                duration: 0.5,
                ease: "power2.out",
            });
        };

        const handleMouseLeave = () => {
            setIsHovering(false);
            gsap.to(element, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.5,
                ease: "power2.out",
            });
        };

        const handleMouseEnter = () => {
            setIsHovering(true);
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);
        element.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
            element.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, { scope: ref, dependencies: [isHovering] });

    return (
        <div
            ref={ref}
            className={`relative overflow-hidden rounded-xl shadow-xl text-white ${className}`}
            style={{ height: containerHeight, width: containerWidth }}
        >
            {imageSrc && (
                <img
                    src={imageSrc}
                    alt={altText}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
                />
            )}

            <div className="absolute inset-0 p-6 flex flex-col justify-end z-10 pointer-events-none">
                <h3 className="text-2xl font-bold translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {captionText}
                </h3>
                <p className="text-sm text-gray-300 translate-y-4 opacity-0 transition-all duration-300 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
                    {subCaptionText}
                </p>
            </div>

            {displayOverlayContent && overlayContent && (
                <div className="absolute inset-0 z-20">
                    {overlayContent}
                </div>
            )}

            {children}
        </div>
    );
};

export default TiltedCard;
