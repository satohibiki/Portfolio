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

/* Language toggle: Japanese (default) / English.
   Japanese copy is captured from the page itself; English lives here.
   Choice is saved and can also be set with ?lang=en / ?lang=ja. */
(function () {
  var EN = {
    tagline:
      'I build and run the CMS, shared UI components, and UI/UX improvements behind e-commerce platforms for 3 brands across 25+ countries and regions.',
    about1:
      'I am a software engineer at Fast Retailing, working on global e-commerce platforms. I manage the CMS and shared UI components used by 3 brands in 25+ countries and regions, keeping them consistent and scalable while improving the customer purchasing experience.',
    about2:
      'My work spans UI/UX improvement, web accessibility, and business process automation with Microsoft Power Platform, with front-end development at the core. In my personal projects, I build diary-log, a picture-diary service, and E-Mas, an English vocabulary app.',
    factFromLabel: 'From',
    factFrom: 'Saitama, Japan',
    factEduLabel: 'Education',
    factEdu: 'B.Eng. in Information and Computer Science, Keio University',
    factResearchLabel: 'Research',
    factResearch: 'Analysis of user reviews for mobile apps',
    factHobbyLabel: 'Hobbies',
    factHobby: 'Soccer, travel, sauna',
    expTitle:
      'Software Engineer · <a href="https://www.fastretailing.com/eng/" target="_blank" rel="noopener noreferrer">Fast Retailing Co., Ltd.</a>',
    exp1:
      '<strong>Global e-commerce CMS operations &amp; requirements</strong>: Manage the CMS supporting e-commerce platforms across 3 brands in 25+ countries and regions, defining requirements and specifications and driving continuous improvement of the system and content operations for stability, consistency, and scalability.',
    exp2:
      '<strong>Shared UI components / design system</strong>: Lead the definition of component specifications and development for UI components shared across 3 brands and 25+ countries and regions, establishing standards for scalable, reusable, and maintainable components.',
    exp3:
      '<strong>UI/UX improvement for a better purchasing experience</strong>: Drive front-end improvements that enhance usability and functionality of e-commerce websites and the overall customer purchasing experience.',
    exp4:
      '<strong>Leading web accessibility improvement</strong>: Lead initiatives to make e-commerce accessible to everyone, building automated detection scripts and a results dashboard to make improvement more efficient.',
    exp5:
      '<strong>Business automation (Microsoft Power Platform)</strong>: Design and develop business process automation with Power Apps and Power Automate, serving as project leader for team-based development.',
    card1:
      'CMS operations, requirements, and specifications supporting e-commerce for 3 brands in 25+ countries and regions',
    card2:
      'Leading specification and development of UI components shared across global e-commerce platforms',
    card3:
      'Front-end improvements that enhance the purchasing experience, usability, and functionality',
    card4:
      'Leading e-commerce accessibility improvement, with an automated detection dashboard',
    card5:
      'Driving business automation with Microsoft Power Platform as project leader',
    proj1Title:
      'Picture Diary Service diary-log <span class="arrow" aria-hidden="true">↗</span>',
    proj1Desc:
      'A web service for writing picture diaries on pages that feel like a paper diary, shared only with approved followers. Built with privacy in mind: passkey and one-time-password sign-in, and encrypted data.',
    proj2Title:
      'English Vocabulary App E-Mas <span class="arrow" aria-hidden="true">↗</span>',
    proj2Desc:
      'A free iOS app for learning English vocabulary in quiz form, from basic words to those frequently tested in competitive university entrance exams.',
    intern1Title: 'Fast Retailing Co., Ltd.',
    intern1Desc:
      'Hands-on internship. Worked on Android app development, replacing XML-based UI with Jetpack Compose and comparing performance.',
    intern2Title: 'Mitsubishi UFJ Information Technology Co., Ltd.',
    intern2Desc:
      'Hackathon-style internship. Built a web app that visualizes exercise volume, mainly responsible for back-end development.',
    intern3Title: 'taiziii Inc.',
    intern3Desc:
      'Long-term hands-on internship. Mainly responsible for front-end and back-end development of web applications.',
    contactLead: 'Feel free to get in touch.',
    footerBuilt: 'Designed &amp; built by Sato Hibiki'
  };
  var EN_ARIA = {
    navLabel: 'Page navigation',
    expTagsLabel: 'Areas of responsibility'
  };
  var META = {
    ja: {
      title: '佐藤響 | Sato Hibiki',
      description:
        '佐藤響（Sato Hibiki）のポートフォリオ。グローバルECのCMS、共通UIコンポーネント、UI/UX改善、アクセシビリティ、業務自動化を担当するソフトウェアエンジニア。'
    },
    en: {
      title: 'Sato Hibiki | Software Engineer',
      description:
        'Portfolio of Sato Hibiki, a software engineer working on global e-commerce CMS, shared UI components, UI/UX improvement, web accessibility, and business automation.'
    }
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  var ja = {};
  var jaAria = {};
  nodes.forEach(function (node) {
    ja[node.getAttribute('data-i18n')] = node.innerHTML;
  });
  ariaNodes.forEach(function (node) {
    jaAria[node.getAttribute('data-i18n-aria')] =
      node.getAttribute('aria-label');
  });

  var buttons = document.querySelectorAll('.lang-toggle button');

  function setLanguage(lang) {
    var dict = lang === 'en' ? EN : ja;
    var ariaDict = lang === 'en' ? EN_ARIA : jaAria;
    nodes.forEach(function (node) {
      var value = dict[node.getAttribute('data-i18n')];
      if (value !== undefined) node.innerHTML = value;
    });
    ariaNodes.forEach(function (node) {
      var value = ariaDict[node.getAttribute('data-i18n-aria')];
      if (value !== undefined) node.setAttribute('aria-label', value);
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', META[lang].description);
    buttons.forEach(function (button) {
      var active = button.getAttribute('data-lang') === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try {
      localStorage.setItem('portfolio-lang', lang);
    } catch (e) {
      /* storage unavailable; language still applies for this visit */
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      setLanguage(button.getAttribute('data-lang'));
    });
  });

  var initial = null;
  try {
    initial = new URLSearchParams(window.location.search).get('lang');
    if (!initial) initial = localStorage.getItem('portfolio-lang');
  } catch (e) {
    initial = null;
  }
  if (initial !== 'ja' && initial !== 'en') {
    initial =
      navigator.language && navigator.language.toLowerCase().indexOf('ja') !== 0
        ? 'en'
        : 'ja';
  }
  setLanguage(initial);
})();
