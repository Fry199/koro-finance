const nav = document.getElementById('mainNav');
document.getElementById('menuButton').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('projectForm');
const grid = document.getElementById('projectGrid');
const empty = document.getElementById('emptyProjects');
const note = document.getElementById('formNote');
const STORAGE_KEY = 'koro-finance-demo-projects';

function loadProjects() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch (_) { return []; }
}
function renderProjects() {
  const items = loadProjects();
  empty.hidden = items.length !== 0;
  items.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    const visual = document.createElement('div');
    visual.className = 'project-visual visual-' + ['one','two','three'][i % 3];
    visual.textContent = 'NOUVEAU PROJET';
    const body = document.createElement('div'); body.className = 'project-body';
    const category = document.createElement('span'); category.className = 'category'; category.textContent = p.pole;
    const title = document.createElement('h3'); title.textContent = p.name;
    const desc = document.createElement('p'); desc.textContent = p.description;
    const owner = document.createElement('small'); owner.textContent = 'Porteur : ' + p.owner;
    owner.style.color = '#7a8582'; owner.style.fontSize = '10px';
    body.append(category, title, desc, owner); card.append(visual, body); grid.append(card);
  });
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const projects = loadProjects();
  projects.unshift(data);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    grid.querySelectorAll('.user-project').forEach(el => el.remove());
    // Re-render user entries without touching the three illustrative cards.
    const card = document.createElement('article'); card.className = 'project-card user-project';
    const visual = document.createElement('div'); visual.className = 'project-visual visual-one'; visual.textContent = 'NOUVEAU PROJET';
    const body = document.createElement('div'); body.className = 'project-body';
    const cat = document.createElement('span'); cat.className = 'category'; cat.textContent = data.pole;
    const title = document.createElement('h3'); title.textContent = data.name;
    const desc = document.createElement('p'); desc.textContent = data.description;
    const owner = document.createElement('small'); owner.textContent = 'Porteur : ' + data.owner; owner.style.fontSize='10px';
    body.append(cat,title,desc,owner); card.append(visual,body); grid.prepend(card);
    note.textContent = 'Présentation enregistrée sur cet iPhone uniquement. Elle n’a pas été transmise.';
    form.reset();
  } catch (_) {
    note.textContent = 'Le navigateur ne permet pas l’enregistrement local sur cet appareil.';
  }
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}
