(() => {
  const root = document.querySelector('#print'),
    q = (s) => root.querySelector(s),
    ns = 'http://www.w3.org/2000/svg',
    motifs = {
      leaf: 'M -20 18 Q -26 -14 20 -23 Q 27 11 -20 18 Z M -23 23 L 17 -19',
      diamond: 'M 0 -24 L 24 0 0 24 -24 0 Z M 0 -13 L 13 0 0 13 -13 0 Z',
      petal:
        'M 0 0 C -30 -6 -24 -25 0 -19 C 24 -25 30 -6 0 0 C 30 6 24 25 0 19 C -24 25 -30 6 0 0 Z'
    };
  let alternate = false;
  function render() {
    const n = Number(q('#repeat').value),
      size = 360 / n,
      rot = Number(q('#rotation').value),
      ink = q('#ink').value,
      m = q('#motif').value,
      g = q('#motifs');
    g.replaceChildren();
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        const p = document.createElementNS(ns, 'path'),
          angle = rot + (alternate && (r + c) % 2 ? 180 : 0);
        Object.entries({
          d: motifs[m],
          transform:
            'translate(' +
            (c + 0.5) * size +
            ' ' +
            (r + 0.5) * size +
            ') rotate(' +
            angle +
            ') scale(' +
            size / 65 +
            ')',
          stroke: ink,
          'stroke-width': 2.5,
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'data-angle': angle
        }).forEach(([k, v]) => p.setAttribute(k, v));
        g.append(p);
      }
    q('#repeat-out').textContent = n;
    q('#count').textContent = n * n + ' IMPRESSIONS';
    q('#speech').textContent = '“' + n * n + ' impressions from one little block.”';
    q('#alternate').setAttribute('aria-pressed', String(alternate));
    q('#status').textContent = 'Decorative print ready.';
  }
  ['motif', 'rotation'].forEach((id) => q('#' + id).addEventListener('change', render));
  ['ink', 'repeat'].forEach((id) => q('#' + id).addEventListener('input', render));
  q('#alternate').addEventListener('click', () => {
    alternate = !alternate;
    render();
  });
  q('#reset').addEventListener('click', () => {
    q('#motif').value = 'leaf';
    q('#ink').value = '#597654';
    q('#repeat').value = 3;
    q('#rotation').value = 0;
    alternate = false;
    render();
  });
  q('#export').addEventListener('click', () => {
    const u = URL.createObjectURL(
        new Blob([new XMLSerializer().serializeToString(q('#sheet'))], { type: 'image/svg+xml' })
      ),
      a = document.createElement('a');
    a.href = u;
    a.download = 'atelier-block-print.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Repeat SVG downloaded.';
  });
  render();
})();
