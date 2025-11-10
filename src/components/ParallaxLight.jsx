import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxLight() {
  const lightRef = useRef(null);

  useEffect(() => {
    const light = lightRef.current;

    // === Mouse-follow glow ===
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX - innerWidth / 2;
      const y = e.clientY - innerHeight / 2;

      gsap.to(light, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.8,
        ease: "power3.out",
      });
    };
    window.addEventListener("mousemove", handleMouseMove);

    // === Scroll-based color changes ===
    const colors = [
      "rgba(249,115,22,0.35)", // orange
      "rgba(147,51,234,0.35)", // purple
      "rgba(59,130,246,0.35)", // blue
    ];

    const colorScroll = { value: 0 };
    gsap.to(colorScroll, {
      value: 2,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
      onUpdate: () => {
        const index = Math.floor(colorScroll.value);
        const nextIndex = Math.min(index + 1, colors.length - 1);
        const mix = colorScroll.value - index;

        const currentColor = gsap.utils.interpolate(
          colors[index],
          colors[nextIndex],
          mix
        );

        light.style.background = `radial-gradient(circle at center, ${currentColor}, transparent 70%)`;
      },
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <div
      ref={lightRef}
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center mix-blend-screen"
    >
      <div className="w-[80vw] h-[80vw] rounded-full blur-[200px] opacity-100" />
    </div>
  );
}
