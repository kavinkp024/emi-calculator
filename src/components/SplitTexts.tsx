'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, GSAPSplitText);
}

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: 'chars' | 'words' | 'lines' | 'words, chars';
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  textAlign?: React.CSSProperties['textAlign'];
  onAnimationComplete?: () => void;
}

const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 120,
  duration = 1.25,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  tag: Tag = 'p',
  textAlign = 'center',
  onAnimationComplete
}) => {
  const ref = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      setShouldRender(true);
    }, 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!shouldRender || !ref.current || typeof window === 'undefined') return;

    const element = ref.current;
    let splitInstance: GSAPSplitText | null = null;
    let animation: gsap.core.Tween | null = null;

    // Create a wrapper for the text to prevent duplicate rendering
    const wrapper = document.createElement('span');
    wrapper.style.cssText = 'display: inline-block;';
    wrapper.innerHTML = element.innerHTML;
    
    // Clear the element content
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
    
    // Append the wrapper
    element.appendChild(wrapper);

    // Initialize SplitText
    try {
      splitInstance = new GSAPSplitText(wrapper, {
        type: splitType,
        wordsClass: 'split-word',
        charsClass: 'split-char',
        linesClass: 'split-line',
      });

      // Get targets based on split type
      let targets: Element[] = [];
      if (splitInstance.chars && splitType.includes('chars')) {
        targets = splitInstance.chars;
      } else if (splitInstance.words && splitType.includes('words')) {
        targets = splitInstance.words;
      } else if (splitInstance.lines && splitType.includes('lines')) {
        targets = splitInstance.lines;
      }

      if (targets.length === 0) {
        targets = [wrapper];
      }

      // Set initial state
      gsap.set(targets, { ...from });

      // Calculate scroll trigger position
      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px';
      const sign = marginValue === 0 ? '' : 
                   marginValue < 0 ? `-=${Math.abs(marginValue)}${marginUnit}` : 
                   `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      // Create animation
      animation = gsap.to(
        targets,
        {
          ...to,
          duration,
          ease,
          stagger: delay / 1000,
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
            markers: false, // Set to true for debugging
          },
          onComplete: () => {
            onAnimationComplete?.();
            // Revert SplitText to avoid duplicate text after animation
            if (splitInstance) {
              splitInstance.revert();
            }
          }
        }
      );

    } catch (error) {
      console.error('SplitText animation error:', error);
    }

    // Cleanup function
    return () => {
      if (animation) {
        animation.kill();
      }
      if (splitInstance) {
        try {
          splitInstance.revert();
        } catch (e) {
          console.warn('Error reverting SplitText:', e);
        }
      }
      
      // Clean up ScrollTriggers
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) {
          st.kill();
        }
      });
    };
  }, [shouldRender, text, delay, duration, ease, splitType, from, to, threshold, rootMargin, onAnimationComplete]);

  // Always render the same structure for SSR and client
  return React.createElement(
    Tag,
    {
      ref,
      className: `split-text ${className}`,
      style: { 
        textAlign,
        overflow: 'hidden',
        display: 'inline-block',
        opacity: isMounted ? 1 : 0,
        transition: 'opacity 0.1s ease'
      },
      suppressHydrationWarning: true // Add this to suppress hydration warnings
    },
    text
  );
};

export default SplitText;