'use strict';

const gallery = document.querySelector('#gallery');
const categoryButtons = [...gallery.querySelectorAll('[data-category]')];
const caseList = document.querySelector('#gallery-cases');
const panelLabels = {
  source: 'Source',
  mask: 'Mask',
  generated: 'Generated',
};

function renderPanel(key, panel) {
  const figure = document.createElement('figure');
  const link = document.createElement('a');
  const image = document.createElement('img');
  const label = document.createElement('figcaption');

  label.textContent = panelLabels[key];
  link.href = panel.src;
  link.setAttribute('aria-label', `Open full-size image: ${panelLabels[key]}`);
  image.src = panel.src;
  image.width = panel.width;
  image.height = panel.height;
  image.alt = panelLabels[key];
  link.append(image);
  figure.append(link, label);
  return figure;
}

function renderCase(example) {
  const section = document.createElement('section');
  const prompt = document.createElement('p');
  const quote = document.createElement('q');
  const grid = document.createElement('div');

  section.className = 'gallery-example';
  section.setAttribute('aria-labelledby', `prompt-${example.id}`);
  prompt.className = 'gallery-prompt';
  prompt.id = `prompt-${example.id}`;
  quote.textContent = example.prompt;
  prompt.append(quote);

  grid.className = 'gallery-panels';
  grid.append(...Object.keys(panelLabels).map(key => renderPanel(key, example.panels[key])));

  section.append(prompt, grid);
  return section;
}

function selectCategory(category) {
  for (const button of categoryButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
  const examples = window.LiveMGTGallery.filter(example => example.category === category);
  caseList.replaceChildren(...examples.map(renderCase));
}

for (const button of categoryButtons) {
  button.addEventListener('click', () => selectCategory(button.dataset.category));
}
selectCategory(categoryButtons[0].dataset.category);
gallery.hidden = false;

for (const video of document.querySelectorAll('.demo-section video[poster]')) {
  const button = document.createElement('button');
  const thumbnail = document.createElement('img');
  const icon = document.createElement('span');

  button.type = 'button';
  button.className = 'video-poster';
  button.setAttribute('aria-label', `Play ${video.getAttribute('aria-label')}`);
  thumbnail.src = video.poster;
  thumbnail.width = 1280;
  thumbnail.height = 720;
  thumbnail.alt = '';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '▶';
  button.append(thumbnail, icon);

  video.hidden = true;
  video.before(button);
  button.addEventListener('click', () => {
    button.hidden = true;
    video.hidden = false;
    video.focus();
    // Native controls remain available if the browser declines scripted playback.
    video.play().catch(() => {});
  });
}
