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

  // Animate elements on scroll using Intersection Observer.
  // The animation replays every time a section scrolls into view,
  // in whichever direction the user is scrolling.
  const animateOnScroll = () => {
    const targets = document.querySelectorAll(
      '.section-content, .hero-content, .contact-content'
    );

    if(!('IntersectionObserver' in window)) {
      targets.forEach(target => target.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.intersectionRatio >= 0.2) {
          entry.target.classList.remove('from-above');
          entry.target.classList.add('in-view');
        } else if(!entry.isIntersecting) {
          // Fully out of view: reset so the animation runs again on
          // the next entry. Sections above the viewport (the user
          // scrolled down past them) re-enter from above when the
          // user scrolls back up.
          entry.target.classList.remove('in-view');
          entry.target.classList.toggle(
            'from-above',
            entry.boundingClientRect.top < 0
          );
        }
      });
    }, {
      threshold: [0, 0.2],
      rootMargin: '-8% 0px -8% 0px'
    });

    targets.forEach(target => observer.observe(target));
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

  // Tab tracking for accessibility
  document.addEventListener('keydown', function(e){
    if(e.key === 'Tab') document.body.classList.add('user-is-tabbing');
  });
});
