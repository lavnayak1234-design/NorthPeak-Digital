import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FaRocket, FaCompass, FaChevronRight } from 'react-icons/fa';
import Button from '../components/Button';

const Hero = () => {
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const actionsRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });

      tl.from(badgeRef.current, { opacity: 0, y: -20 })
        .from(titleRef.current, { opacity: 0, y: 30 }, '-=0.5')
        .from(subtitleRef.current, { opacity: 0, y: 20 }, '-=0.6')
        .from(actionsRef.current, { opacity: 0, y: 20 }, '-=0.6')
        .from(statsRef.current, { opacity: 0, y: 30, scale: 0.95 }, '-=0.5');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero-section" ref={heroRef}>
      <div className="hero-bg-gradient" />
      <div className="floating-shape shape-1" />
      <div className="floating-shape shape-2" />

      <div className="container hero-content">
        <div ref={badgeRef}>
          <span className="badge">
            <FaRocket style={{ fontSize: '0.8rem' }} /> Elite Digital Product Studio
          </span>
        </div>

        <h1 className="hero-title" ref={titleRef}>
          Building Modern Digital Experiences
 <span className="text-accent-gradient">That Help</span> Businesses Grow
        </h1>

        <p className="hero-subtitle" ref={subtitleRef}>
          We design fast, responsive, and user-focused websites that help startups and businesses create a strong digital presence.
        </p>

        <div className="hero-actions" ref={actionsRef}>
          <Button href="#contact" variant="primary" size="lg" icon={FaChevronRight}>
            Get Free Consultation
          </Button>
          <Button href="#portfolio" variant="secondary" size="lg" icon={FaCompass}>
            View Projects
          </Button>
        </div>

        <div className="hero-stats" ref={statsRef}>
        <div className="stat-item">
  <h3>100+</h3>
  <p>Projects Completed</p>
</div>

<div className="stat-item">
  <h3>25+</h3>
  <p>Trusted Clients</p>
</div>

<div className="stat-item">
  <h3>99%</h3>
  <p>On-Time Delivery</p>
</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
