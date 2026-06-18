window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 30);
});

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById(btn.dataset.tab);
    if (panel) { panel.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });
});

document.querySelectorAll('.etab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.etab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.entity-panel').forEach(p => p.hidden = true);
    btn.classList.add('active');
    const panel = document.getElementById('ent-' + btn.dataset.entity);
    if (panel) panel.hidden = false;
  });
});

const revObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.07 });

document.querySelectorAll('.doc-section').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity .4s ease, transform .4s ease';
  revObs.observe(el);
});