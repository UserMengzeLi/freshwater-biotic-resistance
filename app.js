const select = selector => document.querySelector(selector);
const dialog = select('dialog');
const paper = select('#paper');
const fields = {
  hypothesis: 'Hypothesis',
  operationalization: 'Operationalization',
  context: 'Context',
  evidence: 'Evidence'
};
let activeMode = 'outcomes';
let countAll = false;

function source(study, passage) {
  const page = passage.page ? '#page=' + passage.page : '';
  return `<a href="${study.url}${page}" target="_blank" rel="noopener">${passage.ref}&nbsp;↗</a>`;
}

// Gu's original axis includes tilapia. Relabelling does not change the observations.
function axisNote() {
  return countAll ? 'Each total includes Nile tilapia.' : 'Zero natives means tilapia alone.';
}

function figure(study) {
  if (study.id === 'gu') {
    const bars = study.growth.map((value, nativeCount) => `
      <div>
        <b style="height:${value * 70}px"><span>${value.toFixed(2)}</span></b>
        <span class="tick">${nativeCount + Number(countAll)}</span>
      </div>`).join('');
    return `
      <h3>Mean relative growth by richness treatment (g/g)</h3>
      <div class="plot">${bars}</div>
      <div class="axis">
        <button data-count="native" aria-pressed="${!countAll}">Native species</button>
        <button data-count="all" aria-pressed="${countAll}">All species</button>
      </div>
      <p id="unit" role="status">${axisNote()}</p>`;
  }
  if (study.id === 'lennon') {
    return `
      <h3>What predicts presence?</h3>
      ${study.tests.map(test => `
        <div class="pair"><b>${test.factor}</b>${test.result} (p = ${test.p})</div>
      `).join('')}
      <p>These tests address presence or absence. Neither p-value measures effect size.</p>`;
  }
  return `
    <h3>Two possible histories</h3>
    ${study.histories.map(history => `
      <div class="pair"><b>${history.label}</b>${history.sequence}</div>
    `).join('')}
    <p>Hypothetical sequences. Both fit the observed snapshot.</p>`;
}

function inspect(id) {
  const study = studies.find(item => item.id === id);
  const title = id === 'gu' ? study.title : `<i>${study.title}</i>`;
  const tabs = studies.map(item => `
    <button data-study="${item.id}" aria-pressed="${item.id === id}">${item.author.split(' ')[0]}</button>
  `).join('');
  const paragraphs = Object.entries(fields).map(([field, label]) => `
    <p data-field="${field}"><b>${label}</b> ${study[field].body} ${source(study, study[field])}</p>
  `).join('');

  paper.innerHTML = `
    <div class="paperhead">
      <h2 id="study-name">${title} <small>${study.author} · ${study.year}</small></h2>
      <div>${tabs}</div>
    </div>
    <div class="detail">
      <div>
        <figure>
          ${figure(study)}
          ${source(study, study.evidence)}
          ${study.figure ? '<br>' + source(study, study.figure) : ''}
        </figure>
        <p><b>Authors’ interpretation</b> ${study.authors.body} ${source(study, study.authors)}</p>
        <p><b>Expert annotation</b>
          <a href="https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Biotic_resistance.xlsx">Workbook ↗</a>
          · Row ${study.row}
        </p>
        ${id === 'gu' ? '<a target="_blank" rel="noopener" href="https://doi.org/10.1051/kmae/2014018">Article DOI ↗</a>' : ''}
      </div>
      <div>
        ${paragraphs}
        <p><b>Interpretation of the evidence</b> ${study.reading}</p>
      </div>
    </div>`;

  // Keep the comparison question when switching papers inside the dialog.
  const field = study.views[activeMode].field;
  const target = paper.querySelector(`[data-field="${field}"]`);
  target.classList.add('locator');
  if (dialog.open) {
    paper.querySelector('[aria-pressed="true"][data-study]').focus({ preventScroll: true });
  } else {
    dialog.showModal();
  }
  dialog.scrollTop = 0;
  if (target.getBoundingClientRect().bottom > dialog.getBoundingClientRect().bottom - 14) {
    dialog.scrollTop = target.getBoundingClientRect().top - select('.paperhead').getBoundingClientRect().bottom - 12;
  }
}

paper.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.study) inspect(button.dataset.study);
  if (!button.dataset.count) return;
  countAll = button.dataset.count === 'all';
  paper.querySelectorAll('.tick').forEach((tick, index) => {
    tick.textContent = index + Number(countAll);
  });
  paper.querySelectorAll('[data-count]').forEach(item => {
    item.setAttribute('aria-pressed', item === button);
  });
  select('#unit').textContent = axisNote();
});

// A group's endpoint is the average of its members' positions on a 600-unit canvas.
function layout(mode) {
  const groups = new Map();
  studies.forEach((study, index) => {
    const group = study.views[mode].group;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push((index + 0.5) * 600 / studies.length);
  });
  const centers = new Map();
  for (const [group, positions] of groups) {
    centers.set(group, positions.reduce((sum, x) => sum + x, 0) / positions.length);
  }
  return centers;
}

function show(mode) {
  activeMode = mode;
  document.body.dataset.mode = mode;
  document.querySelectorAll('nav button').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.mode === mode);
  });
  const { question, groups } = modes[mode];
  const centers = layout(mode);
  select('#question').textContent = question;
  select('.ends').innerHTML = [...centers].map(([group, position]) => {
    const [title, description] = groups[group];
    return `<div style="--at:${position / 6}%">${title}<small>${description}</small></div>`;
  }).join('');

  const paths = document.querySelectorAll('.river path');
  studies.forEach((study, index) => {
    const { lead, claim, group } = study.views[mode];
    const article = select('#' + study.id);
    article.querySelector('span').textContent = lead + ' ';
    const button = article.querySelector('button');
    button.textContent = claim + '.';
    button.setAttribute('aria-label', `${claim}. ${groups[group][0]}. View ${study.author} evidence`);
    const start = (index + 0.5) * 600 / studies.length;
    const end = centers.get(group);
    paths[index].setAttribute('d', `M${start} 0 C${start} 54 ${end} 46 ${end} 100`);
  });
}

select('.habitats').innerHTML = studies.map(study => `
  <article id="${study.id}">
    <div class="byline">${study.author} · ${study.year}</div>
    <svg viewBox="0 0 300 220" aria-hidden="true">${scenes[study.id]}</svg>
    <div class="claim">
      <b>${study.title}</b><span></span><button aria-haspopup="dialog"></button>
    </div>
  </article>`).join('');

document.querySelectorAll('nav button').forEach(button => {
  button.onclick = () => show(button.dataset.mode);
});
document.querySelectorAll('article button').forEach(button => {
  button.onclick = () => inspect(button.closest('article').id);
});
show(activeMode);
