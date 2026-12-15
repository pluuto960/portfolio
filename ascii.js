/*
================================================
inspo: https://ascii.cnlibs.com/docs/theming
================================================*/


/* ASCII frames.
   Any element with the class "frame" gets a border drawn in characters:

     +-- title -----------+
     |                    |
     +--------------------+

   Each edge is one long run of characters clipped by overflow, and the corners
   sit on top of them, so a frame follows its box at any size without measuring.
   The runs live in CSS custom properties (set once here) so CSS can swap them,
   e.g. "-" to "=" on hover. A frame title is a real child element with the
   class "box-title"; CSS lifts it onto the top edge. */
(function(){
  const rootStyle = document.documentElement.style;
  const run = (ch, n, sep = '') => '"' + Array(n).fill(ch).join(sep) + '"';

  rootStyle.setProperty('--af-dash', run('-', 400));
  rootStyle.setProperty('--af-eq', run('=', 400));
  rootStyle.setProperty('--af-dots', run('.', 200));
  rootStyle.setProperty('--af-bar', run('|', 300, '\\A '));   // "\A " is a CSS line break
  rootStyle.setProperty('--af-gt', run('>', 300, '\\A '));

  const PARTS = ['t', 'b', 'l', 'r', 'tl', 'tr', 'bl', 'br'];

  function frameOne(el){
    if(el.querySelector(':scope > .af')) return;
    const af = document.createElement('span');
    af.className = 'af';
    af.setAttribute('aria-hidden', 'true');
    af.innerHTML = PARTS.map(p => `<span class="af-${p}"></span>`).join('');
    el.prepend(af);
  }

  window.asciiFrame = function(scope = document){
    if(scope.classList && scope.classList.contains('frame')) frameOne(scope);
    scope.querySelectorAll('.frame').forEach(frameOne);
  };

  /* "|/-\" spinner for anything still in progress */
  const SPIN = '|/-\\';
  let spinStep = 0;
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    setInterval(() => {
      spinStep = (spinStep + 1) % SPIN.length;
      document.querySelectorAll('.spin').forEach(s => { s.textContent = SPIN[spinStep]; });
    }, 180);
  }

  window.asciiFrame();
})();
