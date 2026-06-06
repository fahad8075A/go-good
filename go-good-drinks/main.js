// Force scroll restoration to manual and scroll to top immediately
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// Register GSAP ScrollTrigger
const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);

// Initialize everything on page load
window.addEventListener('load', () => {
  // Enforce scroll reset after DOM rendering
  setTimeout(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, 50);

  // Fade out loader
  const loader = document.getElementById('loader');
  if (loader) {
    document.body.classList.add('loaded');
  }

  // Run all animation builders
  initHeroAnimations();
  initManifestoAnimations();
  initSpotlightAnimations();
  initCarouselAnimations();
  initQuoteAnimations();
  initCounterAnimations();
  initParticles();
  initHeaderScroll();
});

/* ==========================================================================
   HEADER SCROLL BEHAVIOR
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.main-header');
  
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      // Hide header on scroll down, show on scroll up
      if (self.direction === 1) {
        gsap.to(header, { y: -80, duration: 0.3, ease: 'power1.out' });
      } else {
        gsap.to(header, { y: 0, duration: 0.3, ease: 'power1.out' });
      }
    }
  });
}

/* ==========================================================================
   1. HERO ANIMATIONS
   ========================================================================== */
function initHeroAnimations() {
  // Stagger reveal letters of "GO GOOD" grouped by word wrapper
  gsap.fromTo('#hero-title span span', 
    { y: 60, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      stagger: 0.08, 
      duration: 1.2, 
      ease: 'power4.out',
      delay: 0.4 
    }
  );

  // Fade up tagline
  gsap.fromTo('#hero-tagline', 
    { y: 30, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      duration: 1, 
      ease: 'power3.out',
      delay: 1.1 
    }
  );

  // Video parallax scaling
  gsap.to('#hero-video', {
    scale: 1.08,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
}

/* ==========================================================================
   2. MANIFESTO ANIMATIONS
   ========================================================================== */
function initManifestoAnimations() {
  const manifestoText = document.getElementById('manifesto-text');
  if (!manifestoText) return;

  // Split words manually to avoid needing GSAP premium SplitText
  const textContent = manifestoText.textContent.trim();
  const words = textContent.split(/\s+/);
  manifestoText.innerHTML = words
    .map(word => `<span class="manifesto-word">${word}</span>`)
    .join(' ');

  // Word stagger fade and slide up
  gsap.to('.manifesto-word', {
    opacity: 1,
    y: 0,
    stagger: 0.03,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#manifesto',
      start: 'top 80%',
      end: 'top 40%',
      scrub: 1
    }
  });

  // Fade up subline
  gsap.fromTo('#manifesto-subline',
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      scrollTrigger: {
        trigger: '#manifesto-subline',
        start: 'top 85%',
        end: 'top 65%',
        scrub: 1
      }
    }
  );

  // Draw the SVG line from center / left
  const line = document.getElementById('animated-line');
  if (line) {
    line.setAttribute('stroke-dasharray', '100');
    line.setAttribute('stroke-dashoffset', '100');

    gsap.to(line, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.manifesto-line-container',
        start: 'top 90%',
        end: 'top 70%',
        scrub: true
      }
    });
  }
}

/* ==========================================================================
   3. PRODUCT SPOTLIGHT (SCROLL PINNED)
   ========================================================================== */
