(() => {
  const root = document.querySelector('#glaze'),
    q = (s) => root.querySelector(s),
    rgb = (h) => h.match(/[a-f\d]{2}/gi).map((x) => parseInt(x, 16)),
    hex = (a) => '#' + a.map((x) => x.toString(16).padStart(2, '0')).join('');
  function render() {
    const a = q('#a').value,
      b = q('#b').value,
      t = Number(q('#mix').value) / 100,
      ar = rgb(a),
      br = rgb(b),
      m = ar.map((x, i) => Math.round(x * (1 - t) + br[i] * t)),
      h = hex(m);
    q('#tile').style.backgroundColor = h;
    q('#tile').dataset.color = h;
    q('#base-tile').style.backgroundColor = a;
    q('#tint-tile').style.backgroundColor = b;
    q('#hex').textContent = h.toUpperCase();
    q('#mix-out').textContent = Math.round(t * 100) + '%';
    q('#channel-a').textContent = 'A / RGB ' + ar.join(', ');
    q('#channel-b').textContent = 'B / RGB ' + br.join(', ');
    q('#channel-mix').textContent = 'MIX / RGB ' + m.join(', ');
    q('#speech').textContent = '“A new sample: ' + h.toUpperCase() + '.”';
    q('#status').textContent = 'Digital sample ready.';
    return { a, b, h };
  }
  ['a', 'b', 'mix'].forEach((id) => q('#' + id).addEventListener('input', render));
  q('#swap').addEventListener('click', () => {
    const a = q('#a').value;
    q('#a').value = q('#b').value;
    q('#b').value = a;
    q('#mix').value = 100 - Number(q('#mix').value);
    render();
  });
  q('#reset').addEventListener('click', () => {
    q('#a').value = '#b86b51';
    q('#b').value = '#607c57';
    q('#mix').value = 50;
    render();
  });
  q('#export').addEventListener('click', () => {
    const { a, b, h } = render(),
      data =
        ':root {\n  --glaze-a: ' + a + ';\n  --glaze-b: ' + b + ';\n  --glaze-mix: ' + h + ';\n}\n',
      u = URL.createObjectURL(new Blob([data], { type: 'text/css' })),
      link = document.createElement('a');
    link.href = u;
    link.download = 'atelier-glaze.css';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'CSS palette downloaded.';
  });
  render();
})();
