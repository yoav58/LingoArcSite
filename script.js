/* ============================================================
   LingoArc — Marketing Site Script
   ============================================================ */

/* ── 1. WORD CLOUD ────────────────────────────────────────── */

const WORDS = [
  // Spanish
  'amor', 'corazón', 'mariposa', 'luna', 'estrella', 'sueño',
  'camino', 'gracias', 'cielo', 'esperanza', 'alegría', 'noche',
  // French
  'bonjour', 'lumière', 'amour', 'étoile', 'rêve', 'merci',
  'belle', 'espoir', 'chemin', 'liberté', 'soleil',
  // German
  'Weltschmerz', 'Fernweh', 'Augenblick', 'Heimweh', 'Wanderlust',
  'Sehnsucht', 'Lebensfreude', 'Zeitgeist',
  // Italian
  'passeggiata', 'dolcevita', 'abbiocco', 'amore', 'bella',
  'sprezzatura', 'speranza', 'sogno',
  // Japanese
  '美しい', '空', '夢', '言葉', '心', '海', '光', '花', '雨', '星', '愛', '希望',
  // Portuguese
  'saudade', 'cafuné', 'amor', 'esperança', 'alegria', 'beleza',
  // Korean
  '사랑', '행복', '꿈', '바람', '하늘', '별빛', '희망',
  // Arabic
  'مرحبا', 'كتاب', 'حب', 'نور', 'قمر', 'سلام', 'حياة',
  // Hebrew
  'שלום', 'אהבה', 'חיים', 'חלום', 'אור', 'תקווה',
  // Russian
  'любовь', 'мечта', 'звезда', 'надежда', 'свет', 'радость',
  // Mandarin
  '你好', '爱', '梦', '星星', '光明', '希望', '幸福',
  // Greek
  'μεράκι', 'αγάπη', 'φιλοτιμία',
  // Hindi
  'नमस्ते', 'प्यार', 'सपना', 'आशा',
];

function initWordCloud() {
  const container = document.getElementById('wordCloud');
  if (!container) return;

  const isMobile = window.innerWidth < 680;
  const count    = isMobile ? 40 : 70;

  for (let i = 0; i < count; i++) {
    const word = WORDS[Math.floor(Math.random() * WORDS.length)];
    const el   = document.createElement('span');
    el.textContent = word;
    el.classList.add('floating-word');

    const size     = Math.random() * 13 + 10;          // 10–23px
    const opacity  = Math.random() * 0.12 + 0.03;      // 0.03–0.15
    const duration = Math.random() * 28 + 20;           // 20–48s
    const delay    = -(Math.random() * duration);        // start mid-cycle
    const x        = Math.random() * 96;                 // 0–96vw
    const y        = Math.random() * 96;                 // 0–96vh
    const tinted   = Math.random() < 0.18;               // 18% chance of teal tint

    el.style.cssText = [
      `left: ${x}vw`,
      `top: ${y}vh`,
      `font-size: ${size}px`,
      `opacity: ${opacity}`,
      `animation-duration: ${duration}s`,
      `animation-delay: ${delay}s`,
      `color: ${tinted ? 'var(--teal-l)' : 'var(--text)'}`,
    ].join(';');

    container.appendChild(el);
  }
}

/* ── 2. FLASHCARD DEMO ────────────────────────────────────── */

const DEMO_CARDS = [
  {
    word: 'Stroll',
    pos: 'noun, verb',
    diff: 'easy',
    definition: 'A leisurely walk taken for pleasure, often in a relaxed manner. It usually implies a slow pace without a specific destination in mind.',
    ex1: 'We took a stroll along the beach at sunset.',
    ex2: 'A morning stroll in the park helps me clear my mind.',
  },
  {
    word: 'Melancholy',
    pos: 'noun, adjective',
    diff: 'medium',
    definition: 'A feeling of deep, pensive sadness — often without a clear cause. Quiet and reflective rather than sharp or acute.',
    ex1: 'There was a hint of melancholy in her smile.',
    ex2: 'The rainy afternoon filled him with a gentle melancholy.',
  },
  {
    word: 'Serendipity',
    pos: 'noun',
    diff: 'hard',
    definition: 'The occurrence of fortunate events by chance — discovering something wonderful without actively looking for it.',
    ex1: 'Meeting her on that train was pure serendipity.',
    ex2: 'Many great scientific discoveries were born of serendipity.',
  },
  {
    word: 'Resilient',
    pos: 'adjective',
    diff: 'medium',
    definition: 'Able to recover quickly from difficulties or setbacks. Tough, flexible, and capable of bouncing back under pressure.',
    ex1: 'She proved remarkably resilient in the face of hardship.',
    ex2: 'Children are often far more resilient than we expect.',
  },
  {
    word: 'Ephemeral',
    pos: 'adjective',
    diff: 'hard',
    definition: 'Lasting for only a very short time — fleeting, transitory, here one moment and gone the next.',
    ex1: 'The beauty of cherry blossoms is ephemeral.',
    ex2: 'Fame without substance tends to be ephemeral.',
  },
];

