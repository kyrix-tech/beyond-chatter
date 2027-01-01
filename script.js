const episodes = {
  '018': {
    title: 'The courage to begin again',
    description: 'What happens when the plan you made no longer fits the person you’ve become?',
    guest: 'MAYA OKAFOR',
    duration: '42:18',
    cover: 'THE\nTURNING\nPOINT',
  },
  '017': {
    title: 'Making room for the unknown',
    description: 'Artist Kemi Adebayo on leaving space for what you can’t plan.',
    guest: 'KEMI ADEBAYO',
    duration: '36:09',
    cover: 'ROOM FOR\nTHE\nUNKNOWN',
  },
  '016': {
    title: 'The beautiful mess of starting',
    description: 'Two founders get real about the parts of building nobody puts in the pitch deck.',
    guest: 'TOLA & JAY',
    duration: '51:24',
    cover: 'THE\nFIRST\nSTEP',
  },
  '015': {
    title: 'Who are we when no one’s watching?',
    description: 'A conversation about private rituals, public selves, and being a person online.',
    guest: 'NNEKA EZE',
    duration: '44:02',
    cover: 'THE\nPRIVATE\nSELF',
  },
};

const bars = document.querySelector('.waveform');
if (bars) {
  const heights = [5, 8, 12, 18, 24, 14, 9, 20, 27, 15, 7, 11, 22, 16, 26, 12, 8, 18, 25, 10, 6, 14, 21, 28, 16, 9, 19, 25, 11, 7, 15, 24];
  for (let i = 0; i < 62; i++) {
    const bar = document.createElement('i');
    bar.style.setProperty('--h', `${heights[(i * 7 + (i % 5)) % heights.length]}px`);
    bars.append(bar);
  }
}

const play = document.querySelector('.play-button');
const mini = document.querySelector('.mini-player');
const seek = document.querySelector('.seek');
const status = document.querySelector('.player-status');
const title = document.querySelector('#episode-title');
const desc = document.querySelector('#episode-desc');
const miniTitle = document.querySelector('.mini-title');
let playing = false;
let elapsed = 0;
let episodeDuration = 42 * 60 + 18;
let timer;

function setPlaying(next) {
  if (!play || !seek || !status || !mini) return;
  playing = next;
  play.querySelector('.play-icon').textContent = playing ? 'Ⅱ' : '▶';
  play.setAttribute('aria-label', playing ? 'Pause episode preview' : 'Play episode preview');
  status.textContent = playing ? 'PREVIEW PLAYING · AUDIO NOT CONNECTED' : (elapsed ? 'PREVIEW PAUSED' : 'READY WHEN YOU ARE');
  mini.classList.toggle('visible', playing || elapsed > 0);
  mini.querySelector('button').textContent = playing ? 'Ⅱ' : '▶';
  document.querySelectorAll('.waveform i').forEach((bar, i) => {
    bar.style.opacity = playing && i < Number(seek.value) * .62 ? '1' : '.55';
    bar.style.animation = playing ? `pulse ${.35 + (i % 5) * .08}s ease-in-out infinite alternate` : 'none';
  });
  clearInterval(timer);
  if (playing) timer = setInterval(() => {
    elapsed = Math.min(episodeDuration, elapsed + 1);
    seek.value = Math.round(elapsed / episodeDuration * 100);
    document.querySelector('.current-time').textContent = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
    document.querySelectorAll('.waveform i').forEach((bar, i) => bar.style.opacity = i < Number(seek.value) * .62 ? '1' : '.55');
    if (elapsed >= episodeDuration) setPlaying(false);
  }, 1000);
}

function selectEpisode(number) {
  const episode = episodes[number];
  if (!episode || !title || !desc || !seek) return;
  clearInterval(timer);
  playing = false;
  elapsed = 0;
  episodeDuration = episode.duration.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  title.textContent = episode.title;
  desc.textContent = episode.description;
  if (miniTitle) miniTitle.textContent = episode.title;
  document.querySelector('.player-top span').textContent = `BEYOND CHATTER / EP. ${number}`;
  document.querySelector('.player-guest').textContent = `WITH ${episode.guest} · ${episode.duration.split(':')[0]} MIN`;
  document.querySelector('.player-episode-number').textContent = number.slice(-2);
  document.querySelector('.episode-art small').innerHTML = episode.cover.replaceAll('\n', '<br>');
  document.querySelector('.duration-label').textContent = episode.duration;
  document.querySelector('.current-time').textContent = '00:00';
  seek.value = 0;
  setPlaying(false);
}

if (play && mini && seek) {
  const requestedEpisode = new URLSearchParams(window.location.search).get('episode');
  if (requestedEpisode && episodes[requestedEpisode]) selectEpisode(requestedEpisode);
  play.addEventListener('click', () => setPlaying(!playing));
  mini.querySelector('button').addEventListener('click', () => setPlaying(!playing));
  seek.addEventListener('input', () => {
    elapsed = Math.round(Number(seek.value) / 100 * episodeDuration);
    document.querySelector('.current-time').textContent = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
    document.querySelectorAll('.waveform i').forEach((bar, i) => bar.style.opacity = i < Number(seek.value) * .62 ? '1' : '.55');
  });
}

const form = document.querySelector('.subscribe-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const email = document.querySelector('#email');
    const message = document.querySelector('.form-message');
    if (!email.checkValidity()) { email.reportValidity(); return; }
    message.textContent = 'You’re on the list. See you in the in-between.';
    email.value = '';
  });
}

const menu = document.querySelector('.menu-toggle');
if (menu) {
  menu.addEventListener('click', () => {
    const nav = document.querySelector('.topbar nav');
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.querySelectorAll('.topbar nav a').forEach(link => link.addEventListener('click', () => {
    document.querySelector('.topbar nav').classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
  }));
}

const revealItems = document.querySelectorAll('main .section-label, main .listen-heading, main .player-card, main .platform-row, main .episodes-header, main .episode-tile, main .manifesto-stamp, main .manifesto h1, main .manifesto h2, main .manifesto-copy, main .manifesto .pill-button, main .home-latest-copy, main .home-feature-card, main .home-links, main .principle-grid article, main .notes-layout, main .note-prompt, main .guest-strip, main .listen-after');
revealItems.forEach((item, index) => {
  item.classList.add('reveal');
  if (item.classList.contains('episode-tile')) item.style.setProperty('--reveal-delay', `${index % 3 * 100}ms`);
});
document.body.classList.add('motion-ready');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

const style = document.createElement('style');
style.textContent = '@keyframes pulse{to{transform:scaleY(.55);opacity:.65}}';
document.head.append(style);
