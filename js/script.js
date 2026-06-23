const body = document.body;
const themeButton = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');
const progressBar = document.querySelector('.progress-bar');
const backToTop = document.querySelector('.back-to-top');
const loader = document.querySelector('.loading-overlay');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const typingText = document.querySelector('.typing-text');
const counters = document.querySelectorAll('[data-counter]');
const skillFills = document.querySelectorAll('.skill-fill');
const sections = document.querySelectorAll('.reveal');
const contactForm = document.querySelector('#contact-form');

const themeStorageKey = 'portfolioTheme';
const typePhrases = ['DevOps Engineer', 'Cloud Automation', 'Full Stack Developer', 'SaaS Infrastructure'];
let index = 0;
let charIndex = 0;
let currentPhrase = '';
let isDeleting = false;

const setTheme = (theme) => {
  if (theme === 'light') {
    body.classList.add('light-mode');
    themeButton.innerHTML = '🌙';
  } else {
    body.classList.remove('light-mode');
    themeButton.innerHTML = '☀️';
  }
  localStorage.setItem(themeStorageKey, theme);
};

const loadTheme = () => {
  const savedTheme = localStorage.getItem(themeStorageKey);
  setTheme(savedTheme === 'light' ? 'light' : 'dark');
};

const typeWriter = () => {
  if (!typingText) return;
  if (index >= typePhrases.length) index = 0;
  const phrase = typePhrases[index];
  if (isDeleting) {
    currentPhrase = phrase.substring(0, charIndex - 1);
    charIndex -= 1;
  } else {
    currentPhrase = phrase.substring(0, charIndex + 1);
    charIndex += 1;
  }
  typingText.textContent = currentPhrase;

  let delay = isDeleting ? 80 : 120;
  if (!isDeleting && currentPhrase === phrase) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && currentPhrase === '') {
    isDeleting = false;
    index += 1;
    delay = 400;
  }
  setTimeout(typeWriter, delay);
};

const handleScroll = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = docHeight ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  backToTop.classList.toggle('hidden', scrollTop < 520);
};

const initReveal = () => {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.2 }
  );
  sections.forEach((section) => revealObserver.observe(section));
};

const initCounters = () => {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const countValue = parseInt(entry.target.dataset.counter, 10);
          const duration = 1700;
          const startTime = performance.now();
          const animate = (time) => {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            entry.target.textContent = Math.floor(progress * countValue);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((counter) => counterObserver.observe(counter));
};

const initSkillAnimations = () => {
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillFills.forEach((bar) => {
            bar.style.width = bar.dataset.percent;
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  const skillSection = document.querySelector('#skills');
  if (skillSection) skillObserver.observe(skillSection);
};

const initCursor = () => {
  document.addEventListener('mousemove', (event) => {
    const { clientX, clientY } = event;
    cursorDot.style.transform = `translate(${clientX}px, ${clientY}px)`;
    cursorRing.style.transform = `translate(${clientX}px, ${clientY}px)`;
  });
  const interactiveItems = document.querySelectorAll('a, button, .btn');
  interactiveItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      cursorDot.style.transform += ' scale(0.65)';
      cursorRing.style.width = '4rem';
      cursorRing.style.height = '4rem';
    });
    item.addEventListener('mouseleave', () => {
      cursorDot.style.transform = cursorDot.style.transform.replace(' scale(0.65)', '');
      cursorRing.style.width = '3rem';
      cursorRing.style.height = '3rem';
    });
  });
};

const validateInput = (element, message) => {
  const error = element.nextElementSibling;
  if (!element.value.trim()) {
    error.textContent = message;
    return false;
  }
  if (element.type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(element.value.trim())) {
      error.textContent = 'Please enter a valid email address.';
      return false;
    }
  }
  error.textContent = '';
  return true;
};

const initContactValidation = () => {
  if (!contactForm) return;
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = contactForm.querySelector('#name');
    const emailInput = contactForm.querySelector('#email');
    const subjectInput = contactForm.querySelector('#subject');
    const messageInput = contactForm.querySelector('#message');
    const validName = validateInput(nameInput, 'Name is required.');
    const validEmail = validateInput(emailInput, 'Email is required.');
    const validSubject = validateInput(subjectInput, 'Subject is required.');
    const validMessage = validateInput(messageInput, 'Message is required.');
    if (validName && validEmail && validSubject && validMessage) {
      contactForm.reset();
      alert('Thank you! Your message has been sent.');
    }
  });
};

const initMenu = () => {
  menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
  });
  document.querySelectorAll('.nav-list a').forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('active');
    });
  });
};

window.addEventListener('scroll', handleScroll);
window.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  typeWriter();
  initReveal();
  initCounters();
  initSkillAnimations();
  initCursor();
  initContactValidation();
  initMenu();
  setTimeout(() => loader.classList.add('hidden'), 1200);
});

themeButton.addEventListener('click', () => {
  const isLight = body.classList.contains('light-mode');
  setTheme(isLight ? 'dark' : 'light');
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
