(() => {
  const root = document.querySelector('#fold'),
    q = (s) => root.querySelector(s),
    marks = [],
    grid = q('#grid'),
    size = 5;
  const cells = Array.from({ length: size * size }, (_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute(
      'aria-label',
      'Mark row ' + (Math.floor(i / size) + 1) + ' column ' + ((i % size) + 1)
    );
    b.addEventListener('click', () => {
      const index = marks.indexOf(i);
      index < 0 ? marks.push(i) : marks.splice(index, 1);
      render();
    });
    grid.append(b);
    return b;
  });
  function reflect() {
    const axis = q('#axis').value,
      out = new Set();
    marks.forEach((i) => {
      const r = Math.floor(i / size),
        c = i % size;
      out.add(i);
      if (axis === 'vertical' || axis === 'both') out.add(r * size + size - 1 - c);
      if (axis === 'horizontal' || axis === 'both') out.add((size - 1 - r) * size + c);
      if (axis === 'both') out.add((size - 1 - r) * size + size - 1 - c);
    });
    return out;
  }
  function render() {
    const filled = reflect();
    grid.dataset.axis = q('#axis').value;
    grid.style.setProperty('--stamp-ink', q('#ink').value);
    cells.forEach((b, i) => {
      b.dataset.filled = String(filled.has(i));
      b.dataset.original = String(marks.includes(i));
      b.setAttribute('aria-pressed', String(marks.includes(i)));
      b.textContent = marks.includes(i) ? '●' : filled.has(i) ? '·' : '';
    });
    q('#count').textContent = filled.size + ' MARKED / 25';
    q('#speech').textContent =
      '“' + marks.length + ' original marks, ' + filled.size + ' in the unfolded pattern.”';
    q('#status').textContent = 'Digital tile ready.';
    q('#undo').disabled = !marks.length;
    q('#clear').disabled = !marks.length;
    return filled;
  }
  q('#axis').addEventListener('change', render);
  q('#ink').addEventListener('input', render);
  q('#undo').addEventListener('click', () => {
    marks.pop();
    render();
  });
  q('#clear').addEventListener('click', () => {
    marks.length = 0;
    render();
  });
  q('#export').addEventListener('click', () => {
    const filled = reflect(),
      ink = q('#ink').value,
      svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 250"><rect width="250" height="250" fill="#f2e5c5"/>' +
        [...filled]
          .sort((a, b) => a - b)
          .map(
            (i) =>
              '<rect x="' +
              (i % 5) * 50 +
              '" y="' +
              Math.floor(i / 5) * 50 +
              '" width="50" height="50" fill="' +
              ink +
              '"/>'
          )
          .join('') +
        '</svg>';
    const u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })),
      a = document.createElement('a');
    a.href = u;
    a.download = 'atelier-fold-sketch.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Unfolded SVG tile downloaded.';
  });
  render();
})();
