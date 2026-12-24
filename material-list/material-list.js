(() => {
  const root = document.querySelector('#ledger'),
    q = (s) => root.querySelector(s);
  let next = 3,
    items = [
      { id: 1, name: 'Example: paper squares', required: 6, ready: 3 },
      { id: 2, name: 'Example: thread spools', required: 3, ready: 3 }
    ],
    removed = [];
  function render(message) {
    q('#items').replaceChildren();
    let total = 0,
      ready = 0;
    items.forEach((item) => {
      total += item.required;
      ready += item.ready;
      const row = document.createElement('article'),
        h = document.createElement('h3'),
        qty = document.createElement('div'),
        label = document.createElement('span'),
        minus = document.createElement('button'),
        plus = document.createElement('button'),
        remove = document.createElement('button');
      row.className = 'item';
      row.dataset.id = item.id;
      row.dataset.ready = String(item.ready === item.required);
      h.textContent = item.name;
      qty.className = 'qty';
      label.textContent = item.ready + ' / ' + item.required;
      minus.type = plus.type = remove.type = 'button';
      minus.textContent = '−';
      plus.textContent = '+';
      remove.textContent = 'Remove';
      remove.dataset.op = 'remove';
      minus.setAttribute('aria-label', 'Decrease ready quantity for ' + item.name);
      plus.setAttribute('aria-label', 'Increase ready quantity for ' + item.name);
      remove.setAttribute('aria-label', 'Remove material ' + item.id);
      minus.disabled = item.ready === 0;
      plus.disabled = item.ready === item.required;
      minus.addEventListener('click', () => {
        item.ready--;
        render('Updated ' + item.name + '.');
      });
      plus.addEventListener('click', () => {
        item.ready++;
        render('Updated ' + item.name + '.');
      });
      remove.addEventListener('click', () => {
        const index = items.findIndex((x) => x.id === item.id);
        removed.push({ item, index });
        items.splice(index, 1);
        render('Removed ' + item.name + '.');
      });
      qty.append(minus, label, plus, remove);
      row.append(h, qty);
      q('#items').append(row);
    });
    q('#count').textContent = ready + ' / ' + total + ' UNITS READY';
    q('#progress').max = Math.max(total, 1);
    q('#progress').value = ready;
    q('#speech').textContent = '“' + ready + ' of ' + total + ' materials ready.”';
    q('#undo').disabled = !removed.length;
    q('#export').disabled = !items.length;
    if (message !== undefined) q('#status').textContent = message;
  }
  q('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = q('#name').value.trim(),
      required = Number(q('#required').value),
      ready = Number(q('#ready').value);
    if (
      !name ||
      !Number.isInteger(required) ||
      !Number.isInteger(ready) ||
      required < 1 ||
      required > 99 ||
      ready < 0 ||
      ready > required
    ) {
      q('#status').textContent = 'Enter a name and ready quantity no larger than required.';
      return;
    }
    items.push({ id: next++, name, required, ready });
    q('#form').reset();
    render('Added ' + name + '.');
  });
  q('#undo').addEventListener('click', () => {
    const { item, index } = removed.pop();
    items.splice(Math.min(index, items.length), 0, item);
    render('Restored ' + item.name + '.');
  });
  q('#export').addEventListener('click', () => {
    const totals = items.reduce(
        (a, x) => ({ required: a.required + x.required, ready: a.ready + x.ready }),
        { required: 0, ready: 0 }
      ),
      u = URL.createObjectURL(
        new Blob([JSON.stringify({ items, totals }, null, 2) + '\n'], { type: 'application/json' })
      ),
      a = document.createElement('a');
    a.href = u;
    a.download = 'atelier-materials.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Project checklist downloaded.';
  });
  render('Add a material or update an example.');
})();
