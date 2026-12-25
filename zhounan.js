'use strict';
const film = document.querySelector('#walk');
const chapters = [...document.querySelectorAll('[data-start]')];
function markChapter() {
  const active = chapters.filter(item => +item.dataset.start <= film.currentTime).pop();
  for (const item of chapters) {
    if (item === active) item.setAttribute('aria-current','true');
    else item.removeAttribute('aria-current');
  }
}
film.addEventListener('timeupdate', markChapter);
for (const item of chapters) item.addEventListener('click', () => {
  film.currentTime = +item.dataset.start;
  film.play().catch(() => film.focus());
});
const views = document.querySelectorAll('[data-view]');
const captions = {
  39: ['花园和平台齐平。','从花园上几级台阶，回到一楼。'],
  42: ['走到尽头，要翻过一段高台。','沿廊一路平走，右侧通往花园。']
};
for (const button of views) button.addEventListener('click', () => {
  const id = button.dataset.view;
  for (const item of views) item.setAttribute('aria-pressed', String(item === button));
  document.querySelectorAll('.pair figure').forEach((figure, i) => {
    const image = figure.querySelector('img');
    image.src = 'assets/zhounan/' + (i ? 'a' : 'b') + id + '.webp';
    image.alt = button.textContent + '，' + captions[id][i];
    figure.querySelector('span').textContent = captions[id][i];
  });
});
