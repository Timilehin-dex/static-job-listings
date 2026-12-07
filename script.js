const selected = new Set();
const jobs = [...document.querySelectorAll('.job')];
const tags = [...document.querySelectorAll('.tag')];
const bar = document.getElementById('filter-bar');
const list = document.getElementById('filters');
const status = document.getElementById('status');

// All the categories a listing belongs to, lower-cased.
const categories = new Map(jobs.map(job => {
  const { role, level, languages, tools } = job.dataset;
  return [job, new Set(`${role} ${level} ${languages} ${tools}`.split(' ').filter(Boolean))];
}));

function render() {
  // A listing must match every selected filter.
  let count = 0;
  for (const job of jobs) {
    const match = [...selected].every(f => categories.get(job).has(f.toLowerCase()));
    job.hidden = !match;
    if (match) count++;
  }

  list.replaceChildren(...[...selected].map(filter => {
    const item = document.createElement('li');
    item.className = 'chip';
    const label = document.createElement('span');
    label.textContent = filter;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.setAttribute('aria-label', `Remove ${filter} filter`);
    remove.innerHTML = '<img src="./images/icon-remove.svg" alt="">';
    remove.addEventListener('click', () => {
      selected.delete(filter);
      render();
      (list.querySelector('button') || tags.find(t => t.dataset.filter === filter && !t.closest('.job').hidden))?.focus();
    });
    item.append(label, remove);
    return item;
  }));

  bar.hidden = selected.size === 0;
  tags.forEach(t => t.setAttribute('aria-pressed', selected.has(t.dataset.filter)));
  status.textContent = `${count} of ${jobs.length} jobs shown`;
}

document.getElementById('jobs').addEventListener('click', event => {
  const tag = event.target.closest('.tag');
  if (!tag) return;
  selected.add(tag.dataset.filter);
  render();
});

document.getElementById('clear').addEventListener('click', () => {
  selected.clear();
  render();
  tags[0].focus();
});
