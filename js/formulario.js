/* Painel flutuante "Formulário": abre sempre ao carregar a página (sem localStorage). */
(function () {
  'use strict';
  function fr(n, d) { return '<span class="formulario-frac"><span>' + n + '</span><span>' + d + '</span></span>'; }
  var F = [
    ['F = k · x', 'σ = E · ε'],
    ['Re = ' + fr('v · ρ · d', 'η'), 'D = ' + fr('π · ΔP · r<sup>4</sup>', '8 · η · L')],
    ['R<sub>h</sub> = ' + fr('8 · η · L', 'π · r<sup>4</sup>'), 'ΔP = R<sub>h</sub> · D'],
    ['1 mmHg ≈ 133,3 Pa', 'P<sub>2</sub> = P<sub>1</sub> + ρ · g · Δh'],
    ['v = √<span class="formulario-sqrt-bar">2gh</span>', 'W<sub>s</sub> = P<sub>média</sub> · V<sub>s</sub> + ' + fr('1', '2') + ' · m · v<sup>2</sup>']
  ];
  var cells = '';
  F.forEach(function (r) {
    cells += '<div class="formulario-cell"><span class="formulario-eq">' + r[0] + '</span></div><div class="formulario-cell"><span class="formulario-eq">' + r[1] + '</span></div>';
  });

  var wrap = document.createElement('div');
  wrap.innerHTML =
    '<section id="formulario-panel" role="region" aria-labelledby="formulario-title">' +
      '<div class="formulario-header"><h2 class="formulario-title" id="formulario-title">Formulário</h2>' +
      '<div class="formulario-actions">' +
        '<button type="button" class="formulario-btn" id="formulario-min" aria-label="Minimizar formulário" aria-expanded="true" aria-controls="formulario-panel">&minus;</button>' +
        '<button type="button" class="formulario-btn" id="formulario-close" aria-label="Fechar formulário">&times;</button>' +
      '</div></div>' +
      '<div class="formulario-body"><div class="formulario-grid">' + cells + '</div></div>' +
    '</section>' +
    '<button type="button" id="formulario-fab" aria-label="Abrir formulário" aria-expanded="false" aria-controls="formulario-panel" hidden>Formulário</button>';

  function init() {
    var panel = wrap.firstChild, fab = wrap.lastChild;
    document.body.appendChild(panel);
    document.body.appendChild(fab);
    function open() { panel.hidden = false; fab.hidden = true; fab.setAttribute('aria-expanded', 'true'); }
    function collapse(focusFab) {
      panel.hidden = true; fab.hidden = false; fab.setAttribute('aria-expanded', 'false');
      if (focusFab) fab.focus();
    }
    document.getElementById('formulario-min').addEventListener('click', function () { collapse(true); });
    document.getElementById('formulario-close').addEventListener('click', function () { collapse(true); });
    fab.addEventListener('click', function () { open(); document.getElementById('formulario-min').focus(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) collapse(true);
    });
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
