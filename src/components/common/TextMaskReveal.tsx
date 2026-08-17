import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface TextMaskRevealProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}

export function TextMaskReveal({ text, className = '', delay = 0, duration = 1 }: TextMaskRevealProps) {
  const container = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    // Only animate if the user doesn't prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set('.mask-text', { y: 0 });
      return;
    }

    gsap.fromTo(
      '.mask-text',
      { y: '100%' },
      {
        y: '0%',
        duration: duration,
        delay: delay,
        ease: 'power4.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: container.current,
          start: 'top 85%',
        },
      }
    );
  }, { scope: container });

  // Split text by lines or words if needed, here we'll just wrap the whole thing for simplicity
  // For true line-by-line, we'd need a more complex text splitting approach, but a simple mask wrapper works here.
  return (
    <div ref={container} className={`overflow-hidden inline-block ${className}`}>
      <div className="mask-text translate-y-full will-change-transform">
        {text}
      </div>
    </div>
  );
}
