(() => {
  const root = document.querySelector('#weave'),
    q = (s) => root.querySelector(s),
    grid = q('#grid'),
    n = 6;
  let state = Array.from({ length: 36 }, (_, i) => (Math.floor(i / n) + (i % n)) % 2 === 0),
    history = [];
  const cells = state.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.addEventListener('click', () => {
      history.push([...state]);
      state[i] = !state[i];
      render();
    });
    grid.append(b);
    return b;
  });
  function render() {
    const w = q('#warp').value,
      f = q('#weft').value;
    grid.style.setProperty('--warp', w);
    grid.style.setProperty('--weft', f);
    cells.forEach((b, i) => {
      b.dataset.top = state[i] ? 'warp' : 'weft';
      b.setAttribute(
        'aria-label',
        'Crossing row ' +
          (Math.floor(i / n) + 1) +
          ' column ' +
          ((i % n) + 1) +
          ': ' +
          b.dataset.top +
          ' on top'
      );
      b.setAttribute('aria-pressed', String(state[i]));
    });
    const count = state.filter(Boolean).length;
    q('#count').textContent = count + ' WARP / ' + (36 - count) + ' WEFT';
    q('#speech').textContent = '“' + count + ' warp threads cross above.”';
    q('#undo').disabled = !history.length;
    q('#status').textContent = 'Digital draft ready.';
  }
  function preset(fn) {
    history.push([...state]);
    state = state.map((_, i) => fn(Math.floor(i / n), i % n));
    render();
  }
  q('#checker').addEventListener('click', () => preset((r, c) => (r + c) % 2 === 0));
  q('#twill').addEventListener('click', () => preset((r, c) => (r + c) % 3 !== 0));
  q('#undo').addEventListener('click', () => {
    state = history.pop();
    render();
  });
  ['warp', 'weft'].forEach((id) => q('#' + id).addEventListener('input', render));
  q('#export').addEventListener('click', () => {
    const w = q('#warp').value,
      f = q('#weft').value,
      r = (x, y, width, height, color) =>
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        width +
        '" height="' +
        height +
        '" fill="' +
        color +
        '"/>',
      svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#eadcbc"/>' +
        state
          .map((top, i) => {
            const x = (i % n) * 50,
              y = Math.floor(i / n) * 50,
              v = r(x + 11, y, 28, 50, w),
              h = r(x, y + 11, 50, 28, f);
            return (
              '<g data-top="' + (top ? 'warp' : 'weft') + '">' + (top ? h + v : v + h) + '</g>'
            );
          })
          .join('') +
        '</svg>';
    const u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })),
      a = document.createElement('a');
    a.href = u;
    a.download = 'atelier-thread-draft.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Woven SVG downloaded.';
  });
  render();
})();