function initSpotlightAnimations() {
  const spotlightSection = document.getElementById('spotlight');
  if (!spotlightSection) return;

  if (window.innerWidth > 991) {
    const cards = gsap.utils.toArray('.stat-card');
    
    // Set first card active initially
    cards[0].classList.add('first-active');

    // Pin timeline
    const spotlightTL = gsap.timeline({
      scrollTrigger: {
        trigger: '#spotlight',
        start: 'top top',
        end: '+=200%', // Pinned for 200vh scroll
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    });

    // Subtle scale for spotlight bottle
    spotlightTL.to('#spotlight-bottle-img', {
      scale: 1.05,
      duration: 1,
      ease: 'power1.inOut'
    }, 0);

    // Cross-fade the cards in place
    // Transition 1: Card 0 -> Card 1
    spotlightTL.to(cards[0], { opacity: 0, y: -30, duration: 0.5, ease: 'power2.inOut' }, 'step-1')
               .to(cards[1], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 'step-1+=0.2');

    // Transition 2: Card 1 -> Card 2
    spotlightTL.to(cards[1], { opacity: 0, y: -30, duration: 0.5, ease: 'power2.inOut' }, 'step-2')
               .to(cards[2], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 'step-2+=0.2');

    // Transition 3: Card 2 -> Card 3
    spotlightTL.to(cards[2], { opacity: 0, y: -30, duration: 0.5, ease: 'power2.inOut' }, 'step-3')
               .to(cards[3], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 'step-3+=0.2');

  } else {
    // Mobile Behavior: Standard vertical scroll reveal animation
    const cards = gsap.utils.toArray('.stat-card');
    cards.forEach((card) => {
      gsap.fromTo(card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }
}

/* ==========================================================================
   4. FLAVOUR CAROUSEL
   ========================================================================== */
function initCarouselAnimations() {
  const carouselPinTrigger = document.querySelector('.carousel-pin-trigger');
  if (!carouselPinTrigger) return;

  const track = document.getElementById('carousel-track');
  const cards = gsap.utils.toArray('.flavor-card');
  
  if (window.innerWidth > 768) {
    // Horizontal scroll timeline on desktop
    const carouselTL = gsap.timeline({
      scrollTrigger: {
        trigger: '#carousel-section',
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    });

    // Horizontal translation of the track. Sync with duration 3
    carouselTL.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      duration: 3
    });

    // Animate details inside cards relative to scroll progress
    cards.forEach((card, idx) => {
      const bottle = card.querySelector('.flavor-bottle');
      const info = card.querySelector('.flavor-info');
      const glow = card.querySelector('.card-glow');
      
      // Card 0 active initially
      if (idx === 0) {
        gsap.set(bottle, { scale: 1, rotation: 0, opacity: 1 });
        gsap.set(info, { y: 0, opacity: 1 });
        return;
      }

      const prevBottle = cards[idx - 1].querySelector('.flavor-bottle');
      const prevInfo = cards[idx - 1].querySelector('.flavor-info');
      
      const startTime = idx - 0.8;

      // Animate previous card out of focus
      carouselTL.to(prevBottle, { scale: 0.8, opacity: 0.3, rotation: 10, duration: 0.5, ease: 'power1.inOut' }, startTime);
      carouselTL.to(prevInfo, { opacity: 0.2, y: -20, duration: 0.5, ease: 'power1.inOut' }, startTime);

      // Animate current card into focus
      carouselTL.fromTo(bottle,
        { scale: 0.4, rotation: -20, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        startTime + 0.2
      );

      carouselTL.fromTo(info,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        startTime + 0.3
      );

      carouselTL.fromTo(glow,
        { scale: 0.5, opacity: 0 },
        { scale: 1.2, opacity: 1, duration: 0.6, ease: 'power2.out' },
        startTime + 0.1
      );
    });
  } else {
    // Mobile layout: Vertical standard scrolling
    cards.forEach((card) => {
      const bottle = card.querySelector('.flavor-bottle');
      const info = card.querySelector('.flavor-info');
      
      gsap.fromTo(bottle,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%'
          }
        }
      );

      gsap.fromTo(info,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 75%'
          }
        }
      );
    });
  }
}

/* ==========================================================================
   5. CINEMATIC QUOTE + TEXTURE
   ========================================================================== */
function initQuoteAnimations() {
  const quote = document.getElementById('parallax-quote');
  if (!quote) return;

  // Text parallax scroll trigger
  gsap.fromTo(quote,
    { yPercent: 40 },
    {
      yPercent: -40,
      ease: 'none',
      scrollTrigger: {
        trigger: '#quote-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    }
  );
}

/* ==========================================================================
   6. ABOUT COUNTERS
   ========================================================================== */
function initCounterAnimations() {
  const counters = [
    { id: 'real-counter', target: 100 },
    { id: 'eco-counter', target: 98 },
    { id: 'farm-counter', target: 24 }
  ];

  counters.forEach(c => {
    const el = document.getElementById(c.id);
    if (!el) return;

    const proxyObj = { val: 0 };
    
    gsap.to(proxyObj, {
      val: c.target,
      duration: 2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      onUpdate: () => {
        el.textContent = Math.floor(proxyObj.val);
      }
    });
  });
}

/* ==========================================================================
   7. FOOTER PARTICLES
   ========================================================================== */
function initParticles() {
  const container = document.getElementById('particles-js');
  if (!container) return;

  const particleCount = 35;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    // Random placement
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;

    // Random dimensions
    const size = Math.random() * 4 + 1; // 1px to 5px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    const opacity = Math.random() * 0.4 + 0.15;
    particle.style.opacity = opacity;

    container.appendChild(particle);

    // Float floating particles upwards
    gsap.to(particle, {
      x: () => (Math.random() - 0.5) * 80,
      y: () => -(Math.random() * 120 + 80),
      opacity: () => Math.random() * 0.5 + 0.1,
      duration: () => Math.random() * 5 + 4,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      delay: () => Math.random() * -5
    });
  }
}
