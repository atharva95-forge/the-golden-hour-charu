```javascript
'use strict';

(() => {

  const wishes = [
    'January — May your year begin with fresh hope and beautiful beginnings.',
    'February — May you always feel valued, appreciated, and surrounded by kindness.',
    'March — May courage carry you closer to the dreams you hold quietly in your heart.',
    'April — May ordinary days surprise you with extraordinary little moments.',
    'May — May you grow at your own pace and feel proud of every step.',
    'June — May you find calm, even when life feels a little loud.',
    'July — May laughter find you often and stay a little longer.',
    'August — May you recognise the strength and magic that have been within you all along.',
    'September — May your hard work open doors you once only imagined.',
    'October — May life bring you unexpected happiness and lovely surprises.',
    'November — May gratitude make the small moments feel golden.',
    'December — May you look back and realise how beautifully far you have come.'
  ];

  function initialise() {

    const scenes = Array.from(
      document.querySelectorAll('.scene')
    );

    const monthGrid = document.getElementById('month-grid');
    const wishText = document.getElementById('wish-text');
    const stars = document.getElementById('stars');

    if (!scenes.length || !monthGrid || !wishText || !stars) {
      console.error('Website elements could not be found.');
      return;
    }

    // PAGE NAVIGATION

    function showScene(id) {

      const target = document.getElementById(id);

      if (!target || !target.classList.contains('scene')) {
        return;
      }

      scenes.forEach(scene => {

        const active = scene === target;

        scene.hidden = !active;
        scene.classList.toggle('is-active', active);

      });

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

    }

    // ALL NAVIGATION BUTTONS

    document.addEventListener('click', event => {

      const button = event.target.closest('[data-go]');

      if (button) {
        showScene(button.dataset.go);
      }

    });

    // MONTHLY WISHES

    const monthNames = [
      'JAN', 'FEB', 'MAR', 'APR',
      'MAY', 'JUN', 'JUL', 'AUG',
      'SEP', 'OCT', 'NOV', 'DEC'
    ];

    monthNames.forEach((month, index) => {

      const button = document.createElement('button');

      button.type = 'button';
      button.className = 'month-button';
      button.textContent = month;

      button.setAttribute('aria-pressed', 'false');

      button.addEventListener('click', () => {

        monthGrid.querySelectorAll('.month-button')
          .forEach(item => {
            item.setAttribute('aria-pressed', 'false');
          });

        button.setAttribute('aria-pressed', 'true');

        wishText.textContent = wishes[index];

      });

      monthGrid.appendChild(button);

    });

    // GOLDEN STARS

    let seed = 2027;

    const random = () => {

      seed = (seed * 16807) % 2147483647;

      return (seed - 1) / 2147483646;

    };

    for (let i = 0; i < 95; i += 1) {

      const star = document.createElement('span');

      star.className = 'star';

      const size = 1 + random() * 2;

      star.style.width = `${size}px`;
      star.style.height = `${size}px`;

      star.style.left = `${random() * 100}%`;
      star.style.top = `${random() * 100}%`;

      star.style.animationDelay = `${random() * 4}s`;

      star.style.animationDuration =
        `${2.5 + random() * 3}s`;

      stars.appendChild(star);

    }

    // FIRST SCREEN

    showScene('welcome');

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initialise,
      { once: true }
    );

  } else {

    initialise();

  }

})();
```