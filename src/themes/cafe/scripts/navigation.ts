export function initCafeNavigation() {
  const header = document.querySelector<HTMLElement>('.cafe-header');
  const nav = header?.querySelector<HTMLElement>('.cafe-nav');
  const progress = header?.querySelector<HTMLElement>('.cafe-progress');
  if (!header || !nav || !progress) return;

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const root = document.documentElement;
  let current = -1;
  let navWidth = 0;
  let frame = 0;

  const update = () => {
    frame = 0;
    const height = header.offsetHeight;
    const range = root.scrollHeight - root.clientHeight;
    const fraction = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
    const marker = height + (root.clientHeight - height) * .25;
    let active = 0;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= marker) active = index;
    });
    // On tall screens, several anchors can share the same final scroll position.
    if (range > 0 && scrollY >= range - 1) {
      const target = sections.findIndex(section =>
        section && '#' + section.id === location.hash && section.getBoundingClientRect().top >= height - 1
      );
      active = target >= 0 ? target : links.length - 1;
    }
    progress.style.transform = `scaleX(${fraction})`;
    if (current === active && navWidth === nav.clientWidth) return;
    navWidth = nav.clientWidth;
    const link = links[active];
    if (current !== active) {
      links[current]?.removeAttribute('aria-current');
      current = active;
      link.setAttribute('aria-current', 'location');
    }
    if (nav.scrollWidth > navWidth) {
      nav.scrollLeft = link.offsetLeft - (navWidth - link.offsetWidth) / 2;
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const resize = new ResizeObserver(() => {
    root.style.setProperty('--cafe-header-height', `${header.offsetHeight}px`);
    schedule();
  });
  resize.observe(header);
  resize.observe(nav);
  resize.observe(document.body);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('pageshow', schedule);
  update();
}