let cardIndex  = 0;
let isFlipped  = false;
let flipTimer  = null;
let cycleTimer = null;

function $id(id) { return document.getElementById(id); }

function setCardData(data) {
  // Front
  $id('cardWord').textContent = data.word;
  $id('cardPos').textContent  = data.pos;
  const diffEl = $id('cardDiff');
  diffEl.textContent = data.diff.charAt(0).toUpperCase() + data.diff.slice(1);
  diffEl.className   = 'card-diff ' + data.diff;
  // Back
  $id('cardDefinition').textContent = data.definition;
  $id('cardEx1').textContent        = data.ex1;
  $id('cardEx2').textContent        = data.ex2;
  // Dots
  document.querySelectorAll('.dot').forEach((d, i) =>
    d.classList.toggle('active', i === cardIndex)
  );
}

function showFront() {
  $id('flashcard').classList.remove('flipped');
  isFlipped = false;
}

function showBack() {
  $id('flashcard').classList.add('flipped');
  isFlipped = true;
}

function advanceCard() {
  showFront();
  setTimeout(() => {
    cardIndex = (cardIndex + 1) % DEMO_CARDS.length;
    setCardData(DEMO_CARDS[cardIndex]);
    flipTimer = setTimeout(showBack, 900);
  }, 680);
}

function scheduleNextCycle() {
  clearTimeout(cycleTimer);
  cycleTimer = setTimeout(() => {
    advanceCard();
    scheduleNextCycle();
  }, 5200);
}

function startAutoPlay() {
  // Initial: show back after 4s so visitors absorb the front first
  flipTimer = setTimeout(() => {
    showBack();
    scheduleNextCycle();
  }, 4000);
}

function initFlashcard() {
  const card = $id('flashcard');
  if (!card) return;

  cardIndex = 0;
  setCardData(DEMO_CARDS[0]);

  // Manual click: flip front→back or advance to next
  card.addEventListener('click', () => {
    clearTimeout(flipTimer);
    clearTimeout(cycleTimer);

    if (!isFlipped) {
      showBack();
      cycleTimer = setTimeout(() => {
        advanceCard();
        scheduleNextCycle();
      }, 3000);
    } else {
      advanceCard();
      scheduleNextCycle();
    }
  });

  // Pause on hover
  card.addEventListener('mouseenter', () => {
    clearTimeout(flipTimer);
    clearTimeout(cycleTimer);
  });
  card.addEventListener('mouseleave', () => {
    if (!isFlipped) {
      flipTimer = setTimeout(showBack, 1200);
    }
    scheduleNextCycle();
  });

  startAutoPlay();
}

/* ── 3. SCROLL REVEALS ────────────────────────────────────── */

function initScrollReveals() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;

      // Stagger siblings in the same parent
      const siblings = Array.from(
        el.parentElement.querySelectorAll(':scope > .reveal')
      );
      const idx = siblings.indexOf(el);

      setTimeout(() => {
        el.classList.add('visible');

        // Animate SM-2 bars when the feature card becomes visible
        el.querySelectorAll('.sm2-fill').forEach(bar => {
          const target = bar.dataset.width || '0';
          setTimeout(() => {
            bar.style.width = target + '%';
          }, 150);
        });
      }, idx * 90);

      observer.unobserve(el);
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  els.forEach(el => observer.observe(el));
}

/* ── 4. NAV SCROLL EFFECT ─────────────────────────────────── */

function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ── 5. SMOOTH ANCHOR LINKS ───────────────────────────────── */

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ── BOOT ─────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  initWordCloud();
  initFlashcard();
  initScrollReveals();
  initNav();
  initSmoothAnchors();
});
