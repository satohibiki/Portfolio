// Enhanced full-page section design with scroll animations and accessibility
document.addEventListener('DOMContentLoaded', function(){
  // Add skip-to-content link
  const skip = document.createElement('a');
  skip.href = '#main-content';
  skip.textContent = 'Skip to content';
  skip.className = 'skip-link';
  skip.style.position = 'absolute';
  skip.style.left = '-999px';
  skip.style.top = 'auto';
  skip.style.width = '1px';
  skip.style.height = '1px';
  skip.style.overflow = 'hidden';
  skip.style.background = '#000';
  skip.style.color = '#fff';
  skip.style.padding = '8px';
  skip.style.zIndex = '1000';
  skip.addEventListener('focus', () => {
    skip.style.left = '16px';
    skip.style.top = '16px';
    skip.style.width = 'auto';
    skip.style.height = 'auto';
  });
  skip.addEventListener('blur', () => {
    skip.style.left = '-999px';
  });
  document.body.prepend(skip);

  // Smooth scroll hint click
  const heroScrollHint = document.querySelector('.hero-scroll-hint');
  if(heroScrollHint) {
    heroScrollHint.style.cursor = 'pointer';
    heroScrollHint.addEventListener('click', () => {
      const aboutSection = document.querySelector('.about-section');
      if(aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Animate elements on scroll using Intersection Observer
  const animateOnScroll = () => {
    if(!('IntersectionObserver' in window)) return;

    const targets = document.querySelectorAll('.section-content');
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -120px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    targets.forEach(target => {
      observer.observe(target);
    });
  };

  animateOnScroll();

  // Parallax effect on hero
  const hero = document.querySelector('.hero');
  if(hero) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if(scrollY < window.innerHeight) {
        hero.style.backgroundPositionY = scrollY * 0.5 + 'px';
      }
    });
  }

  // Project cards stagger animation
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, idx) => {
    card.style.animation = `fadeInUp 0.6s ease-out ${idx * 0.1}s both`;
  });

  // Tab tracking for accessibility
  document.addEventListener('keydown', function(e){
    if(e.key === 'Tab') document.body.classList.add('user-is-tabbing');
  });
});
