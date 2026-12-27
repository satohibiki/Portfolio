// Sato Hibiki — Portfolio interactions
document.addEventListener('DOMContentLoaded', function () {
  var prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* Scroll reveal: replays every time a section enters the viewport,
     from below when scrolling down and from above when scrolling up. */
  var sections = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    sections.forEach(function (section) {
      section.classList.add('in-view');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.intersectionRatio >= 0.12) {
            entry.target.classList.remove('from-above');
            entry.target.classList.add('in-view');
          } else if (!entry.isIntersecting) {
            entry.target.classList.remove('in-view');
            entry.target.classList.toggle(
              'from-above',
              entry.boundingClientRect.top < 0
            );
          }
        });
      },
      { threshold: [0, 0.12], rootMargin: '-6% 0px -6% 0px' }
    );
    sections.forEach(function (section) {
      revealObserver.observe(section);
    });
  }

  /* Scroll-spy: highlight the nav item for the section in view. */
  var navLinks = document.querySelectorAll('[data-nav]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              link.classList.toggle(
                'active',
                link.getAttribute('data-nav') === entry.target.id
              );
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    document
      .querySelectorAll('main section[id]')
      .forEach(function (section) {
        spyObserver.observe(section);
      });
  }

  /* Cursor spotlight (fine pointers only). */
  var spotlight = document.querySelector('.spotlight');
  if (
    spotlight &&
    !prefersReducedMotion &&
    window.matchMedia('(pointer: fine)').matches
  ) {
    window.addEventListener(
      'pointermove',
      function (event) {
        spotlight.style.setProperty('--mx', event.clientX + 'px');
        spotlight.style.setProperty('--my', event.clientY + 'px');
      },
      { passive: true }
    );
  }
});
