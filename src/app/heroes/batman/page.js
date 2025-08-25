"use client";
import { useEffect, useRef, useState } from "react";
import { Cinzel } from "next/font/google";
import gsap from "gsap";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "700"] });

export default function BatmanPage() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const quoteRef = useRef(null);
  const secondQuoteRef = useRef(null);
  const overlayRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Import GSAP dynamically to avoid SSR issues[]
    import('gsap').then((gsap) => {
      const { default: GSAP } = gsap;
      
      const tl = GSAP.timeline();

      // Initial setup - hide everything
      GSAP.set([imageRef.current, quoteRef.current, secondQuoteRef.current], {
        opacity: 0
      });

      GSAP.set(imageRef.current, {
        scale: 1.15,
        filter: "blur(8px)"
      });

      GSAP.set(overlayRef.current, {
        opacity: 0
      });

      // 1. Container fade in
      tl.to(containerRef.current, {
        opacity: 1,
        duration: 0.6
      });

      // 2. Image dramatic entrance - scale down and sharpen
      tl.to(imageRef.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.8,
        ease: "power3.out"
      }, "+=0.3");

      // 3. Dark overlay fade in for text contrast
      tl.to(overlayRef.current, {
        opacity: 0.8,
        duration: 1.2,
        ease: "power2.out"
      }, "-=1.2");

      // 4. First quote appears word by word (faster)
      const words = quoteRef.current?.querySelectorAll("span") || [];
      tl.fromTo(words,
        { 
          opacity: 0, 
          y: 20,
          filter: "blur(3px)"
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.08,
          duration: 0.6,
          ease: "power2.out"
        }, "-=0.8"
      );

      // 5. Second quote appears shortly after (much faster)
      tl.to(secondQuoteRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power2.out"
      }, "+=0.4");

      // Subtle continuous animations
      GSAP.to(imageRef.current, {
        scale: 1.02,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
  }, [isClient]);

  const quote = "Criminals, by nature, are a cowardly and superstitious lot. To instill fear into their hearts, I became a bat. A monster in the night.";

  if (!isClient) {
    return (
      <main className="h-screen bg-black flex items-center justify-center">
        <div className="text-gray-400 text-lg">Loading...</div>
      </main>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative h-screen bg-black text-white flex items-center justify-center overflow-hidden opacity-0"
    >
      {/* Batman Image Background */}
      <div className="absolute inset-0">
        <img
          ref={imageRef}
          src="/batman.jpg"
          alt="Batman"
          className="w-full h-full object-cover object-center transform-gpu"
        />
        
        {/* Dark overlay for text readability */}
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 text-center">
        
        {/* Main Quote */}
        <div
          ref={quoteRef}
          className={`${cinzel.className} text-lg md:text-xl lg:text-2xl leading-relaxed max-w-4xl mx-auto mb-8 relative`}
        >
          {/* Opening quote mark */}
          <span className="absolute -left-6 -top-6 text-gray-300 text-5xl opacity-30 font-serif">"</span>
          
          {/* Quote words */}
          <div className="relative z-10">
            {quote.split(" ").map((word, i) => (
              <span key={i} className="inline-block mr-2 transform-gpu">
                {word}
              </span>
            ))}
          </div>

          {/* Closing quote mark */}
          <span className="absolute -right-6 -bottom-6 text-gray-300 text-5xl opacity-30 font-serif">"</span>
        </div>

        {/* Second Quote - "I Will Become Consequence" */}
        <div
          ref={secondQuoteRef}
          className={`${cinzel.className} text-xl md:text-2xl lg:text-3xl font-bold opacity-0 transform scale-95`}
          style={{ 
            color: '#8B2635',
            textShadow: '0 0 15px rgba(165, 56, 96, 0.4), 0 0 30px rgba(165, 56, 96, 0.2)' 
          }}
        >
          <span className="text-3xl md:text-4xl opacity-50 font-serif mr-2">"</span>
          I Will Become Consequence.
          <span className="text-3xl md:text-4xl opacity-50 font-serif ml-2">"</span>
        </div>
      </div>

      {/* Subtle scroll indicator for next sections */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 animate-bounce">
        <div className="w-1 h-8 bg-gradient-to-b from-gray-400 to-transparent rounded-full"></div>
      </div>

      {/* Corner vignette effects */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-radial from-transparent to-black opacity-40" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-radial from-transparent to-black opacity-40" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-radial from-transparent to-black opacity-40" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-radial from-transparent to-black opacity-40" />
    </section>
  );
}