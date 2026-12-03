export function initPipelineScroll() {
  const root = document.documentElement;
  const cupLiquid = document.getElementById('cup-liquid');
  const cupPct = document.getElementById('cup-pct');
  const nav = document.querySelectorAll<HTMLAnchorElement>('.top-nav [data-nav]');
  const rail = document.querySelectorAll<HTMLAnchorElement>('.rail-node[data-stage]');
  const stages = [...nav].flatMap(link => {
    const id = link.dataset.nav!;
    // The Origin anchor is at the top of the page. Use the hero for its geometry.
    const section = document.getElementById(id === 'stage-origin' ? 'about-barista' : id);
    return section ? [{ id, section }] : [];
  });
  if (!stages.length) return;

  let frame = 0;
  let activeStage: string | undefined;

  function render() {
    frame = 0;
    const { innerHeight, scrollY } = window;
    const maxScroll = root.scrollHeight - innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

    if (cupLiquid && cupPct) {
      const fillHeight = progress * 20.5;
      cupLiquid.setAttribute('y', (28 - fillHeight).toFixed(2));
      cupLiquid.setAttribute('height', fillHeight.toFixed(2));
      cupPct.textContent = `${Math.round(progress * 100)}%`;
    }

    let current = stages[0].id;
    if (maxScroll > 0 && scrollY > 0 && scrollY >= maxScroll - 1) {
      current = stages[stages.length - 1].id;
    } else if (scrollY > 0) {
      const marker = innerHeight * 0.4;
      let nearest = Infinity;
      for (const { id, section } of stages) {
        const { top, height } = section.getBoundingClientRect();
        const distance = Math.abs(top + height * 0.3 - marker);
        if (distance < nearest) {
          nearest = distance;
          current = id;
        }
      }
    }

    if (current === activeStage) return;
    activeStage = current;
    nav.forEach(link => setActive(link, link.dataset.nav === current));
    rail.forEach(link => setActive(link, link.dataset.stage === current));
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  render();
}

function setActive(link: HTMLAnchorElement, active: boolean) {
  link.classList.toggle('is-active', active);
  if (active) link.setAttribute('aria-current', 'location');
  else link.removeAttribute('aria-current');
}
