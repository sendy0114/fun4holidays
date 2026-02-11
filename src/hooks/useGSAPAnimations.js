import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimations = () => {
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const exploreRef = useRef(null);
  const carouselRef = useRef(null);
  const transportRef = useRef(null);
  const packagesRef = useRef(null);
  const testimonialsRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    // Logo animation
    if (logoRef.current) {
      gsap.fromTo(logoRef.current, {
        y: 50,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Navigation slide in
    if (navRef.current) {
      gsap.fromTo(navRef.current, {
        y: -50,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Explore section animations
    if (exploreRef.current) {
      gsap.fromTo(exploreRef.current, {
        y: 10,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Carousel animations
    if (carouselRef.current) {
      gsap.fromTo(carouselRef.current, {
        y: 50,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Transport section animations
    if (transportRef.current) {
      gsap.fromTo(transportRef.current, {
        y: 80,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Packages animations
    if (packagesRef.current) {
      gsap.fromTo(packagesRef.current, {
        y: 100,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Testimonials animations
    if (testimonialsRef.current) {
      gsap.fromTo(testimonialsRef.current, {
        y: 150,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Footer animations
    if (footerRef.current) {
      gsap.fromTo(footerRef.current, {
        y: 300,
        duration: 0.6,
        opacity: 0,
        ease: "power2.in"
      });
    }

    // Scroll-triggered animations
    const createScrollTrigger = (element, start, end, animation) => {
      ScrollTrigger.create({
        trigger: element,
        start: start,
        end: end,
        scrub: 2,
        animation: animation
      });
    };

    // Parallax effects for hero
    const heroElements = document.querySelectorAll('.hero-parallax');
    heroElements.forEach(element => {
      gsap.to(element, {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        }
      });
    });

    // Floating animation for elements
    const floatingElements = document.querySelectorAll('.float-animation');
    floatingElements.forEach(element => {
      gsap.to(element, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    });

    // Stagger animations for cards
    const staggerElements = document.querySelectorAll('.stagger-animation');
    gsap.fromTo(staggerElements, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      ease: "power2.out"
    });

  }, []);

  return {
    logoRef,
    navRef,
    exploreRef,
    carouselRef,
    transportRef,
    packagesRef,
    testimonialsRef,
    footerRef
  };
};

export const useCarouselAnimation = (carouselRef, cardsRef) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollNext = () => {
    const cards = cardsRef.current;
    if (!cards) return;
    
    const cardWidth = cards[0]?.offsetWidth + 20;
    setCurrentIndex((prev) => (prev + 1) % cards.length);
    
    gsap.to(carouselRef.current, {
      scrollLeft: cardWidth,
      duration: 0.5,
      ease: "power2.inOut"
    });
  };

  const scrollPrev = () => {
    const cards = cardsRef.current;
    if (!cards) return;
    
    const cardWidth = cards[0]?.offsetWidth + 20;
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    
    gsap.to(carouselRef.current, {
      scrollLeft: -cardWidth,
      duration: 0.5,
      ease: "power2.inOut"
    });
  };

  return { currentIndex, scrollNext, scrollPrev };
};

export const useTypewriterEffect = (textRef, texts) => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!textRef.current || !texts || texts.length === 0) return;

    const currentText = texts[textIndex];
    let currentCharIndex = 0;

    const startTyping = () => {
      if (!isTyping) {
        setIsTyping(true);
        
        if (currentCharIndex === currentText.length) {
          setTextIndex((prev) => (prev + 1) % texts.length);
          setCharIndex(0);
          setTimeout(() => {
            setIsTyping(false);
            setTimeout(startTyping, 1800);
          }, 500);
        } else {
          textRef.current.textContent = currentText.slice(0, currentCharIndex + 1);
          setCharIndex(currentCharIndex + 1);
          setTimeout(startTyping, 100);
        }
      }
    };

    const typePause = () => {
      setIsTyping(false);
      setTimeout(startTyping, 50);
    };

    // Start typing effect
    startTyping();
  }, [texts, textIndex]);

  return { isTyping };
};

export const useWheelAnimation = (wheelRef) => {
  useEffect(() => {
    if (!wheelRef.current) return;

    let isSpinning = false;

    const handleScroll = () => {
      const rect = wheelRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
      const sectionHeight = rect.height;

      if (visibleHeight >= sectionHeight / 4 && !isSpinning) {
        isSpinning = true;
        
        gsap.to(wheelRef.current.querySelectorAll('.transport-wheel'), {
          rotation: 360,
          duration: 4,
          ease: "power2.inOut",
          stagger: 0.1
        });

        setTimeout(() => {
          isSpinning = false;
        }, 4000);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [wheelRef]);
};
