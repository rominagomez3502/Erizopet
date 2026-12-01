document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('overlay');
  const modalLogin = document.getElementById('modalLogin');
  const modalRegister = document.getElementById('modalRegister');
  const main = document.getElementById('main');

  /* ---------- CONFIGURACIÓN ---------- */
  // Se detecta admin por el menú "Operaciones" del navbar_admin.
  // (También puedes forzarlo con <body data-vista="admin">)
  const IS_ADMIN = !!document.querySelector('.top-nav .dropdown-toggle') || document.body.dataset.vista === 'admin';
  const ADMIN = {
    ocultarTodo: true,            // true  = el admin NO ve la info de la tienda, solo su panel de atajos
    ocultarSeccionesNuevas: true  // si ocultarTodo es false: oculta solo Cuidados y Tipos de erizos
  };

  /* =========================================================
     LÓGICA ORIGINAL (sin cambios de comportamiento)
     ========================================================= */

  // Hacer visible todo el contenido
  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.classList.add('is-visible');
  });

  // Contadores del hero
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = current;
    }, 30);
  });

  // Hamburguesa (usa [data-nav-menu] si existe; si no, el menú de enlaces)
  const hamburger = document.querySelector('[data-hamburger]');
  const navMenu = document.querySelector('[data-nav-menu]') || document.querySelector('.nav__links');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', String(open));
    });
  }

  // Modales
  function openModal(name) {
    const modal = name === 'login' ? modalLogin : modalRegister;
    if (!modal) return;
    [modalLogin, modalRegister].forEach(m => { if (m) { m.hidden = true; m.style.display = 'none'; } });

    modal.hidden = false;
    modal.removeAttribute('hidden');
    modal.style.display = 'flex';
    modal.style.position = 'fixed';
    modal.style.inset = '0';
    modal.style.zIndex = '10000';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.background = 'rgba(0,0,0,0.5)';

    if (overlay) {
      overlay.hidden = false;
      overlay.removeAttribute('hidden');
      overlay.style.display = 'block';
      overlay.style.position = 'fixed';
      overlay.style.inset = '0';
      overlay.style.zIndex = '9999';
      overlay.style.background = 'rgba(0,0,0,0.5)';
    }
    document.body.style.overflow = 'hidden';
  }

  function closeModals() {
    [modalLogin, modalRegister].forEach(m => { if (m) { m.hidden = true; m.style.display = 'none'; } });
    if (overlay) { overlay.hidden = true; overlay.style.display = 'none'; }
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.dataset.open);
    });
  });
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', closeModals);
  });
  if (overlay) overlay.addEventListener('click', closeModals);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });

  // Scroll suave en botones [data-scroll]
  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const t = document.querySelector(btn.dataset.scroll);
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* =========================================================
     IMÁGENES: ilustraciones SVG de erizos (siempre cargan)
     Si quieres usar fotos reales, pon aquí la ruta de cada una,
     por ejemplo:  albino: '/static/img/albino.jpg'
     ========================================================= */
  // Carpeta donde puedes poner fotos con el nombre de cada clave (ver lista abajo):
  //   /static/img/home/albino.jpg   (también .webp o .png)
  // Si el archivo no existe, se usa la ilustración.
  const PHOTO_DIR = '/static/img/home/';
  const PHOTO_EXT = ['jpg', 'webp', 'png'];
  const PHOTOS = {
    // hero: '/static/img/hero.jpg',
    // albino: '/static/img/albino.jpg',
    // chocolate: '/static/img/chocolate.jpg',
    // saltpepper: '/static/img/sal-pimienta.jpg',
    // canela: '/static/img/canela.jpg',
    // piebald: '/static/img/piebald.jpg',
    // negro: '/static/img/negro.jpg',
    // moteado: '/static/img/moteado.jpg',
    // variado: '/static/img/variado.jpg',
    // wheel: '/static/img/rueda.jpg',
    // food: '/static/img/comida.jpg',
    // habitat: '/static/img/habitat.jpg',
  };

  const PAL = {
    variado:    { q1: '#8A6A4F', q2: '#D9C2A3', skin: '#F2D6B8', eye: '#1B1B2B', nose: '#3B2A2A', bg: '#DDF0FF', pattern: 'solid' },
    albino:     { q1: '#FFFFFF', q2: '#EFE8E1', skin: '#FFD9D2', eye: '#D94A6A', nose: '#F28DA0', bg: '#DDF0FF', pattern: 'solid' },
    chocolate:  { q1: '#5A3825', q2: '#7E5439', skin: '#B38566', eye: '#1B1B2B', nose: '#2E1B14', bg: '#FFF3B0', pattern: 'solid' },
    saltpepper: { q1: '#2E2E33', q2: '#EDEDED', skin: '#CDB8A6', eye: '#1B1B2B', nose: '#2B2B2B', bg: '#E4EEFF', pattern: 'solid' },
    canela:     { q1: '#C98A4B', q2: '#EBBB80', skin: '#F4D7B0', eye: '#1B1B2B', nose: '#5A3A22', bg: '#FFE9C7', pattern: 'solid' },
    piebald:    { q1: '#7A5238', q2: '#9A6F52', skin: '#FFE3D0', eye: '#1B1B2B', nose: '#6B3F3F', bg: '#DDF6EA', pattern: 'piebald' },
    negro:      { q1: '#1F2230', q2: '#3A3F55', skin: '#8C7B73', eye: '#F4F4F4', nose: '#111111', bg: '#E6EAF8', pattern: 'solid' },
    moteado:    { q1: '#B58E6A', q2: '#E7CBA7', skin: '#EBCFB2', eye: '#1B1B2B', nose: '#4A3326', bg: '#F1E8FF', pattern: 'spotted' },
    // especies (sección "Tipos de erizos")
    eu:         { q1: '#5E4E3E', q2: '#A18F78', skin: '#8E7A66', eye: '#1B1B2B', nose: '#1F1612', bg: '#DDF6EA', pattern: 'solid' },
    arg:        { q1: '#7C6A58', q2: '#E8DAC4', skin: '#F4E5CF', eye: '#1B1B2B', nose: '#3B2A2A', bg: '#FFF3B0', pattern: 'solid' },
    des:        { q1: '#B79B72', q2: '#EFDDB9', skin: '#F6E7C8', eye: '#1B1B2B', nose: '#4A3326', bg: '#FFE9C7', pattern: 'solid', bigEar: true },
  };

  function hedgehogGroup(p) {
    const cx = 110, cy = 108, rx = 82, ry = 64, n = 26;
    const a0 = -60 * Math.PI / 180, a1 = -250 * Math.PI / 180;
    const pt = (t, k) => [cx + rx * k * Math.cos(t), cy + ry * k * Math.sin(t)];
    const f = v => v.toFixed(1);

    // núcleo del cuerpo
    const core = [];
    for (let i = 0; i <= 40; i++) {
      const t = a0 + (a1 - a0) * (i / 40);
      core.push(pt(t, 0.9).map(f).join(','));
    }
    core.push('130,120');

    // púas
    let spikes = '';
    for (let i = 0; i < n; i++) {
      const t0 = a0 + (a1 - a0) * (i / n);
      const t1 = a0 + (a1 - a0) * ((i + 1) / n);
      const tm = (t0 + t1) / 2;
      const A = pt(t0, 0.84), T = pt(tm, 1.1), B = pt(t1, 0.84);
      let col = i % 2 ? p.q1 : p.q2;
      if (p.pattern === 'piebald' && i >= 8 && i <= 15) col = i % 2 ? '#FFFFFF' : '#F3EEE8';
      spikes += `<polygon points="${f(A[0])},${f(A[1])} ${f(T[0])},${f(T[1])} ${f(B[0])},${f(B[1])}" fill="${col}" stroke="${col}" stroke-width="1.5" stroke-linejoin="round"/>`;
    }

    let dots = '';
    if (p.pattern === 'spotted') {
      [[70, 80], [95, 62], [125, 66], [150, 82], [60, 118], [86, 105], [118, 98], [140, 112], [102, 130], [72, 144]]
        .forEach(([x, y]) => { dots += `<circle cx="${x}" cy="${y}" r="5" fill="#5A3E2A" opacity=".75"/>`; });
    }

    const ear = p.bigEar
      ? `<ellipse cx="148" cy="76" rx="12" ry="19" fill="${p.skin}" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/>`
      : `<ellipse cx="148" cy="80" rx="9" ry="11" fill="${p.skin}" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/>`;

    return `<g>
      <ellipse cx="125" cy="178" rx="92" ry="8" fill="rgba(11,27,58,.14)"/>
      <ellipse cx="152" cy="170" rx="13" ry="6" fill="${p.skin}"/>
      <ellipse cx="96" cy="172" rx="13" ry="6" fill="${p.skin}"/>
      <path d="M148 62 C190 70 222 100 224 116 C222 128 190 140 150 148 L140 90 Z" fill="${p.skin}"/>
      <polygon points="${core.join(' ')}" fill="${p.q1}"/>
      ${spikes}${dots}
      ${ear}
      <circle cx="187" cy="99" r="5.2" fill="${p.eye}"/>
      <circle cx="188.8" cy="97.2" r="1.7" fill="#fff"/>
      <ellipse cx="180" cy="118" rx="7" ry="4" fill="#FF9DA8" opacity=".55"/>
      <circle cx="222" cy="116" r="6" fill="${p.nose}"/>
      <path d="M204 127 q8 6 16 0" stroke="${p.nose}" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  // posiciona el erizo (bbox aprox. x 28..226, y 44..176) dentro del lienzo 400x300
  const placeHog = (p, s, tx, ty) => `<g transform="translate(${tx},${ty}) scale(${s})">${hedgehogGroup(p)}</g>`;

  function frame(bg, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="${bg}"/>
      <circle cx="318" cy="92" r="118" fill="#fff" opacity=".5"/>
      <circle cx="64" cy="58" r="24" fill="#FFD600"/>
      <circle cx="350" cy="250" r="14" fill="#1B9CFC" opacity=".5"/>
      <rect x="0" y="262" width="400" height="38" fill="#fff" opacity=".55"/>
      ${inner}
    </svg>`;
  }

  const svgUri = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

  function artFor(key) {
    if (PHOTOS[key]) return PHOTOS[key];
    if (PAL[key]) {
      return svgUri(frame(PAL[key].bg, placeHog(PAL[key], 1.45, 16, -9)));
    }
    if (key === 'hero') {
      const p = PAL.variado;
      const sun = '<circle cx="205" cy="150" r="128" fill="#FFD600"/><circle cx="205" cy="150" r="96" fill="#FFF3B0"/>';
      return svgUri(frame('#BFE3FF', sun + placeHog(p, 1.5, 6, -14)));
    }
    if (key === 'wheel') {
      let spokes = '';
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4;
        spokes += `<line x1="${(215 + 16 * Math.cos(a)).toFixed(1)}" y1="${(150 + 16 * Math.sin(a)).toFixed(1)}" x2="${(215 + 90 * Math.cos(a)).toFixed(1)}" y2="${(150 + 90 * Math.sin(a)).toFixed(1)}" stroke="#1B9CFC" stroke-width="5" stroke-linecap="round"/>`;
      }
      const wheel = `<circle cx="215" cy="150" r="98" fill="#fff" fill-opacity=".6" stroke="#0F4CBA" stroke-width="10"/>${spokes}
        <circle cx="215" cy="150" r="14" fill="#0F4CBA"/>
        <line x1="215" y1="150" x2="168" y2="262" stroke="#0F4CBA" stroke-width="8" stroke-linecap="round"/>
        <line x1="215" y1="150" x2="262" y2="262" stroke="#0F4CBA" stroke-width="8" stroke-linecap="round"/>
        <rect x="150" y="256" width="130" height="12" rx="6" fill="#0A2A66"/>`;
      return svgUri(frame('#DDF0FF', wheel + placeHog(PAL.canela, .8, 4, 120)));
    }
    if (key === 'food') {
      const bowl = `<ellipse cx="215" cy="196" rx="86" ry="22" fill="#0F4CBA"/>
        <path d="M129 196 Q215 300 301 196 Z" fill="#1B9CFC"/>
        <ellipse cx="215" cy="196" rx="76" ry="16" fill="#0A2A66"/>
        ${[[180, 190], [205, 186], [232, 190], [255, 186], [195, 198], [222, 197], [246, 198]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#C98A4B"/><circle cx="${x - 2}" cy="${y - 2}" r="3" fill="#EBBB80"/>`).join('')}
        <rect x="190" y="150" width="46" height="14" rx="7" fill="#FFD600" transform="rotate(-18 213 157)"/>
        <rect x="236" y="144" width="40" height="14" rx="7" fill="#F5B800" transform="rotate(12 256 151)"/>`;
      return svgUri(frame('#FFF3B0', placeHog(PAL.variado, .72, 4, 134) + bowl));
    }
    if (key === 'habitat') {
      const house = `<polygon points="215,70 330,150 100,150" fill="#0F4CBA"/>
        <rect x="124" y="150" width="182" height="112" fill="#fff"/>
        <path d="M190 262 V205 a25 25 0 0 1 50 0 V262 Z" fill="#0A2A66"/>
        <circle cx="272" cy="188" r="16" fill="#FFD600" stroke="#0F4CBA" stroke-width="5"/>
        <rect x="124" y="150" width="182" height="8" fill="#FFD600"/>`;
      return svgUri(frame('#DDF6EA', house + placeHog(PAL.chocolate, .62, 18, 150)));
    }
    return artFor('variado');
  }

  // Pone la ilustración al instante y, si existe una foto con ese nombre, la reemplaza
  function setArt(img, key) {
    img.src = artFor(key);
    if (PHOTOS[key]) return;
    const tryExt = i => {
      if (i >= PHOTO_EXT.length) return;
      const url = PHOTO_DIR + key + '.' + PHOTO_EXT[i];
      const probe = new Image();
      probe.onload = () => { img.src = url; };
      probe.onerror = () => tryExt(i + 1);
      probe.src = url;
    };
    tryExt(0);
  }

  function keyFromText(txt) {
    const t = txt.toLowerCase();
    if (/salt|sal y pimienta/.test(t)) return 'saltpepper';
    if (/albino/.test(t)) return 'albino';
    if (/chocolate/.test(t)) return 'chocolate';
    if (/cinnamon|canela/.test(t)) return 'canela';
    if (/piebald|pinto/.test(t)) return 'piebald';
    if (/black|negro/.test(t)) return 'negro';
    if (/spotted|moteado/.test(t)) return 'moteado';
    if (/wheel|rueda/.test(t)) return 'wheel';
    if (/food|bowl|comida/.test(t)) return 'food';
    if (/terrarium|cage|habitat|hábitat/.test(t)) return 'habitat';
    return 'variado';
  }

  document.querySelectorAll('img').forEach(img => {
    const src = img.getAttribute('src') || '';
    if (img.closest('.logo')) return;

    if (/source\.unsplash\.com/.test(src)) {
      const isHero = !!img.closest('.media-card');
      let decoded = src;
      try { decoded = decodeURIComponent(src); } catch (e) { /* noop */ }
      const key = isHero ? 'hero' : keyFromText(decoded + ' ' + (img.alt || ''));
      setArt(img, key);
      img.removeAttribute('loading');
    }

    // si cualquier imagen falla (por ejemplo una foto de /static/img), se pone un erizo
    img.addEventListener('error', () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = '1';
      img.src = artFor('variado');
    });
    if (img.complete && img.naturalWidth === 0 && src && !src.startsWith('data:')) {
      img.dataset.fallback = '1';
      img.src = artFor('variado');
    }
  });

  /* =========================================================
     VISTA ADMIN: sin la información pública de la tienda
     ========================================================= */
  if (IS_ADMIN && ADMIN.ocultarTodo) {
    // Si el home_admin ya no tiene <main id="main">, se crea uno debajo del navbar
    let host = main;
    if (!host) {
      host = document.createElement('main');
      host.id = 'main';
      const navEl = document.querySelector('.top-nav');
      if (navEl) navEl.after(host); else document.body.prepend(host);
    }
    Array.from(host.children).forEach(el => el.classList.add('admin-hide'));
    // contenido de la tienda aunque esté fuera de <main>
    document.querySelectorAll('.hero, section.section, section[id]').forEach(el => el.classList.add('admin-hide'));
    document.querySelectorAll('.row.row-cols-1').forEach(row => {
      const c = row.closest('.container');
      (c && !c.closest('.top-nav') ? c : row).classList.add('admin-hide');
    });
    // el admin no usa las anclas, el buscador ni el carrito de la tienda
    document.querySelectorAll('.nav__links, [data-hamburger], .cart-btn, .nav__actions .icon-btn')
      .forEach(el => el.classList.add('admin-hide'));

    const nombre = (document.querySelector('.nav__actions span.btn--ghost') || {}).textContent;
    const iconos = { usuario: '👥', erizo: '🦔', reporte: '📊' };
    const panel = document.createElement('section');
    panel.className = 'section admin-panel';
    panel.innerHTML = '<div class="container"><header class="section__header"><h1 class="section__title"></h1><p class="section__subtitle">Elige una operación para empezar.</p></header><div class="grid grid--3 admin-grid"></div></div>';
    panel.querySelector('h1').textContent = 'Panel de administración' + (nombre && nombre.trim() ? ' · ' + nombre.trim() : '');
    const grid = panel.querySelector('.admin-grid');
    document.querySelectorAll('.top-nav .dropdown-menu a.dropdown-item').forEach(a => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const txt = a.textContent.trim();
      const k = Object.keys(iconos).find(x => txt.toLowerCase().includes(x));
      const card = document.createElement('a');
      card.className = 'admin-card';
      card.href = href;
      const ic = document.createElement('span');
      ic.className = 'admin-card__icon';
      ic.textContent = k ? iconos[k] : '⚙️';
      const t = document.createElement('span');
      t.className = 'admin-card__text';
      t.textContent = txt;
      card.append(ic, t);
      grid.appendChild(card);
    });
    host.appendChild(panel);
    return; // no se cargan secciones, imágenes ni anclas de la tienda
  }

  /* =========================================================
     ERIZOS DE LA BASE DE DATOS: se muestran justo después del hero
     ========================================================= */
  const dbRow = document.querySelector('.row.row-cols-1');
  if (dbRow && main) {
    const oldContainer = dbRow.closest('.container');
    const sec = document.createElement('section');
    sec.id = 'erizos';
    sec.className = 'section section--erizos';
    sec.setAttribute('aria-label', 'Erizos disponibles');
    sec.innerHTML = `<div class="container">
      <header class="section__header">
        <h2 class="section__title">🦔 Nuestros erizos</h2>
        <p class="section__subtitle">Conoce a cada uno: color, sexo, fecha de nacimiento y precio.</p>
      </header>
    </div>`;
    sec.querySelector('.container').appendChild(dbRow);
    const hero = main.querySelector('.hero');
    if (hero) hero.after(sec); else main.prepend(sec);
    if (oldContainer && !oldContainer.children.length) oldContainer.remove();

    if (!dbRow.children.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Todavía no hay erizos publicados. Vuelve pronto 🦔';
      dbRow.appendChild(empty);
    }

    // etiqueta de color para el "Estado"
    dbRow.querySelectorAll('.card-body p.card-text').forEach(p => {
      const m = p.textContent.match(/^\s*Estado:\s*(.+)$/i);
      if (!m) return;
      const val = m[1].trim();
      const span = document.createElement('span');
      span.className = 'estado';
      const v = val.toLowerCase();
      if (/dispon/.test(v)) span.classList.add('estado--ok');
      else if (/apart|reserv|pend/.test(v)) span.classList.add('estado--warn');
      else if (/vend|no dispon|agot/.test(v)) span.classList.add('estado--no');
      span.textContent = val;
      p.textContent = 'Estado: ';
      p.appendChild(span);
    });
  }

  /* =========================================================
     SECCIONES NUEVAS (anclas): Cuidados y Tipos de erizos
     ========================================================= */
  const careHTML = `
  <section id="cuidados" class="section section--care" aria-label="Cuidados del erizo">
    <div class="container">
      <header class="section__header">
        <h2 class="section__title">Cómo cuidar a tu erizo</h2>
        <p class="section__subtitle">Lo esencial para que viva cómodo desde el primer día. Es una guía general: ante cualquier duda, consulta a un veterinario de animales exóticos.</p>
      </header>

      <div class="care-grid">
        <article class="care-card"><div class="care-card__icon" aria-hidden="true">🌡️</div><h3>Temperatura estable</h3><p>Mantén su espacio entre 24 y 27 °C, sin corrientes de aire. Con frío pueden entrar en letargo, y eso es peligroso.</p></article>
        <article class="care-card"><div class="care-card__icon" aria-hidden="true">🍽️</div><h3>Alimentación</h3><p>Alimento especializado para erizos o croqueta de gato de buena calidad y baja en grasa. Los insectos son un extra, y el agua fresca nunca falta.</p></article>
        <article class="care-card"><div class="care-card__icon" aria-hidden="true">🎡</div><h3>Rueda y ejercicio</h3><p>Una rueda de superficie sólida (sin barrotes) de 28–30 cm o más. Corren de noche, así que mejor que sea silenciosa.</p></article>
        <article class="care-card"><div class="care-card__icon" aria-hidden="true">🧼</div><h3>Higiene</h3><p>Retira los restos a diario y haz una limpieza a fondo cada semana. Báñalo solo cuando haga falta y corta sus uñas si crecen.</p></article>
        <article class="care-card"><div class="care-card__icon" aria-hidden="true">🌙</div><h3>Descanso nocturno</h3><p>Es nocturno: duerme de día. Dale un lugar tranquilo, con luz natural y sin sol directo sobre su hábitat.</p></article>
        <article class="care-card"><div class="care-card__icon" aria-hidden="true">🩺</div><h3>Revisión veterinaria</h3><p>Una visita al veterinario de exóticos al inicio ayuda a prevenir. Avisa si deja de comer, está decaído o tiene costras.</p></article>
      </div>

      <div class="care-tools">
        <div class="tool temp" data-temp data-state="ok">
          <h3>¿Qué tal está la temperatura?</h3>
          <p class="tool__hint">Mueve el control con la temperatura de su hábitat.</p>
          <div class="temp__read"><span class="temp__value" data-temp-value>25 °C</span><span class="temp__msg" data-temp-msg>Ideal ✓</span></div>
          <input class="temp__range" type="range" min="15" max="35" step="1" value="25" aria-label="Temperatura del hábitat en grados Celsius" data-temp-range>
          <div class="temp__scale"><span>15 °C</span><span>25 °C</span><span>35 °C</span></div>
        </div>

        <div class="tool food" data-food>
          <h3>¿Qué puede comer?</h3>
          <p class="tool__hint">Elige una pestaña. Cada erizo es distinto: introduce alimentos nuevos poco a poco.</p>
          <div class="food__tabs" role="tablist" aria-label="Alimentos">
            <button class="tabbtn" type="button" role="tab" aria-selected="true" data-food-tab="yes">Sí pueden</button>
            <button class="tabbtn" type="button" role="tab" aria-selected="false" data-food-tab="no">Evítalos</button>
          </div>
          <ul class="food__list" data-food-list="yes">
            <li>Alimento para erizo</li><li>Croqueta de gato (baja en grasa)</li><li>Tenebrios y grillos</li><li>Huevo cocido (poco)</li><li>Pollo cocido sin sal</li><li>Un poco de manzana o melón</li>
          </ul>
          <ul class="food__list food__list--no" data-food-list="no" hidden>
            <li>Leche y lácteos</li><li>Uvas y pasas</li><li>Chocolate</li><li>Cebolla y ajo</li><li>Frutos secos y semillas duras</li><li>Comida salada o con azúcar</li>
          </ul>
        </div>
      </div>

      <div class="adapt">
        <h3>Los primeros días en casa</h3>
        <ol class="steps">
          <li><h4>Días 1 a 3</h4><p>Déjalo explorar en paz. Agua, comida y un refugio; sin cargarlo todavía.</p></li>
          <li><h4>Primera semana</h4><p>Que conozca tu olor con una prenda usada. Ratos cortos, con voz suave.</p></li>
          <li><h4>Semanas 2 a 4</h4><p>Manejo diario y premios (un tenebrio). Si se hace bolita, solo se está protegiendo.</p></li>
          <li><h4>Desde el mes 2</h4><p>Rutina estable de comida, juego y limpieza. Pésalo cada semana para vigilar su salud.</p></li>
        </ol>
      </div>
      <p class="care-note">Esta información es orientativa y no sustituye la opinión de un veterinario.</p>
    </div>
  </section>`;

  const TYPES = [
    { id: 'pig', name: 'Erizo pigmeo africano', sci: 'Atelerix albiventris', size: '15–25 cm', weight: '250–600 g (aprox.)', hib: 'No suele hibernar; necesita calor constante', pet: 'Sí. Es la especie doméstica más común.', fun: 'Es nocturno: su energía despierta cuando cae la tarde.', art: 'variado' },
    { id: 'eu', name: 'Erizo europeo', sci: 'Erinaceus europaeus', size: '20–30 cm', weight: '600–1200 g (aprox.)', hib: 'Hiberna durante el invierno', pet: 'No. Es silvestre y está protegido en varios países.', fun: 'Es el erizo de los jardines de Europa; llega a hibernar por meses.', art: 'eu' },
    { id: 'arg', name: 'Erizo argelino', sci: 'Atelerix algirus', size: '20–25 cm', weight: '400–900 g (aprox.)', hib: 'Puede entrar en letargo con el frío', pet: 'Poco común como mascota.', fun: 'Es pariente cercano del pigmeo africano y vive en el norte de África.', art: 'arg' },
    { id: 'des', name: 'Erizo del desierto', sci: 'Paraechinus aethiopicus', size: '15–25 cm', weight: '250–700 g (aprox.)', hib: 'Puede entrar en letargo corto', pet: 'Poco común como mascota.', fun: 'Tiene orejas más largas y cuerpo esbelto, hecho para climas áridos.', art: 'des' },
  ];

  const typesHTML = `
  <section id="tipos" class="section section--types" aria-label="Tipos de erizos">
    <div class="container">
      <header class="section__header">
        <h2 class="section__title">Tipos de erizos y sus diferencias</h2>
        <p class="section__subtitle">No todos los erizos son iguales. Elige uno para ver sus datos y compáralos en la tabla.</p>
      </header>

      <div class="types" data-types>
        <div class="type-tabs" role="tablist" aria-label="Especies de erizo">
          ${TYPES.map((t, i) => `<button class="type-tab" type="button" role="tab" aria-selected="${i === 0}" data-type="${t.id}">${t.name}<small>${t.sci}</small></button>`).join('')}
        </div>
        <div class="type-panel" role="tabpanel" data-type-panel></div>
      </div>

      <h3 class="subheading" style="margin-top:44px">Diferencias de un vistazo</h3>
      <div class="table-wrap">
        <table class="compare">
          <thead><tr><th>Especie</th><th>Tamaño</th><th>Peso</th><th>Hibernación</th><th>Como mascota</th></tr></thead>
          <tbody>
            ${TYPES.map((t, i) => `<tr${i === 0 ? ' class="is-ours"' : ''}><th scope="row">${t.name}</th><td>${t.size}</td><td>${t.weight}</td><td>${t.hib}</td><td>${t.pet}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="note">Datos orientativos. Antes de adoptar, revisa qué especies se pueden tener legalmente donde vives. En Erizopet trabajamos con erizo pigmeo africano.</p>
    </div>
  </section>`;

  if (main && !(IS_ADMIN && ADMIN.ocultarSeccionesNuevas)) {
    const acc = document.getElementById('accesorios');
    const anchorPoint = acc || main.lastElementChild;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = careHTML + typesHTML;
    const nodes = Array.from(wrapper.children);
    let ref = anchorPoint;
    nodes.forEach(n => { if (ref) ref.after(n); else main.appendChild(n); ref = n; });

    // Termómetro
    const temp = main.querySelector('[data-temp]');
    if (temp) {
      const range = temp.querySelector('[data-temp-range]');
      const val = temp.querySelector('[data-temp-value]');
      const msg = temp.querySelector('[data-temp-msg]');
      const update = () => {
        const v = Number(range.value);
        let state = 'ok', text = 'Ideal ✓';
        if (v < 20) { state = 'cold'; text = 'Muy frío: riesgo de letargo'; }
        else if (v < 24) { state = 'cool'; text = 'Algo fresco, sube un poco'; }
        else if (v <= 27) { state = 'ok'; text = 'Ideal ✓'; }
        else if (v <= 30) { state = 'warm'; text = 'Algo cálido, baja un poco'; }
        else { state = 'hot'; text = 'Demasiado calor: peligro'; }
        temp.dataset.state = state;
        val.textContent = v + ' °C';
        msg.textContent = text;
      };
      range.addEventListener('input', update);
      update();
    }

    // Alimentos
    const food = main.querySelector('[data-food]');
    if (food) {
      food.querySelectorAll('[data-food-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.foodTab;
          food.querySelectorAll('[data-food-tab]').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
          food.querySelectorAll('[data-food-list]').forEach(l => { l.hidden = l.dataset.foodList !== k; });
        });
      });
    }

    // Tipos de erizos
    const typesBox = main.querySelector('[data-types]');
    if (typesBox) {
      const panel = typesBox.querySelector('[data-type-panel]');
      const show = id => {
        const t = TYPES.find(x => x.id === id) || TYPES[0];
        panel.innerHTML = `
          <img class="type-panel__img" src="${artFor(t.art)}" alt="Ilustración de ${t.name}">
          <div class="type-panel__body">
            <h3>${t.name}</h3>
            <p class="type-panel__sci">${t.sci}</p>
            <dl class="type-facts">
              <div><dt>Tamaño</dt><dd>${t.size}</dd></div>
              <div><dt>Peso</dt><dd>${t.weight}</dd></div>
              <div class="wide"><dt>Hibernación</dt><dd>${t.hib}</dd></div>
              <div class="wide"><dt>Como mascota</dt><dd>${t.pet}</dd></div>
            </dl>
            <p class="type-panel__fun">💡 ${t.fun}</p>
          </div>`;
        setArt(panel.querySelector('img'), t.art);
      };
      typesBox.querySelectorAll('[data-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          typesBox.querySelectorAll('[data-type]').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
          show(btn.dataset.type);
        });
      });
      show(TYPES[0].id);
    }
  }

  /* =========================================================
     NAVEGACIÓN: nuevas anclas, "Inicio", scroll-spy
     ========================================================= */
  const hero = document.querySelector('.hero');
  if (hero && !document.getElementById('inicio')) hero.id = 'inicio';

  const linksBox = document.querySelector('.nav__links');
  if (linksBox) {
    const mk = (href, text) => {
      const a = document.createElement('a');
      a.className = 'nav__link';
      a.href = href;
      a.textContent = text;
      return a;
    };
    const faqLink = linksBox.querySelector('a[href="#faq"]');
    const inicioLink = linksBox.querySelector('a[href="#inicio"]');
    if (document.getElementById('erizos') && inicioLink) inicioLink.after(mk('#erizos', 'Erizos'));
    (document.getElementById('cuidados') ? ['#cuidados:Cuidados', '#tipos:Tipos de erizos'] : []).forEach(s => {
      const [h, t] = s.split(':');
      const a = mk(h, t);
      if (faqLink) faqLink.before(a); else linksBox.appendChild(a);
    });

    // cerrar menú móvil al elegir un enlace
    linksBox.addEventListener('click', e => {
      if (e.target.closest('a')) {
        linksBox.classList.remove('is-open');
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // "Inicio" lleva arriba del todo
    document.querySelectorAll('a[href="#inicio"]').forEach(a => {
      a.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });

    // scroll-spy
    const spyLinks = Array.from(linksBox.querySelectorAll('a.nav__link[href^="#"]'));
    const targets = spyLinks.map(a => ({ a, el: document.querySelector(a.getAttribute('href')) })).filter(x => x.el);
    const setActive = a => spyLinks.forEach(l => l.classList.toggle('is-active', l === a));
    const spy = () => {
      const y = window.scrollY + 140;
      let current = spyLinks[0];
      targets.forEach(({ a, el }) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= y) current = a;
      });
      setActive(current);
    };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  /* =========================================================
     EXTRAS: FAQ, aviso rápido, botón de subir
     ========================================================= */
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let toastTimer;
  const showToast = text => {
    toast.textContent = text;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };
  document.querySelectorAll('[data-toast]').forEach(b => {
    b.addEventListener('click', () => showToast('La búsqueda llegará pronto 🔎'));
  });

  // Preguntas frecuentes: abierto al inicio y con botón para plegar
  const faqBox = document.getElementById('faqBox');
  const faqToggle = document.querySelector('[data-toggle="faq"]');
  if (faqBox && faqToggle) {
    faqBox.hidden = false;
    faqToggle.setAttribute('aria-expanded', 'true');
    faqToggle.innerHTML = '<span aria-hidden="true">▴</span> Ocultar';
    faqToggle.addEventListener('click', () => {
      const open = faqBox.hidden;
      faqBox.hidden = !open;
      faqToggle.setAttribute('aria-expanded', String(open));
      faqToggle.innerHTML = open ? '<span aria-hidden="true">▴</span> Ocultar' : '<span aria-hidden="true">▾</span> Ver';
    });
  }

  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Volver arriba');
  toTop.textContent = '↑';
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(toTop);
  window.addEventListener('scroll', () => toTop.classList.toggle('is-on', window.scrollY > 600), { passive: true });
});
