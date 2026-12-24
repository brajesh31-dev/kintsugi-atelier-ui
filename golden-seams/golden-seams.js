(() => {
  const root = document.querySelector('#seams'),
    q = (s) => root.querySelector(s),
    ns = 'http://www.w3.org/2000/svg',
    shapes = [
      ['North', 'M 138 30 L 145 91 L 179 128 L 170 170'],
      ['East', 'M 311 142 L 249 144 L 222 186 L 170 170'],
      ['South', 'M 198 310 L 194 257 L 149 218 L 170 170'],
      ['West', 'M 30 197 L 91 189 L 119 151 L 170 170'],
      ['Inner', 'M 145 91 L 109 111 L 119 151']
    ],
    active = new Set([0, 2]);
  const buttons = shapes.map(([name], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = name + ' seam';
    b.addEventListener('click', () => {
      active.has(i) ? active.delete(i) : active.add(i);
      render();
    });
    q('#choices').append(b);
    return b;
  });
  function render() {
    q('#surface').setAttribute('fill', q('#surface-color').value);
    q('#paths').replaceChildren();
    shapes.forEach(([name, d], i) => {
      const p = document.createElementNS(ns, 'path'),
        on = active.has(i);
      p.setAttribute('d', d);
      p.setAttribute('stroke', on ? '#e6bc65' : '#879680');
      p.setAttribute('stroke-width', on ? '5' : '1.5');
      p.setAttribute('stroke-dasharray', on ? 'none' : '5 7');
      p.dataset.active = String(on);
      p.dataset.seam = name.toLowerCase();
      q('#paths').append(p);
      buttons[i].setAttribute('aria-pressed', String(on));
    });
    q('#count').textContent = active.size + ' / ' + shapes.length + ' SEAMS';
    q('#speech').textContent = '“' + active.size + ' golden lines in the design.”';
    q('#status').textContent = 'Decorative proof ready.';
  }
  q('#surface-color').addEventListener('input', render);
  q('#reset').addEventListener('click', () => {
    active.clear();
    [0, 2].forEach((i) => active.add(i));
    q('#surface-color').value = '#b3c7ab';
    render();
  });
  q('#export').addEventListener('click', () => {
    const card = q('#dish').cloneNode(true);
    card.querySelectorAll('[data-active=false]').forEach((p) => p.remove());
    const u = URL.createObjectURL(
        new Blob([new XMLSerializer().serializeToString(card)], { type: 'image/svg+xml' })
      ),
      a = document.createElement('a');
    a.href = u;
    a.download = 'atelier-golden-lines.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Decorative SVG downloaded.';
  });
  render();
})();
