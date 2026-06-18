/* ── Nav scroll ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 30);
});

/* ── Animated counters ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}
new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); e.target && statsObs.unobserve(e.target); } });
}, { threshold: 0.5 });
const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); statsObs.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-item__num[data-target]').forEach(el => statsObs.observe(el));

/* ── Tipo button active ── */
document.querySelectorAll('.tipo-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tipo-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* ── Image upload ── */
const fotoInput = document.getElementById('fotoInput');
const uploadPreview = document.getElementById('uploadPreview');
const uploadZone = document.getElementById('uploadZone');
if (uploadZone) {
  uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.style.borderColor='var(--purple)'; });
  uploadZone.addEventListener('dragleave', () => { uploadZone.style.borderColor=''; });
  uploadZone.addEventListener('drop', e => { e.preventDefault(); uploadZone.style.borderColor=''; handleFiles(e.dataTransfer.files); });
}
fotoInput?.addEventListener('change', () => handleFiles(fotoInput.files));
function handleFiles(files) {
  if (!uploadPreview) return;
  uploadPreview.innerHTML = '';
  Array.from(files).slice(0,5).forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result; img.alt = file.name;
      uploadPreview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

/* ── Form submit ── */
document.getElementById('reportForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const tipo = document.querySelector('input[name="tipo"]:checked')?.value || 'perdida';
  const sql = `-- Entidad: usuario
INSERT INTO usuario (nombre_usuario, correo, telefono, id_rol)
VALUES ('${esc(data.get('nombre_usuario'))}', '${esc(data.get('correo'))}', '${esc(data.get('telefono'))}', 3);

-- Entidad: mascota
INSERT INTO mascota (especie, nombre, raza, color, tamano)
VALUES ('${esc(data.get('especie'))}', '${esc(data.get('nombre_mascota'))}', '${esc(data.get('raza'))}', '${esc(data.get('color'))}', '${esc(data.get('tamano'))}');

-- Entidad: publicacion
INSERT INTO publicacion (id_usuario, id_mascota, tipo_estado, ubicacion, fecha_publicacion)
VALUES (LASTVAL(), LASTVAL(), '${esc(tipo)}', '${esc(data.get('ciudad'))} - ${esc(data.get('zona'))}', '${esc(data.get('fecha_publicacion'))}');

-- Entidad: imagen (vector_yolo generado por YOLOv8)
INSERT INTO imagen (id_publicacion, url_imagen, vector_yolo, fecha_subida)
VALUES (LASTVAL(), '/uploads/img_pending.jpg', NULL, NOW());`;
  document.getElementById('sqlOutput').textContent = sql;
  e.target.style.display = 'none';
  const msg = document.getElementById('successMsg');
  msg.hidden = false;
  msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
function esc(s) { return String(s||'NULL').replace(/'/g,"''"); }
window.resetForm = function() {
  const f = document.getElementById('reportForm');
  if(f) { f.reset(); f.style.display=''; }
  const m = document.getElementById('successMsg');
  if(m) m.hidden = true;
  if(uploadPreview) uploadPreview.innerHTML='';
};

/* ── Toggle password visibility ── */
function togglePw(id, btn) {
  const inp = document.getElementById(id);
  if (!inp) return;
  const isPass = inp.type === 'password';
  inp.type = isPass ? 'text' : 'password';
  btn.innerHTML = isPass ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
}

/* ── Switch between modals ── */
function switchModal(from, to) {
  const fromEl = document.getElementById(from);
  const toEl   = document.getElementById(to);
  if (!fromEl || !toEl) return;
  const fromInstance = bootstrap.Modal.getInstance(fromEl);
  fromEl.addEventListener('hidden.bs.modal', () => {
    new bootstrap.Modal(toEl).show();
  }, { once: true });
  fromInstance?.hide();
}
function switchToForgot() {
  switchModal('loginModal', 'forgotModal');
}

/* ── Scroll reveal cards ── */
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.step-card, .module-card, .role-card, .about-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .45s ease, transform .45s ease';
  revObs.observe(el);
});