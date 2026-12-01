'use strict';

function mountHero(hero) {
  const videos = [...hero.querySelectorAll('video')];
  const toggle = hero.querySelector('.hero-toggle');
  const label = hero.querySelector('.hero-category');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !motion.matches;
  let visible = true;
  let index = 0;
  let switching = false;
  let generation = 0;
  let timer;

  function load(i) {
    const video = videos[i];
    if (!video.getAttribute('src')) {
      video.preload = 'auto';
      video.src = video.dataset.src;
      video.load();
    }
    return video;
  }
  const active = () => enabled && visible && !document.hidden;
  const canAdvance = () => (index + 1) % videos.length;
  function schedule() {
    clearTimeout(timer);
    if (active()) timer = setTimeout(advance, 9000);
  }
  async function advance() {
    if (!active() || switching) return;
    clearTimeout(timer);
    const next = canAdvance();
    const video = load(next);
    const run = generation;
    switching = true;
    try {
      if (video.ended) video.currentTime = 0;
      await video.play();
      // Keep the old frame visible until the incoming stream has decoded a frame.
      if (video.requestVideoFrameCallback) {
        await new Promise(resolve => video.requestVideoFrameCallback(resolve));
      }
      if (run !== generation || !active()) return;
      const previous = videos[index];
      video.classList.add('on-air');
      previous.classList.remove('on-air');
      index = next;
      label.textContent = video.dataset.label;
      setTimeout(() => { if (previous !== videos[index]) previous.pause(); }, 450);
      load(canAdvance());
    } catch {
      // A stalled stream leaves the current one on screen. Retry the handoff.
    } finally {
      if (run === generation) { switching = false; schedule(); }
    }
  }
  async function update() {
    const run = ++generation;
    clearTimeout(timer);
    switching = false;
    toggle.textContent = enabled ? 'Pause background' : 'Play background';
    toggle.setAttribute('aria-pressed', String(enabled));
    videos.forEach((video,i) => { if (!active() || i !== index) video.pause(); });
    if (!active()) return;
    try {
      await load(index).play();
      if (run !== generation) return;
      load(canAdvance());
      schedule();
    } catch {
      if (run === generation) { enabled = false; update(); }
    }
  }
  toggle.addEventListener('click', () => { enabled = !enabled; update(); });
  videos.forEach((video,i) => video.addEventListener('ended', () => { if (i === index) advance(); }));
  motion.addEventListener('change', () => { enabled = !motion.matches; update(); });
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => {
    if (visible !== entry.isIntersecting) { visible = entry.isIntersecting; update(); }
  }).observe(hero);
  update();
}

function mountGallery(gallery, clips, needsBlob) {
  const video = gallery.querySelector('video');
  const list = gallery.querySelector('.clip-list');
  const caption = gallery.querySelector('figcaption');
  const previous = gallery.querySelector('.previous');
  const next = gallery.querySelector('.next');
  let selected = 0;
  let objectUrl = '';
  let inView = true;
  let request;
  let intent = 0;
  const buttons = clips.map((clip, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'clip-choice';
    const image = new Image();
    image.alt = '';
    image.src = clip.poster;
    image.loading = 'lazy';
    button.setAttribute('aria-label', clip.label);
    button.append(image);
    button.addEventListener('click', () => select(i,true));
    list.append(button);
    return button;
  });

  function select(i, play) {
    intent++;
    request?.abort();
    request = null;
    selected = (i + clips.length) % clips.length;
    const clip = clips[selected];
    video.pause();
    video.poster = clip.poster;
    video.src = clip.src;
    video.dataset.clip = clip.id;
    video.setAttribute('aria-label', clip.label);
    if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = ''; }
    video.load();
    buttons.forEach((button,j) => button.setAttribute('aria-pressed', String(j === selected)));
    gallery.querySelector('.clip-count').textContent = (selected+1)+' / '+clips.length;
    caption.textContent = clip.caption;
    const button = buttons[selected];
    list.scrollLeft += button.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth-button.offsetWidth)/2;
    if (play) video.play().catch(() => {});
  }

  // Python's loopback preview lacks HTTP range support. Enable native seeking
  // on the one clip the reader opened without prefetching the rest of a deck.
  video.addEventListener('playing', async () => {
    const token = intent;
    if (!await needsBlob || token !== intent || objectUrl || request) return;
    request = new AbortController();
    try {
      const response = await fetch(clips[selected].src,{signal:request.signal});
      if (!response.ok) return;
      const blob = await response.blob();
      if (token !== intent) return;
      objectUrl = URL.createObjectURL(blob);
      const at = video.currentTime;
      const resume = !video.paused && !video.ended;
      video.addEventListener('loadedmetadata', () => {
        if (token !== intent) return;
        video.currentTime = at;
        if (resume && inView && !document.hidden) video.play().catch(() => {});
      },{once:true});
      video.src = objectUrl;
      video.load();
    } catch { /* The network URL remains playable when the optional copy fails. */ }
  });
  previous.addEventListener('click', () => select(selected-1,true));
  next.addEventListener('click', () => select(selected+1,true));
  list.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    select(selected+(event.key==='ArrowRight'?1:-1),true);
    buttons[selected].focus({preventScroll:true});
  });
  video.addEventListener('play', () => {
    document.querySelectorAll('.demo-gallery video').forEach(other => {if(other !== video) other.pause();});
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (!inView) video.pause();
  }).observe(video);
  document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
  select(Number(gallery.dataset.initial || 0),false);
}

const needsBlob = fetch(location.href.split('#')[0],{method:'HEAD'}).then(r =>
  /SimpleHTTP/i.test(r.headers.get('server') || '') && r.headers.get('accept-ranges') !== 'bytes').catch(() => false);
mountHero(document.querySelector('.hero'));
const clips = JSON.parse(document.querySelector('#clip-catalog').textContent);
for (const gallery of document.querySelectorAll('.demo-gallery')) {
  mountGallery(gallery, clips[gallery.dataset.pillar], needsBlob);
}
