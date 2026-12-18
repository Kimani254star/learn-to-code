(function () {
  // ============================================================
  // 0. A–Y FONT LIBRARY (62 FONTS)
  // ============================================================
  const FONT_LIBRARY = [
    { letter: 'A', fonts: ['Aptos', 'Arial', 'Arial Black'] },
    { letter: 'B', fonts: ['Bahnschrift', 'Baskerville', 'Book Antiqua'] },
    { letter: 'C', fonts: ['Calibri', 'Cambria', 'Century Gothic'] },
    { letter: 'D', fonts: ['Dubai'] },
    { letter: 'E', fonts: ['Ebrima', 'Elephant', 'Engravers MT'] },
    { letter: 'F', fonts: ['Forte', 'Franklin Gothic', 'Freestyle Script'] },
    { letter: 'G', fonts: ['Garamond', 'Georgia', 'Gill Sans MT'] },
    { letter: 'H', fonts: ['Haettenschweiler', 'Helvetica', 'High Tower Text'] },
    { letter: 'I', fonts: ['Impact', 'Ink Free', 'Inter'] },
    { letter: 'J', fonts: ['Javanese Text', 'Jokerman', 'Juice ITC'] },
    { letter: 'K', fonts: ['Kristen ITC', 'Kunstler Script'] },
    { letter: 'L', fonts: ['Lato', 'Lucida Console', 'Lucida Sans'] },
    { letter: 'M', fonts: ['Merriweather', 'Microsoft Sans Serif', 'Montserrat'] },
    { letter: 'N', fonts: ['Noto Sans', 'Noto Serif', 'Nunito'] },
    { letter: 'O', fonts: ['OCR A Extended', 'Old English Text MT', 'Open Sans'] },
    { letter: 'P', fonts: ['Palatino Linotype', 'Playfair Display', 'Poppins'] },
    { letter: 'Q', fonts: ['Quicksand'] },
    { letter: 'R', fonts: ['Roboto', 'Roboto Mono', 'Rockwell'] },
    { letter: 'S', fonts: ['Segoe UI', 'Sitka', 'Stencil'] },
    { letter: 'T', fonts: ['Tahoma', 'Times New Roman', 'Trebuchet MS'] },
    { letter: 'V', fonts: ['Verdana', 'Viner Hand ITC', 'Vivaldi'] },
    { letter: 'W', fonts: ['Wide Latin', 'Wingdings'] },
    { letter: 'Y', fonts: ['Yu Gothic'] }
  ];

  function toFontStack(name, isEditor = false) {
    if (!name) return isEditor ? "'JetBrains Mono', monospace" : "'Inter', system-ui, sans-serif";
    const quoted = name.includes(' ') ? `'${name}'` : name;
    const fallback = isEditor ? 'monospace' : 'system-ui, sans-serif';
    return `${quoted}, ${fallback}`;
  }

  // ============================================================
  // 1. STARTER TEMPLATES (DEFAULT MATCHES SCREENSHOT HERO)
  // ============================================================
  const TEMPLATES = [
    {
      id: 'landing',
      name: 'Modern Landing Page',
      desc: 'Dark hero with lime CTA & metrics strip',
      html: `<header class="navbar">
  <div class="brand">&lt;/&gt; <span>AcaciCanvas</span></div>
  <nav class="nav-links">
<a href="#apps">Apps</a>
<a href="#features">Features</a>
<a href="#pricing">Pricing</a>
  </nav>
</header>

<main class="hero">
  <span class="pill">NEW RELEASE v2.4</span>
  <h1>Build at the Speed of Thought</h1>
  <p class="subtitle">Visual, instant deployment for modern web teams.</p>

  <div class="cta-row">
<button class="btn-lime" id="startBtn">Get Started Free</button>
<button class="btn-dark" id="demoBtn">▶ Watch Demo</button>
  </div>

  <div class="metrics">
<div class="metric">
  <strong>10x</strong>
  <span>Faster</span>
</div>
<div class="metric">
  <strong>99.9%</strong>
  <span>Uptime</span>
</div>
<div class="metric">
  <strong>12k+</strong>
  <span>Stars</span>
</div>
  </div>
</main>`,
      css: `:root {
  --bg: #f6f8f4; --bg-grad: radial-gradient(circle at 50% 0%, #ffffff 0%, #f3f7ee 55%, #e8eee1 100%);
  --fg: #11181c; --strong: #0b130e; --muted: #5b6b60;
  --card: #ffffff; --card-b: #dfe6dc; --accent-text: #3f6212;
  --glass: rgba(17,24,28,0.04); --glass-hover: rgba(17,24,28,0.08); --glass-b: rgba(17,24,28,0.12);
}
html.dark {
  --bg: #0e1416; --bg-grad: radial-gradient(circle at 50% 0%, #1c2824 0%, #0e1416 55%, #090d0f 100%);
  --fg: #f8fafc; --strong: #ffffff; --muted: #94a3b8;
  --card: #121a15; --card-b: #203026; --accent-text: #b7f24b;
  --glass: rgba(255,255,255,0.06); --glass-hover: rgba(255,255,255,0.1); --glass-b: rgba(255,255,255,0.12);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg-grad);
  color: var(--fg);
  min-height: 100vh;
  padding: 1.5rem 2rem;
}
.navbar {
  max-width: 960px;
  margin: 0 auto 3.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.brand {
  font-weight: 800;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
  color: var(--fg);
}
.brand span { color: var(--strong); }
.nav-links { display: flex; gap: 1.5rem; font-size: 0.85rem; }
.nav-links a {
  color: var(--muted);
  text-decoration: none;
  transition: color 0.15s ease;
}
.nav-links a:hover { color: var(--accent-text); }

.hero {
  max-width: 680px;
  margin: 0 auto;
  text-align: center;
  padding-top: 1.25rem;
}
.pill {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent-text);
  background: rgba(183, 242, 75, 0.18);
  border: 1px solid rgba(183, 242, 75, 0.3);
  margin-bottom: 1.25rem;
}
h1 {
  font-size: clamp(2rem, 5.2vw, 3.1rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin-bottom: 0.85rem;
}
.subtitle {
  color: var(--muted);
  font-size: 0.98rem;
  margin-bottom: 1.75rem;
}
.cta-row {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
}
.btn-lime {
  background: #b7f24b;
  color: #0f1712;
  border: none;
  padding: 0.7rem 1.4rem;
  border-radius: 0.65rem;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;
}
.btn-lime:hover { background: #a5e635; transform: translateY(-1px); }
.btn-dark {
  background: var(--glass);
  color: var(--fg);
  border: 1px solid var(--glass-b);
  padding: 0.7rem 1.4rem;
  border-radius: 0.65rem;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;
}
.btn-dark:hover { background: var(--glass-hover); transform: translateY(-1px); }

.metrics {
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  flex-wrap: wrap;
  padding-top: 1.5rem;
  border-top: 1px solid var(--glass-b);
}
.metric strong {
  display: block;
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--strong);
}
.metric span {
  font-size: 0.75rem;
  color: var(--muted);
}`,
      js: `document.getElementById('startBtn').addEventListener('click', () => {
  console.log('Get Started Free clicked — ready to build!');
});
document.getElementById('demoBtn').addEventListener('click', () => {
  console.info('Demo preview requested.');
});`
    },
    {
      id: 'blank',
      name: 'Blank Canvas',
      desc: 'Clean slate to start coding from scratch',
      html: `<main>\n  <h1>Hello, World!</h1>\n  <p>Start building your website here.</p>\n</main>`,
      css: `:root {
  --bg: #f6f8f4; --bg-grad: radial-gradient(circle at 50% 0%, #ffffff 0%, #f3f7ee 55%, #e8eee1 100%);
  --fg: #11181c; --strong: #0b130e; --muted: #5b6b60;
  --card: #ffffff; --card-b: #dfe6dc; --accent-text: #3f6212;
  --glass: rgba(17,24,28,0.04); --glass-hover: rgba(17,24,28,0.08); --glass-b: rgba(17,24,28,0.12);
}
html.dark {
  --bg: #0e1416; --bg-grad: radial-gradient(circle at 50% 0%, #1c2824 0%, #0e1416 55%, #090d0f 100%);
  --fg: #f8fafc; --strong: #ffffff; --muted: #94a3b8;
  --card: #121a15; --card-b: #203026; --accent-text: #b7f24b;
  --glass: rgba(255,255,255,0.06); --glass-hover: rgba(255,255,255,0.1); --glass-b: rgba(255,255,255,0.12);
}
body {\n  font-family: system-ui, sans-serif;\n  padding: 2rem;\n  color: var(--fg);\n  background: var(--bg);\n}`,
      js: `console.log('Blank canvas loaded!');`
    },
    {
      id: 'pricing',
      name: 'Pricing Card',
      desc: 'Clean SaaS pricing table with billing toggle',
      html: `<div class="wrap">
  <h2>Simple, transparent pricing</h2>
  <button id="toggle" class="toggle">Switch to Annual (Save 20%)</button>
  <div class="card">
<span class="tag">MOST POPULAR</span>
<h3>Pro Studio</h3>
<div class="price" id="price">$19<span>/mo</span></div>
<ul>
  <li>✓ Unlimited live projects</li>
  <li>✓ Export single HTML files</li>
  <li>✓ 62-font library picker</li>
  <li>✓ Built-in console debugger</li>
</ul>
<button class="cta" id="buy">Choose Pro Plan</button>
  </div>
</div>`,
      css: `:root {
  --bg: #f6f8f4; --bg-grad: radial-gradient(circle at 50% 0%, #ffffff 0%, #f3f7ee 55%, #e8eee1 100%);
  --fg: #11181c; --strong: #0b130e; --muted: #5b6b60;
  --card: #ffffff; --card-b: #dfe6dc; --accent-text: #3f6212;
  --glass: rgba(17,24,28,0.04); --glass-hover: rgba(17,24,28,0.08); --glass-b: rgba(17,24,28,0.12);
}
html.dark {
  --bg: #0e1416; --bg-grad: radial-gradient(circle at 50% 0%, #1c2824 0%, #0e1416 55%, #090d0f 100%);
  --fg: #f8fafc; --strong: #ffffff; --muted: #94a3b8;
  --card: #121a15; --card-b: #203026; --accent-text: #b7f24b;
  --glass: rgba(255,255,255,0.06); --glass-hover: rgba(255,255,255,0.1); --glass-b: rgba(255,255,255,0.12);
}
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--fg); display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1rem; }
.wrap { text-align: center; }
.toggle { margin: 0.75rem 0 1.5rem; padding: 0.5rem 1rem; border-radius: 999px; border: 1px solid var(--card-b); background: var(--card); color: var(--accent-text); cursor: pointer; font-weight: 600; }
.card { background: var(--card); width: 300px; padding: 2rem; border-radius: 1.25rem; text-align: left; border: 2px solid #b7f24b; }
.tag { font-size: 0.7rem; font-weight: 800; color: #11181c; background: #b7f24b; padding: 0.25rem 0.6rem; border-radius: 999px; }
h3 { margin: 0.75rem 0 0.25rem; font-size: 1.35rem; }
.price { font-size: 2.5rem; font-weight: 800; margin-bottom: 1rem; }
.price span { font-size: 1rem; font-weight: 500; color: var(--muted); }
ul { list-style: none; padding: 0; margin: 0 0 1.5rem; color: var(--muted); line-height: 1.9; font-size: 0.92rem; }
.cta { width: 100%; padding: 0.8rem; border: none; border-radius: 0.75rem; background: #b7f24b; color: #11181c; font-weight: 700; cursor: pointer; }`,
      js: `let annual = false;
document.getElementById('toggle').addEventListener('click', (e) => {
  annual = !annual;
  document.getElementById('price').innerHTML = annual ? '$15<span>/mo</span>' : '$19<span>/mo</span>';
  e.target.textContent = annual ? 'Switch to Monthly' : 'Switch to Annual (Save 20%)';
  console.log('Billing mode:', annual ? 'Annual' : 'Monthly');
});`
    },
    {
      id: 'counter',
      name: 'Interactive Counter',
      desc: 'Sleek widget with increment, decrement & reset',
      html: `<div class="box">
  <p class="label">LIVE COUNTER</p>
  <h1 id="val">0</h1>
  <div class="btns">
<button id="dec">−</button>
<button id="res" class="ghost">Reset</button>
<button id="inc" class="primary">+</button>
  </div>
</div>`,
      css: `:root {
  --bg: #f6f8f4; --bg-grad: radial-gradient(circle at 50% 0%, #ffffff 0%, #f3f7ee 55%, #e8eee1 100%);
  --fg: #11181c; --strong: #0b130e; --muted: #5b6b60;
  --card: #ffffff; --card-b: #dfe6dc; --accent-text: #3f6212;
  --glass: rgba(17,24,28,0.04); --glass-hover: rgba(17,24,28,0.08); --glass-b: rgba(17,24,28,0.12);
}
html.dark {
  --bg: #0e1416; --bg-grad: radial-gradient(circle at 50% 0%, #1c2824 0%, #0e1416 55%, #090d0f 100%);
  --fg: #f8fafc; --strong: #ffffff; --muted: #94a3b8;
  --card: #121a15; --card-b: #203026; --accent-text: #b7f24b;
  --glass: rgba(255,255,255,0.06); --glass-hover: rgba(255,255,255,0.1); --glass-b: rgba(255,255,255,0.12);
}
body { font-family: system-ui, sans-serif; margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); }
.box { background: var(--card); border: 1px solid var(--card-b); padding: 2.5rem 3rem; border-radius: 1.5rem; text-align: center; color: var(--strong); }
.label { font-size: 0.75rem; letter-spacing: 0.12em; color: #b7f24b; font-weight: 700; }
h1 { font-size: 4rem; margin: 0.5rem 0 1.5rem; }
.btns { display: flex; gap: 0.75rem; justify-content: center; }
button { min-width: 56px; padding: 0.75rem 1.25rem; border-radius: 0.75rem; border: 1px solid #2a3e31; background: var(--card); color: var(--strong); font-size: 1.1rem; font-weight: 700; cursor: pointer; }
.primary { background: #b7f24b; color: #11181c; border-color: #b7f24b; }`,
      js: `let count = 0;
const val = document.getElementById('val');
const update = () => { val.textContent = count; console.log('Counter:', count); };
document.getElementById('inc').onclick = () => { count++; update(); };
document.getElementById('dec').onclick = () => { count--; update(); };
document.getElementById('res').onclick = () => { count = 0; update(); };`
    },
    {
      id: 'portfolio',
      name: 'Responsive Portfolio Grid',
      desc: 'Modern card gallery layout for creatives',
      html: `<div class="container">
  <header><h1>Selected Work</h1><p>Responsive CSS Grid showcase.</p></header>
  <section class="grid">
<article class="card c1"><span>01</span><h3>Analytics Dashboard</h3></article>
<article class="card c2"><span>02</span><h3>E-Commerce App</h3></article>
<article class="card c3"><span>03</span><h3>Brand Identity</h3></article>
<article class="card c4"><span>04</span><h3>Travel Companion</h3></article>
  </section>
</div>`,
      css: `:root {
  --bg: #f6f8f4; --bg-grad: radial-gradient(circle at 50% 0%, #ffffff 0%, #f3f7ee 55%, #e8eee1 100%);
  --fg: #11181c; --strong: #0b130e; --muted: #5b6b60;
  --card: #ffffff; --card-b: #dfe6dc; --accent-text: #3f6212;
  --glass: rgba(17,24,28,0.04); --glass-hover: rgba(17,24,28,0.08); --glass-b: rgba(17,24,28,0.12);
}
html.dark {
  --bg: #0e1416; --bg-grad: radial-gradient(circle at 50% 0%, #1c2824 0%, #0e1416 55%, #090d0f 100%);
  --fg: #f8fafc; --strong: #ffffff; --muted: #94a3b8;
  --card: #121a15; --card-b: #203026; --accent-text: #b7f24b;
  --glass: rgba(255,255,255,0.06); --glass-hover: rgba(255,255,255,0.1); --glass-b: rgba(255,255,255,0.12);
}
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--fg); margin: 0; padding: 2rem; }
.container { max-width: 900px; margin: 0 auto; }
header { margin-bottom: 1.5rem; } header p { color: var(--muted); }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
.card { height: 150px; color: #f8fafc; border-radius: 1rem; padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; }
.c1 { background: linear-gradient(135deg, #166534, #0f172a); border: 1px solid #b7f24b44; }
.c2 { background: linear-gradient(135deg, #1e293b, #0f172a); }
.c3 { background: linear-gradient(135deg, #365314, #0f172a); }
.c4 { background: linear-gradient(135deg, #115e59, #0f172a); }`,
      js: `document.querySelectorAll('.card').forEach(c => c.onclick = () => console.log('Opened:', c.querySelector('h3').textContent));`
    },
    {
      id: 'glass-dashboard',
      name: 'Glass Dashboard',
      desc: 'Frosted glassmorphism admin UI with stats & chart',
      html: `<div class="dash">
  <header><h1>GlassUI Overview</h1><button id="refreshBtn">↻ Refresh</button></header>
  <section class="stats">
<div class="card lime"><span>Revenue</span><strong id="rev">$48,290</strong></div>
<div class="card"><span>Active Users</span><strong id="usr">3,842</strong></div>
<div class="card"><span>Conversion</span><strong>4.6%</strong></div>
  </section>
</div>`,
      css: `:root {
  --bg: #f6f8f4; --bg-grad: radial-gradient(circle at 50% 0%, #ffffff 0%, #f3f7ee 55%, #e8eee1 100%);
  --fg: #11181c; --strong: #0b130e; --muted: #5b6b60;
  --card: #ffffff; --card-b: #dfe6dc; --accent-text: #3f6212;
  --glass: rgba(17,24,28,0.04); --glass-hover: rgba(17,24,28,0.08); --glass-b: rgba(17,24,28,0.12);
}
html.dark {
  --bg: #0e1416; --bg-grad: radial-gradient(circle at 50% 0%, #1c2824 0%, #0e1416 55%, #090d0f 100%);
  --fg: #f8fafc; --strong: #ffffff; --muted: #94a3b8;
  --card: #121a15; --card-b: #203026; --accent-text: #b7f24b;
  --glass: rgba(255,255,255,0.06); --glass-hover: rgba(255,255,255,0.1); --glass-b: rgba(255,255,255,0.12);
}
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--fg); margin: 0; padding: 2rem; }
header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
button { background: #b7f24b; color: #11181c; border: none; padding: 0.5rem 1rem; border-radius: 0.6rem; font-weight: 700; cursor: pointer; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; }
.card { background: var(--glass); border: 1px solid var(--glass-b); padding: 1.25rem; border-radius: 1rem; }
.card.lime { background: #b7f24b; color: #11181c; }
.card span { display: block; font-size: 0.8rem; opacity: 0.8; }
.card strong { display: block; font-size: 1.6rem; margin-top: 0.3rem; }`,
      js: `document.getElementById('refreshBtn').onclick = () => {
  document.getElementById('rev').textContent = '$' + (40000 + Math.floor(Math.random()*15000)).toLocaleString();
  document.getElementById('usr').textContent = (3000 + Math.floor(Math.random()*1800)).toLocaleString();
  console.log('Dashboard refreshed');
};`
    }
  ];

  // ============================================================
  // 2. STATE & STORAGE KEYS
  // ============================================================
  const STORAGE_KEYS = {
    SETTINGS: 'codecanvas_settings_v2',
    PROJECTS: 'codecanvas_projects_v2',
    CURRENT: 'codecanvas_current_v2',
    USERS: 'codecanvas_users_v2',
    SESSION: 'codecanvas_session_v2',
    REMEMBER_EMAIL: 'codecanvas_remember_email_v2'
  };

  const defaultSettings = {
    theme: 'light',
    uiFont: 'Inter',
    fontFamily: 'JetBrains Mono',
    fontSize: 13,
    lineHeight: 1.6,
    tabSize: 2,
    wordWrap: false,
    autoRun: true,
    debounceMs: 350,
    layout: 'split',
    viewport: 'desktop'
  };

  let settings = { ...defaultSettings, ...loadJSON(STORAGE_KEYS.SETTINGS, {}) };
  let projects = loadJSON(STORAGE_KEYS.PROJECTS, []);
  let currentCode = loadJSON(STORAGE_KEYS.CURRENT, {
    id: null,
    name: TEMPLATES[0].name,
    html: TEMPLATES[0].html,
    css: TEMPLATES[0].css,
    js: TEMPLATES[0].js
  });
  let currentUser = loadJSON(STORAGE_KEYS.SESSION, null);

  // ============================================================
  // CLOUD — same Supabase project and login as the Sweet Flowers site
  // (same email + password = same user; projects are saved per login and load on any device)
  // ============================================================
  const CLOUD_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const OLD_COMPANY_RE = /^(ACC-\d+|company_[A-Za-z0-9_]+)$/i;   // ids from the old Acacia company login
  const LAST_COMPANY_KEY = 'codecanvas_last_company_v1';
  const REMEMBER_COMPANY_KEY = 'codecanvas_remember_company_v1';
  const cloudDataKey = (cid) => 'codecanvas_cloud_v1_' + cid;
  const cloudReady = () => typeof AcaciaCloud !== 'undefined';
  const isCloudUser = () => !!(currentUser && CLOUD_ID_RE.test(String(currentUser.companyId || '')));

  function persistProjects() {
    saveJSON(STORAGE_KEYS.PROJECTS, projects);
    if (cloudReady() && isCloudUser()) {
      try { localStorage.setItem(cloudDataKey(currentUser.companyId), JSON.stringify({ projects })); } catch {}
    }
  }

  if (cloudReady()) {
    AcaciaCloud.init({ app: 'codecanvas', dataKey: cloudDataKey });
    AcaciaCloud.onRemote(
      () => {
        if (!isCloudUser()) return;
        try {
          const d = JSON.parse(localStorage.getItem(cloudDataKey(currentUser.companyId)) || 'null');
          if (d && Array.isArray(d.projects)) { projects = d.projects; saveJSON(STORAGE_KEYS.PROJECTS, projects); }
        } catch {}
      },
      () => { renderProjects(); }
    );
  }

  // Called when a user enters the app (login, sign-up or page reload). Returns 'ok' | 'local' | 'blocked:<message>'
  async function startCloudSession(user) {
    if (!cloudReady() || !user || !CLOUD_ID_RE.test(String(user.companyId || ''))) return 'local';
    const res = await AcaciaCloud.start(user);
    if (res !== 'ok') return res;
    let cloud = null;
    try { cloud = JSON.parse(localStorage.getItem(cloudDataKey(user.companyId)) || 'null'); } catch {}
    const cloudList = cloud && Array.isArray(cloud.projects) ? cloud.projects : [];
    const lastCo = localStorage.getItem(LAST_COMPANY_KEY);
    const legacy = !!lastCo && OLD_COMPANY_RE.test(lastCo);      // projects saved here before the move to the Sweet Flowers login are kept
    const mayUseLocal = !lastCo || lastCo === user.companyId || legacy;   // never mix another login's projects in
    let merged = cloudList.slice();
    if (mayUseLocal && (!cloudList.length || !lastCo || legacy)) {
      const byId = new Map(cloudList.map(p => [p.id, p]));
      projects.forEach(p => { const c = byId.get(p.id); if (!c || (p.updatedAt || 0) > (c.updatedAt || 0)) byId.set(p.id, p); });
      merged = Array.from(byId.values()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    }
    projects = merged;
    localStorage.setItem(LAST_COMPANY_KEY, user.companyId);
    persistProjects();
    renderProjects();
    return 'ok';
  }

  let activeLang = 'html';
  let runTimeout = null;
  let errorCount = 0;
  let warnCount = 0;
  let undoSnapshot = null;
  let activeFontLetter = 'ALL';

  // ============================================================
  // 3. DOM ELEMENTS
  // ============================================================
  const els = {
    htmlRoot: document.documentElement,
    sidebar: document.getElementById('sidebar'),
    toggleSidebarBtn: document.getElementById('toggle-sidebar-btn'),
    projectNameInput: document.getElementById('project-name-input'),
    toolbarProjectSelect: document.getElementById('toolbar-project-select'),
    globalSearchInput: document.getElementById('global-search-input'),
    runBtn: document.getElementById('run-btn'),
    saveBtn: document.getElementById('save-btn'),
    saveProjectBtn: document.getElementById('save-project-btn'),
    saveProjectModal: document.getElementById('save-project-modal'),
    saveModalTitle: document.getElementById('save-modal-title'),
    saveModalCloseBtn: document.getElementById('save-modal-close-btn'),
    saveModalCancelBtn: document.getElementById('save-modal-cancel-btn'),
    saveProjectForm: document.getElementById('save-project-form'),
    saveProjectNameInput: document.getElementById('save-project-name-input'),
    exportBtn: document.getElementById('export-btn'),
    resetBtn: document.getElementById('reset-btn'),
    askAiBtn: document.getElementById('ask-ai-btn'),
    aiModal: document.getElementById('ai-modal'),
    aiCloseBtn: document.getElementById('ai-close-btn'),
    textarea: document.getElementById('code-textarea'),
    lineNumbers: document.getElementById('line-numbers'),
    copyCodeBtn: document.getElementById('copy-code-btn'),
    prettifyBtn: document.getElementById('prettify-btn'),
    previewToggleBtn: document.getElementById('preview-toggle-btn'),
    runBtn: document.getElementById('run-btn'),
    editorSettingsShortcut: document.getElementById('editor-settings-shortcut'),
    iframe: document.getElementById('preview-iframe'),
    frameWrapper: document.getElementById('preview-frame-wrapper'),
    viewportLabel: document.getElementById('viewport-label'),
    workspace: document.getElementById('workspace'),
    editorPanel: document.getElementById('editor-panel'),
    previewPanel: document.getElementById('preview-panel'),
    resizer: document.getElementById('split-resizer'),
    consolePanel: document.getElementById('console-panel'),
    consoleLogs: document.getElementById('console-logs'),
    consoleBadge: document.getElementById('console-badge'),
    consoleSummaryText: document.getElementById('console-summary-text'),
    editorConsoleStripBtn: document.getElementById('editor-console-strip-btn'),
    toggleConsoleBtn: document.getElementById('toggle-console-btn'),
    clearConsoleBtn: document.getElementById('clear-console-btn'),
    closeConsoleBtn: document.getElementById('close-console-btn'),
    openTabBtn: document.getElementById('open-tab-btn'),
    templatesList: document.getElementById('templates-list'),
    projectsList: document.getElementById('projects-list'),
    newProjectBtn: document.getElementById('new-project-btn'),
    kpiProjectsCount: document.getElementById('kpi-projects-count'),
    kpiTemplatesCount: document.getElementById('kpi-templates-count'),
    kpiBuildsCount: document.getElementById('kpi-builds-count'),
    sidebarProjCount: document.getElementById('sidebar-proj-count'),
    settingTheme: document.getElementById('setting-theme'),
    settingUiFont: document.getElementById('setting-ui-font'),
    uiFontLabel: document.getElementById('ui-font-label'),
    settingFontFamily: document.getElementById('setting-font-family'),
    editorFontLabel: document.getElementById('editor-font-label'),
    fontPreviewName: document.getElementById('font-preview-name'),
    fontPreviewSample: document.getElementById('font-preview-sample'),
    fontPickerTarget: document.getElementById('font-picker-target'),
    fontSearchInput: document.getElementById('font-search-input'),
    fontLetterChips: document.getElementById('font-letter-chips'),
    fontLibraryList: document.getElementById('font-library-list'),
    resetSettingsBtn: document.getElementById('reset-settings-btn'),
    settingFontSize: document.getElementById('setting-font-size'),
    fontSizeValue: document.getElementById('font-size-value'),
    settingLineHeight: document.getElementById('setting-line-height'),
    lineHeightValue: document.getElementById('line-height-value'),
    settingTabSize: document.getElementById('setting-tab-size'),
    settingWordWrap: document.getElementById('setting-word-wrap'),
    settingAutoRun: document.getElementById('setting-auto-run'),
    settingDebounce: document.getElementById('setting-debounce'),
    debounceValue: document.getElementById('debounce-value'),
    statusLang: document.getElementById('status-lang'),
    statusLines: document.getElementById('status-lines'),
    statusAutoRefreshBtn: document.getElementById('status-auto-refresh-btn'),
    autoRefreshLabel: document.getElementById('auto-refresh-label'),
    statusFontBtn: document.getElementById('status-font-btn'),
    statusResponsiveBtn: document.getElementById('status-responsive-btn'),
    toastContainer: document.getElementById('toast-container'),
    toastMessage: document.getElementById('toast-message'),
    toastAction: document.getElementById('toast-action'),
    authBtn: document.getElementById('auth-btn'),
    authAvatar: document.getElementById('auth-avatar'),
    authIcon: document.getElementById('auth-icon'),
    authLabel: document.getElementById('auth-label'),
    headerLogoutBtn: document.getElementById('header-logout-btn'),
    dashboardBtn: document.getElementById('dashboard-btn'),
    dashboardModal: document.getElementById('dashboard-modal'),
    dashWelcome: document.getElementById('dash-welcome'),
    dashCloseBtn: document.getElementById('dash-close-btn'),
    dashNewProjectBtn: document.getElementById('dash-new-project-btn'),
    dashStatProjects: document.getElementById('dash-stat-projects'),
    dashStatTemplates: document.getElementById('dash-stat-templates'),
    dashStatFont: document.getElementById('dash-stat-font'),
    dashStatTheme: document.getElementById('dash-stat-theme'),
    dashProjectsList: document.getElementById('dash-projects-list'),
    authModal: document.getElementById('auth-modal'),
    authCloseBtn: document.getElementById('auth-close-btn'),
    profileAvatar: document.getElementById('profile-avatar'),
    profileName: document.getElementById('profile-name'),
    profileEmail: document.getElementById('profile-email'),
    authLogoutBtn: document.getElementById('auth-logout-btn'),
    authGate: document.getElementById('auth-gate'),
    gateHeroTitle: document.getElementById('gate-hero-title'),
    gateFormTitle: document.getElementById('gate-form-title'),
    gateTabLogin: document.getElementById('gate-tab-login'),
    gateTabSignup: document.getElementById('gate-tab-signup'),
    gateAuthForm: document.getElementById('gate-auth-form'),
    gateNameWrap: document.getElementById('gate-name-wrap'),
    gateNameInput: document.getElementById('gate-name-input'),
    gateCompanyInput: document.getElementById('gate-company-input'),
    gateEmailInput: document.getElementById('gate-email-input'),
    gatePasswordInput: document.getElementById('gate-password-input'),
    gateRoleInput: document.getElementById('gate-role-input'),
    gateRememberWrap: document.getElementById('gate-remember-wrap'),
    gateRememberInput: document.getElementById('gate-remember-input'),
    gateErrorMsg: document.getElementById('gate-error-msg'),
    gateSubmitBtn: document.getElementById('gate-submit-btn'),
    gateSwitchLink: document.getElementById('gate-switch-link'),
    settingsAddUserForm: document.getElementById('settings-add-user-form'),
    suName: document.getElementById('su-name'),
    suEmail: document.getElementById('su-email'),
    suPassword: document.getElementById('su-password'),
    suRole: document.getElementById('su-role'),
    suRightEdit: document.getElementById('su-right-edit'),
    suRightSave: document.getElementById('su-right-save'),
    suRightExport: document.getElementById('su-right-export'),
    suRightManage: document.getElementById('su-right-manage'),
    settingsUsersList: document.getElementById('settings-users-list'),
    settingsUsersCount: document.getElementById('settings-users-count')
  };

  // ============================================================
  // 4. HELPERS
  // ============================================================
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  let toastTimer = null;
  function showToast(msg, actionLabel = null, onAction = null) {
    clearTimeout(toastTimer);
    els.toastMessage.textContent = msg;
    if (actionLabel && onAction) {
      els.toastAction.textContent = actionLabel;
      els.toastAction.classList.remove('hidden');
      els.toastAction.onclick = () => {
        onAction();
        els.toastContainer.classList.add('hidden');
      };
    } else {
      els.toastAction.classList.add('hidden');
    }
    els.toastContainer.classList.remove('hidden');
    toastTimer = setTimeout(() => els.toastContainer.classList.add('hidden'), actionLabel ? 5000 : 2500);
  }

  function updateKPIs() {
    const count = Math.max(1, projects.length);
    els.kpiProjectsCount.textContent = count;
    els.kpiTemplatesCount.textContent = TEMPLATES.length;
    els.sidebarProjCount.textContent = `(${projects.length})`;
    els.kpiBuildsCount.textContent = 128 + projects.length;
  }

  function populateToolbarProjectSelect() {
    els.toolbarProjectSelect.innerHTML = '';
    const tplGroup = document.createElement('optgroup');
    tplGroup.label = 'Starter Templates';
    TEMPLATES.forEach(t => {
      const opt = document.createElement('option');
      opt.value = 'tpl:' + t.id;
      opt.textContent = 'Project: ' + t.name;
      if (!currentCode.id && currentCode.name === t.name) opt.selected = true;
      tplGroup.appendChild(opt);
    });
    els.toolbarProjectSelect.appendChild(tplGroup);

    if (projects.length > 0) {
      const projGroup = document.createElement('optgroup');
      projGroup.label = 'Saved Projects';
      projects.forEach(p => {
        const opt = document.createElement('option');
        opt.value = 'proj:' + p.id;
        opt.textContent = 'Saved: ' + p.name;
        if (currentCode.id === p.id) opt.selected = true;
        projGroup.appendChild(opt);
      });
      els.toolbarProjectSelect.appendChild(projGroup);
    }
  }

  // ============================================================
  // 5. THEME & SIDEBAR NAVIGATION
  // ============================================================
  const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(mode) {
    settings.theme = mode;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    const isDark = mode === 'dark' || (mode === 'system' && systemDarkQuery.matches);
    els.htmlRoot.classList.toggle('dark', isDark);
    if (typeof runPreview === 'function' && els.iframe && els.iframe.srcdoc) runPreview();

    document.querySelectorAll('.theme-btn').forEach(btn => {
      const active = btn.dataset.theme === mode;
      btn.classList.toggle('bg-[#b7f24b]', active);
      btn.classList.toggle('text-[#11181c]', active);
    });
    els.settingTheme.value = mode;
  }
  systemDarkQuery.addEventListener('change', () => {
    if (settings.theme === 'system') applyTheme('system');
  });

  function switchSideTab(target) {
    document.querySelectorAll('.side-nav-btn').forEach(btn => {
      const active = btn.dataset.sideTab === target;
      btn.style.backgroundColor = active ? 'var(--bg-panel-alt)' : 'transparent';
      btn.style.color = active ? 'var(--text-primary)' : 'var(--text-secondary)';
    });
    document.querySelectorAll('.side-panel').forEach(p => p.classList.add('hidden'));
    const panel = document.getElementById(`side-panel-${target}`);
    if (panel) panel.classList.remove('hidden');
  }

  // ============================================================
  // 6. A–Y FONT LIBRARY (62 FONTS)
  // ============================================================
  function populateFontDropdowns() {
    let html = '';
    FONT_LIBRARY.forEach(g => {
      html += `<optgroup label="${g.letter}">`;
      g.fonts.forEach(f => { html += `<option value="${f}">${f}</option>`; });
      html += `</optgroup>`;
    });
    els.settingUiFont.innerHTML = html;
    els.settingFontFamily.innerHTML = html;
  }

  function renderLetterChips() {
    const letters = ['ALL', ...FONT_LIBRARY.map(g => g.letter)];
    els.fontLetterChips.innerHTML = '';
    letters.forEach(letter => {
      const chip = document.createElement('button');
      const active = activeFontLetter === letter;
      chip.textContent = letter;
      chip.className = `px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors ${
        active ? 'bg-[#b7f24b] text-[#11181c]' : 'bg-black/5 dark:bg-white/10 hover:bg-lime-400/20'
      }`;
      chip.onclick = () => {
        activeFontLetter = letter;
        renderLetterChips();
        renderFontLibraryList();
      };
      els.fontLetterChips.appendChild(chip);
    });
  }

  function renderFontLibraryList() {
    const q = (els.fontSearchInput.value || '').trim().toLowerCase();
    const target = els.fontPickerTarget.value;
    const activeFont = target === 'ui' ? settings.uiFont : settings.fontFamily;
    els.fontLibraryList.innerHTML = '';
    let count = 0;

    FONT_LIBRARY.forEach(group => {
      if (activeFontLetter !== 'ALL' && group.letter !== activeFontLetter) return;
      const matches = group.fonts.filter(f => f.toLowerCase().includes(q));
      if (!matches.length) return;

      const hdr = document.createElement('div');
      hdr.className = 'px-2 py-0.5 text-[10px] font-bold uppercase opacity-60';
      hdr.textContent = group.letter;
      els.fontLibraryList.appendChild(hdr);

      matches.forEach(font => {
        count++;
        const btn = document.createElement('button');
        const selected = activeFont === font;
        btn.className = `w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs hover:bg-lime-400/15 transition-colors ${selected ? 'bg-lime-400/25 font-semibold' : ''}`;
        btn.innerHTML = `<span style="font-family:${toFontStack(font, false)}">${font}</span>${selected ? '<span>✓</span>' : ''}`;
        btn.onmouseenter = () => {
          els.fontPreviewName.textContent = font;
          els.fontPreviewSample.style.fontFamily = toFontStack(font, false);
        };
        btn.onclick = () => {
          if (target === 'ui') settings.uiFont = font;
          else settings.fontFamily = font;
          applyEditorSettings();
          renderFontLibraryList();
          showToast(`${target === 'ui' ? 'UI' : 'Editor'} font set to ${font}`);
        };
        els.fontLibraryList.appendChild(btn);
      });
    });

    if (!count) {
      els.fontLibraryList.innerHTML = `<div class="p-3 text-center text-[11px] opacity-60">No matching fonts found.</div>`;
    }
  }

  // ============================================================
  // 7. EDITOR LOGIC
  // ============================================================
  function updateLineNumbers() {
    const lines = els.textarea.value.split('\n').length;
    const nums = [];
    for (let i = 1; i <= lines; i++) nums.push(i);
    els.lineNumbers.innerHTML = nums.join('<br>');
    els.statusLines.textContent = `${lines} ${lines === 1 ? 'line' : 'lines'}`;
  }

  function applyEditorSettings() {
    const uiStack = toFontStack(settings.uiFont, false);
    const editorStack = toFontStack(settings.fontFamily, true);
    document.documentElement.style.setProperty('--ui-font', uiStack);
    document.body.style.fontFamily = uiStack;

    els.textarea.style.fontFamily = editorStack;
    els.textarea.style.fontSize = `${settings.fontSize}px`;
    els.textarea.style.lineHeight = settings.lineHeight;
    els.textarea.style.tabSize = settings.tabSize;
    els.textarea.style.whiteSpace = settings.wordWrap ? 'pre-wrap' : 'pre';

    els.lineNumbers.style.fontFamily = editorStack;
    els.lineNumbers.style.fontSize = `${settings.fontSize}px`;
    els.lineNumbers.style.lineHeight = settings.lineHeight;

    els.uiFontLabel.textContent = settings.uiFont;
    els.settingUiFont.value = settings.uiFont;
    els.editorFontLabel.textContent = settings.fontFamily;
    els.settingFontFamily.value = settings.fontFamily;
    els.fontSizeValue.textContent = `${settings.fontSize}px`;
    els.lineHeightValue.textContent = settings.lineHeight;
    els.debounceValue.textContent = `${settings.debounceMs}ms`;
    els.settingFontSize.value = settings.fontSize;
    els.settingLineHeight.value = settings.lineHeight;
    els.settingTabSize.value = settings.tabSize;
    els.settingWordWrap.checked = settings.wordWrap;
    els.settingAutoRun.checked = settings.autoRun;
    els.settingDebounce.value = settings.debounceMs;
    els.autoRefreshLabel.textContent = settings.autoRun ? 'ON' : 'OFF';

    saveJSON(STORAGE_KEYS.SETTINGS, settings);
  }

  function switchLang(lang) {
    activeLang = lang;
    els.textarea.value = currentCode[lang] || '';
    els.statusLang.textContent = lang.toUpperCase();

    document.querySelectorAll('.lang-tab').forEach(tab => {
      const active = tab.dataset.lang === lang;
      tab.classList.toggle('bg-white/10', active);
      tab.classList.toggle('text-white', active);
      tab.classList.toggle('text-slate-400', !active);
      const dot = tab.querySelector('.lang-dot');
      if (dot) dot.classList.toggle('hidden', !active);
    });
    document.querySelectorAll('.file-tree-btn').forEach(btn => {
      const active = btn.dataset.fileLang === lang;
      btn.style.backgroundColor = active ? 'var(--bg-panel-alt)' : 'transparent';
    });
    updateLineNumbers();
  }

  els.textarea.addEventListener('scroll', () => {
    els.lineNumbers.scrollTop = els.textarea.scrollTop;
  });

  els.textarea.addEventListener('input', () => {
    currentCode[activeLang] = els.textarea.value;
    saveJSON(STORAGE_KEYS.CURRENT, currentCode);
    updateLineNumbers();
    if (settings.autoRun) {
      clearTimeout(runTimeout);
      runTimeout = setTimeout(runPreview, settings.debounceMs || 350);
    }
  });

  els.textarea.addEventListener('keydown', (e) => {
    const s = els.textarea.selectionStart;
    const end = els.textarea.selectionEnd;
    const val = els.textarea.value;

    if (e.key === 'Tab') {
      e.preventDefault();
      const spaces = ' '.repeat(Number(settings.tabSize) || 2);
      els.textarea.value = val.substring(0, s) + spaces + val.substring(end);
      els.textarea.selectionStart = els.textarea.selectionEnd = s + spaces.length;
      els.textarea.dispatchEvent(new Event('input'));
      return;
    }

    // Auto-close brackets and quotes
    const pairs = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'", '`': '`' };
    const closingChars = Object.values(pairs);

    if (pairs[e.key]) {
      // Skip over existing closing quote if typing the same quote
      if ((e.key === '"' || e.key === "'" || e.key === '`') && val[s] === e.key && s === end) {
        e.preventDefault();
        els.textarea.selectionStart = els.textarea.selectionEnd = s + 1;
        return;
      }
      e.preventDefault();
      const selected = val.substring(s, end);
      const close = pairs[e.key];
      els.textarea.value = val.substring(0, s) + e.key + selected + close + val.substring(end);
      els.textarea.selectionStart = s + 1;
      els.textarea.selectionEnd = s + 1 + selected.length;
      els.textarea.dispatchEvent(new Event('input'));
      return;
    }

    // Skip over closing bracket/quote if already right after cursor
    if (closingChars.includes(e.key) && s === end && val[s] === e.key) {
      e.preventDefault();
      els.textarea.selectionStart = els.textarea.selectionEnd = s + 1;
      return;
    }

    // Auto-close HTML tags when typing '>'
    if (e.key === '>' && activeLang === 'html' && s === end) {
      const before = val.substring(0, s);
      const match = before.match(/<([a-zA-Z][a-zA-Z0-9-]*)(?:\s[^<>]*?)?$/);
      const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
      if (match && !before.endsWith('/') && !voidTags.has(match[1].toLowerCase())) {
        e.preventDefault();
        const tag = match[1];
        const closing = `></${tag}>`;
        els.textarea.value = before + closing + val.substring(end);
        els.textarea.selectionStart = els.textarea.selectionEnd = s + 1;
        els.textarea.dispatchEvent(new Event('input'));
        return;
      }
    }
  });

  // ============================================================
  // 8. LIVE PREVIEW & CONSOLE
  // ============================================================
  function buildCombinedDocument(hook = true) {
    const consoleScript = hook ? `<script>
(function(){
  const send = (type, args) => {
try {
  window.parent.postMessage({
    source: 'codecanvas-preview',
    type,
    payload: Array.from(args).map(a => typeof a === 'object' && a !== null ? JSON.stringify(a) : String(a)).join(' ')
  }, '*');
} catch {}
  };
  ['log','warn','error','info'].forEach(lvl => {
const orig = console[lvl];
console[lvl] = function(...args){ send(lvl, args); if(orig) orig.apply(console, args); };
  });
  window.addEventListener('error', e => send('error', [e.message + (e.lineno ? ' (line '+e.lineno+')' : '')]));
})();
<\/script>` : '';

    const previewDark = document.documentElement.classList.contains('dark');
    return `<!DOCTYPE html>
<html lang="en" class="${previewDark ? 'dark' : ''}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${currentCode.name || 'AcaciCanvas Preview'}</title>
  <style>html{color-scheme:${previewDark ? 'dark' : 'light'};background:${previewDark ? '#0e1416' : '#ffffff'};}</style>
  <style>${resolveAssets(currentCode.css || '')}</style>
  ${consoleScript}
</head>
<body>
${resolveAssets(currentCode.html || '')}
<script>try { ${resolveAssets(currentCode.js || '')} } catch (err) { console.error(err.message); }<\/script>
</body>
</html>`;
  }

  function updateConsoleSummary() {
    els.consoleSummaryText.textContent = `Compilation successful (0.24s) · ${errorCount} errors, ${warnCount} warnings`;
    if (errorCount > 0) {
      els.consoleBadge.textContent = errorCount;
      els.consoleBadge.classList.remove('hidden');
    } else {
      els.consoleBadge.classList.add('hidden');
    }
  }

  function runPreview() {
    errorCount = 0;
    warnCount = 0;
    updateConsoleSummary();
    els.iframe.srcdoc = buildCombinedDocument(true);
  }

  window.addEventListener('message', (e) => {
    if (!e.data || e.data.source !== 'codecanvas-preview') return;
    const { type, payload } = e.data;
    if (type === 'error') errorCount++;
    if (type === 'warn') warnCount++;
    updateConsoleSummary();

    const row = document.createElement('div');
    const map = {
      log: 'text-emerald-200',
      info: 'text-sky-300',
      warn: 'text-amber-300',
      error: 'text-rose-400 font-semibold'
    };
    row.className = `${map[type] || map.log} break-words border-b border-white/5 pb-0.5`;
    row.textContent = `[${type.toUpperCase()}] ${payload}`;
    els.consoleLogs.appendChild(row);
    els.consoleLogs.scrollTop = els.consoleLogs.scrollHeight;
  });

  // ============================================================
  // 9. VIEWPORT & DRAG RESIZER
  // ============================================================
  function applyViewport(vp) {
    settings.viewport = vp;
    saveJSON(STORAGE_KEYS.SETTINGS, settings);
    document.querySelectorAll('.viewport-btn').forEach(btn => {
      const active = btn.dataset.viewport === vp;
      btn.style.backgroundColor = active ? 'var(--bg-panel)' : 'transparent';
      btn.style.color = active ? 'var(--text-primary)' : 'var(--text-muted)';
      btn.classList.toggle('shadow-sm', active);
      btn.classList.toggle('font-semibold', active);
    });
    if (vp === 'desktop') {
      els.frameWrapper.style.width = '100%';
      els.viewportLabel.textContent = 'Desktop (1280px)';
    } else if (vp === 'tablet') {
      els.frameWrapper.style.width = '768px';
      els.frameWrapper.style.maxWidth = '100%';
      els.viewportLabel.textContent = 'Tablet (768px)';
    } else {
      els.frameWrapper.style.width = '375px';
      els.frameWrapper.style.maxWidth = '100%';
      els.viewportLabel.textContent = 'Mobile (375px)';
    }
  }

  let isResizing = false;
  els.resizer.addEventListener('mousedown', () => {
    isResizing = true;
    document.body.classList.add('is-resizing');
    els.resizer.classList.add('dragging');
  });
  window.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    const rect = els.workspace.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    els.editorPanel.style.width = `${Math.max(22, Math.min(78, pct))}%`;
  });
  window.addEventListener('mouseup', () => {
    if (!isResizing) return;
    isResizing = false;
    document.body.classList.remove('is-resizing');
    els.resizer.classList.remove('dragging');
  });

  // ============================================================
  // 10. TEMPLATES & PROJECTS
  // ============================================================
  function renderTemplates() {
    els.templatesList.innerHTML = '';
    TEMPLATES.forEach(tpl => {
      const btn = document.createElement('button');
      btn.className = 'w-full text-left p-2 rounded-xl border hover:border-lime-500/70 transition-all';
      btn.style.borderColor = 'var(--border-color)';
      btn.innerHTML = `<div class="text-xs font-semibold">${tpl.name}</div><div class="text-[10px] mt-0.5 opacity-70">${tpl.desc}</div>`;
      btn.onclick = () => {
        currentCode = { id: null, name: tpl.name, html: tpl.html, css: tpl.css, js: tpl.js };
        els.projectNameInput.value = currentCode.name;
        saveJSON(STORAGE_KEYS.CURRENT, currentCode);
        switchLang(activeLang);
        runPreview();
        populateToolbarProjectSelect();
        showToast(`Loaded "${tpl.name}"`);
      };
      els.templatesList.appendChild(btn);
    });
  }

  function renderProjects() {
    els.projectsList.innerHTML = '';
    updateKPIs();
    populateToolbarProjectSelect();
    if (!projects.length) {
      els.projectsList.innerHTML = `<p class="text-[11px] italic px-1 opacity-60">No saved projects yet. Click Save Project above.</p>`;
      return;
    }
    projects.forEach(proj => {
      const row = document.createElement('div');
      row.className = 'p-2 rounded-xl border hover:border-lime-500/60 space-y-1.5';
      row.style.borderColor = 'var(--border-color)';
      row.innerHTML = `
        <button class="open-proj w-full text-left min-w-0">
          <div class="text-xs font-semibold truncate">${proj.name}</div>
          <div class="text-[10px] opacity-60">${new Date(proj.updatedAt).toLocaleDateString()}</div>
        </button>
        <div class="flex items-center gap-1 pt-1 border-t" style="border-color: var(--border-color);">
          <button type="button" class="edit-proj flex-1 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-lime-400/25 text-[10px] font-semibold transition-colors" title="Edit / Rename Project">Edit</button>
          <button type="button" class="email-proj flex-1 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 text-[10px] font-semibold transition-colors" title="Email Project">Email</button>
          <button type="button" class="del-proj flex-1 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-[10px] font-semibold transition-colors" title="Delete Project">Delete</button>
        </div>
      `;
      row.querySelector('.open-proj').onclick = () => {
        currentCode = { ...proj };
        els.projectNameInput.value = currentCode.name;
        saveJSON(STORAGE_KEYS.CURRENT, currentCode);
        switchLang(activeLang);
        runPreview();
        populateToolbarProjectSelect();
        showToast(`Opened "${proj.name}"`);
      };
      row.querySelector('.edit-proj').onclick = (e) => {
        e.stopPropagation();
        currentCode = { ...proj };
        els.projectNameInput.value = currentCode.name;
        saveJSON(STORAGE_KEYS.CURRENT, currentCode);
        switchLang(activeLang);
        runPreview();
        openSaveProjectModal(proj.id, proj.name);
      };
      row.querySelector('.email-proj').onclick = (e) => {
        e.stopPropagation();
        const subject = encodeURIComponent(`AcaciCanvas Project: ${proj.name}`);
        const body = encodeURIComponent(
          `Project: ${proj.name}\n\n--- HTML ---\n${proj.html || ''}\n\n--- CSS ---\n${proj.css || ''}\n\n--- JS ---\n${proj.js || ''}`
        );
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
        showToast(`Opened email draft for "${proj.name}"`);
      };
      row.querySelector('.del-proj').onclick = (e) => {
        e.stopPropagation();
        projects = projects.filter(p => p.id !== proj.id);
        persistProjects();
        renderProjects();
        showToast(`Deleted "${proj.name}"`);
      };
      els.projectsList.appendChild(row);
    });
  }

  let editingProjectId = null;
  function openSaveProjectModal(projId = null, defaultName = '') {
    editingProjectId = projId;
    els.saveModalTitle.textContent = projId ? 'Edit / Rename Project' : 'Save Project';
    els.saveProjectNameInput.value = defaultName || els.projectNameInput.value.trim() || 'Untitled Project';
    els.saveProjectModal.classList.remove('hidden');
    els.saveProjectModal.classList.add('flex');
    setTimeout(() => els.saveProjectNameInput.select(), 50);
  }
  function closeSaveProjectModal() {
    els.saveProjectModal.classList.add('hidden');
    els.saveProjectModal.classList.remove('flex');
    editingProjectId = null;
  }

  function saveCurrentProject(customName = null) {
    if (customName !== null) {
      currentCode.name = customName.trim() || 'Untitled Project';
      els.projectNameInput.value = currentCode.name;
    } else {
      currentCode.name = els.projectNameInput.value.trim() || 'Untitled Project';
    }
    const now = Date.now();
    const targetId = editingProjectId || currentCode.id;
    if (targetId) {
      currentCode.id = targetId;
      const idx = projects.findIndex(p => p.id === targetId);
      if (idx >= 0) projects[idx] = { ...currentCode, updatedAt: now };
      else projects.unshift({ ...currentCode, updatedAt: now });
    } else {
      currentCode.id = 'proj_' + now;
      projects.unshift({ ...currentCode, updatedAt: now });
    }
    persistProjects();
    saveJSON(STORAGE_KEYS.CURRENT, currentCode);
    renderProjects();
    showToast(`Saved "${currentCode.name}"`);
  }

  // ============================================================
  // 11. EVENT LISTENERS
  // ============================================================
  els.toggleSidebarBtn.addEventListener('click', () => els.sidebar.classList.toggle('collapsed'));
  document.querySelectorAll('.side-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchSideTab(btn.dataset.sideTab));
  });
  document.querySelectorAll('.file-tree-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLang(btn.dataset.fileLang));
  });
  document.querySelectorAll('.comp-mock-btn').forEach(btn => {
    btn.addEventListener('click', () => showToast(`Opened ${btn.textContent.trim()} in explorer`));
  });
  document.querySelectorAll('.lang-tab').forEach(tab => {
    tab.addEventListener('click', () => switchLang(tab.dataset.lang));
  });
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
  });
  document.querySelectorAll('.viewport-btn').forEach(btn => {
    btn.addEventListener('click', () => applyViewport(btn.dataset.viewport));
  });

  els.toolbarProjectSelect.addEventListener('change', (e) => {
    const [kind, id] = e.target.value.split(':');
    if (kind === 'tpl') {
      const tpl = TEMPLATES.find(t => t.id === id);
      if (tpl) {
        currentCode = { id: null, name: tpl.name, html: tpl.html, css: tpl.css, js: tpl.js };
        els.projectNameInput.value = currentCode.name;
        saveJSON(STORAGE_KEYS.CURRENT, currentCode);
        switchLang(activeLang);
        runPreview();
        showToast(`Switched to "${tpl.name}"`);
      }
    } else {
      const proj = projects.find(p => p.id === id);
      if (proj) {
        currentCode = { ...proj };
        els.projectNameInput.value = currentCode.name;
        saveJSON(STORAGE_KEYS.CURRENT, currentCode);
        switchLang(activeLang);
        runPreview();
        showToast(`Opened "${proj.name}"`);
      }
    }
  });

  els.globalSearchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) return;
    if (q.includes('css')) switchLang('css');
    else if (q.includes('js') || q.includes('script')) switchLang('js');
    else if (q.includes('html')) switchLang('html');
    else if (q.includes('font')) {
      els.sidebar.classList.remove('collapsed');
      switchSideTab('fonts');
      els.fontSearchInput.value = q.replace('font', '').trim();
      renderFontLibraryList();
    }
  });

  els.copyCodeBtn.addEventListener('click', () => {
    const ta = els.textarea;
    const prevStart = ta.selectionStart, prevEnd = ta.selectionEnd;
    ta.select();
    document.execCommand('copy');
    ta.setSelectionRange(prevStart, prevEnd);
    showToast(`Copied ${activeLang.toUpperCase()} to clipboard`);
  });

  els.prettifyBtn.addEventListener('click', () => {
    els.textarea.value = els.textarea.value
      .split('\n')
      .map(line => line.replace(/\s+$/, ''))
      .join('\n')
      .trim() + '\n';
    els.textarea.dispatchEvent(new Event('input'));
    showToast('Code formatted');
  });

  els.previewToggleBtn.addEventListener('click', () => {
    els.previewPanel.classList.toggle('hidden');
    els.resizer.classList.toggle('hidden');
    if (els.previewPanel.classList.contains('hidden')) {
      els.editorPanel.style.width = '100%';
    } else {
      els.editorPanel.style.width = '50%';
    }
  });
  function runCode() {
    if (els.previewPanel.classList.contains('hidden')) {   // make sure the preview is showing
      els.previewPanel.classList.remove('hidden');
      els.resizer.classList.remove('hidden');
      els.editorPanel.style.width = '50%';
    }
    runPreview();
    showToast('Ran ' + (currentCode.name || 'project'));
  }
  els.runBtn.addEventListener('click', runCode);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(); }
  });
  function toggleConsolePanel() {
    const isHidden = els.consolePanel.classList.toggle('hidden');
    els.consolePanel.classList.toggle('flex', !isHidden);
  }

  els.toggleConsoleBtn.addEventListener('click', toggleConsolePanel);
  els.editorConsoleStripBtn.addEventListener('click', toggleConsolePanel);
  els.closeConsoleBtn.addEventListener('click', () => {
    els.consolePanel.classList.add('hidden');
    els.consolePanel.classList.remove('flex');
  });
  els.clearConsoleBtn.addEventListener('click', () => {
    els.consoleLogs.innerHTML = '';
    errorCount = 0; warnCount = 0;
    updateConsoleSummary();
  });

  els.statusAutoRefreshBtn.addEventListener('click', () => {
    settings.autoRun = !settings.autoRun;
    applyEditorSettings();
    showToast(`Auto-Refresh ${settings.autoRun ? 'ON' : 'OFF'}`);
  });

  els.statusFontBtn.addEventListener('click', () => {
    els.sidebar.classList.remove('collapsed');
    switchSideTab('fonts');
  });

  els.statusResponsiveBtn.addEventListener('click', () => {
    const next = settings.viewport === 'desktop' ? 'tablet' : settings.viewport === 'tablet' ? 'mobile' : 'desktop';
    applyViewport(next);
  });

  els.openTabBtn.addEventListener('click', () => {
    const blob = new Blob([buildCombinedDocument(false)], { type: 'text/html' });
    window.open(URL.createObjectURL(blob), '_blank');
  });

  els.runBtn.addEventListener('click', () => {
    runPreview();
    showToast('Build executed');
  });
  els.saveBtn.addEventListener('click', () => saveCurrentProject());
  els.saveProjectBtn.addEventListener('click', () => openSaveProjectModal(null, els.projectNameInput.value));
  els.saveModalCloseBtn.addEventListener('click', closeSaveProjectModal);
  els.saveModalCancelBtn.addEventListener('click', closeSaveProjectModal);
  els.saveProjectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    saveCurrentProject(els.saveProjectNameInput.value);
    closeSaveProjectModal();
  });

  els.exportBtn.addEventListener('click', () => {
    const blob = new Blob([buildCombinedDocument(false)], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'index.html'; a.click();
    URL.revokeObjectURL(url);
    showToast('Exported index.html');
  });

  els.resetBtn.addEventListener('click', () => {
    undoSnapshot = { ...currentCode };
    currentCode = { ...currentCode, html: '', css: '', js: '' };
    saveJSON(STORAGE_KEYS.CURRENT, currentCode);
    switchLang(activeLang);
    runPreview();
    showToast('Editor cleared', 'Undo', () => {
      if (undoSnapshot) {
        currentCode = { ...undoSnapshot };
        saveJSON(STORAGE_KEYS.CURRENT, currentCode);
        switchLang(activeLang);
        runPreview();
        showToast('Restored previous code');
      }
    });
  });

  els.newProjectBtn.addEventListener('click', () => {
    currentCode = { id: null, name: 'Untitled Project', html: '', css: '', js: '' };
    els.projectNameInput.value = currentCode.name;
    saveJSON(STORAGE_KEYS.CURRENT, currentCode);
    switchLang('html');
    runPreview();
    showToast('Created new project');
  });

  // Ask AI Modal
  els.askAiBtn.addEventListener('click', () => {
    els.aiModal.classList.remove('hidden');
    els.aiModal.classList.add('flex');
  });
  els.aiCloseBtn.addEventListener('click', () => {
    els.aiModal.classList.add('hidden');
    els.aiModal.classList.remove('flex');
  });
  const AI_SNIPPETS = {
    'hero-badge': `\n<span class="pill">NEW RELEASE v2.4</span>\n`,
    'cta-row': `\n<div class="cta-row">\n  <button class="btn-lime">Get Started Free</button>\n  <button class="btn-dark">▶ Watch Demo</button>\n</div>\n`,
    'stats-strip': `\n<div class="metrics">\n  <div class="metric"><strong>10x</strong><span>Faster</span></div>\n  <div class="metric"><strong>99.9%</strong><span>Uptime</span></div>\n  <div class="metric"><strong>12k+</strong><span>Stars</span></div>\n</div>\n`
  };
  document.querySelectorAll('.ai-insert-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchLang('html');
      currentCode.html += AI_SNIPPETS[btn.dataset.aiInsert] || '';
      els.textarea.value = currentCode.html;
      saveJSON(STORAGE_KEYS.CURRENT, currentCode);
      updateLineNumbers();
      runPreview();
      els.aiModal.classList.add('hidden');
      els.aiModal.classList.remove('flex');
      showToast('AI snippet inserted!');
    });
  });

  // Settings Bindings
  els.settingTheme.addEventListener('change', (e) => applyTheme(e.target.value));
  els.settingUiFont.addEventListener('change', (e) => { settings.uiFont = e.target.value; applyEditorSettings(); });
  els.settingFontFamily.addEventListener('change', (e) => { settings.fontFamily = e.target.value; applyEditorSettings(); });
  els.fontPickerTarget.addEventListener('change', renderFontLibraryList);
  els.fontSearchInput.addEventListener('input', renderFontLibraryList);
  els.settingFontSize.addEventListener('input', (e) => { settings.fontSize = Number(e.target.value); applyEditorSettings(); });
  els.settingLineHeight.addEventListener('input', (e) => { settings.lineHeight = Number(e.target.value); applyEditorSettings(); });
  els.settingTabSize.addEventListener('change', (e) => { settings.tabSize = Number(e.target.value); applyEditorSettings(); });
  els.settingWordWrap.addEventListener('change', (e) => { settings.wordWrap = e.target.checked; applyEditorSettings(); });
  els.settingAutoRun.addEventListener('change', (e) => { settings.autoRun = e.target.checked; applyEditorSettings(); });
  els.settingDebounce.addEventListener('input', (e) => { settings.debounceMs = Number(e.target.value); applyEditorSettings(); });
  els.resetSettingsBtn.addEventListener('click', () => {
    settings = { ...defaultSettings };
    applyTheme(settings.theme);
    applyEditorSettings();
    applyViewport(settings.viewport);
    renderFontLibraryList();
    showToast('Settings reset');
  });

  els.projectNameInput.addEventListener('change', () => {
    currentCode.name = els.projectNameInput.value.trim() || 'Untitled Project';
    saveJSON(STORAGE_KEYS.CURRENT, currentCode);
    populateToolbarProjectSelect();
  });

  // Components Tab Snippet Buttons
  document.querySelectorAll('.snippet-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const map = {
        badge: '\n<span class="pill">NEW FEATURE</span>\n',
        button: '\n<button class="btn-lime">Get Started</button>\n',
        card: '\n<div class="metric"><strong>99.9%</strong><span>Uptime</span></div>\n'
      };
      switchLang('html');
      currentCode.html += map[btn.dataset.snippet] || '';
      els.textarea.value = currentCode.html;
      saveJSON(STORAGE_KEYS.CURRENT, currentCode);
      updateLineNumbers();
      runPreview();
      showToast('Component snippet inserted');
    });
  });

  // Global Shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runPreview(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveCurrentProject(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); els.sidebar.classList.toggle('collapsed'); }
  });

  // ============================================================
  // 12. AUTH & DASHBOARD
  // ============================================================
  function updateAuthUI() {
    if (currentUser) {
      const initial = (currentUser.name || 'G').charAt(0).toUpperCase();
      els.authAvatar.textContent = initial;
      els.authAvatar.classList.remove('hidden');
      els.authIcon.classList.add('hidden');
      els.authLabel.textContent = currentUser.name;
      els.profileAvatar.textContent = initial;
      els.profileName.textContent = currentUser.name;
      els.profileEmail.textContent = `${currentUser.email} · ${currentUser.role || 'Developer'}`;
      els.authGate.classList.add('hidden');
      els.authGate.classList.remove('flex');
    } else {
      els.authAvatar.classList.add('hidden');
      els.authIcon.classList.remove('hidden');
      els.authLabel.textContent = 'Sign In';
      els.authGate.classList.remove('hidden');
      els.authGate.classList.add('flex');
    }
  }

  // Role preset helper for User Management rights checkboxes
  function applyRolePresets(role) {
    if (role === 'Admin') {
      els.suRightEdit.checked = true;
      els.suRightSave.checked = true;
      els.suRightExport.checked = true;
      els.suRightManage.checked = true;
    } else if (role === 'Developer') {
      els.suRightEdit.checked = true;
      els.suRightSave.checked = true;
      els.suRightExport.checked = true;
      els.suRightManage.checked = false;
    } else if (role === 'Designer') {
      els.suRightEdit.checked = true;
      els.suRightSave.checked = true;
      els.suRightExport.checked = false;
      els.suRightManage.checked = false;
    } else {
      els.suRightEdit.checked = false;
      els.suRightSave.checked = false;
      els.suRightExport.checked = false;
      els.suRightManage.checked = false;
    }
  }

  els.suRole.addEventListener('change', (e) => applyRolePresets(e.target.value));

  function renderSettingsUsers() {
    const users = loadJSON(STORAGE_KEYS.USERS, []);
    els.settingsUsersCount.textContent = users.length;
    els.settingsUsersList.innerHTML = '';

    if (!users.length) {
      els.settingsUsersList.innerHTML = `<div class="text-[11px] italic opacity-60 px-1">No users added yet.</div>`;
      return;
    }

    users.forEach((u, idx) => {
      const rights = u.rights || { edit: true, save: true, export: true, manage: u.role === 'Admin' };
      const activeRights = [];
      if (rights.edit) activeRights.push('Edit');
      if (rights.save) activeRights.push('Save');
      if (rights.export) activeRights.push('Export');
      if (rights.manage) activeRights.push('Manage');

      const card = document.createElement('div');
      card.className = 'p-2 rounded-xl border text-[11px] space-y-1';
      card.style.borderColor = 'var(--border-color)';
      card.style.backgroundColor = 'var(--bg-panel-alt)';
      card.innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="font-semibold truncate">${u.name || 'User'} <span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-lime-400/25 text-emerald-700 dark:text-lime-300 ml-1">${u.role || 'Developer'}</span></div>
            <div class="text-[10px] opacity-70 truncate">${u.email}</div>
          </div>
          <button type="button" class="del-user-btn text-rose-500 hover:bg-rose-500/10 rounded px-1 py-0.5 text-[10px]" title="Remove user">✕</button>
        </div>
        <div class="text-[10px] opacity-75">Rights: <span class="font-medium">${activeRights.length ? activeRights.join(', ') : 'Read-Only'}</span></div>
      `;
      card.querySelector('.del-user-btn').onclick = async () => {
        if (cloudReady() && CLOUD_ID_RE.test(String(u.companyId || ''))) {
          try { await AcaciaCloud.removeUser(u.companyId, u.email); }
          catch (err) { showToast('Could not remove from the cloud: ' + (err.message || 'try again')); return; }
        }
        const updated = loadJSON(STORAGE_KEYS.USERS, []).filter((_, i) => i !== idx);
        saveJSON(STORAGE_KEYS.USERS, updated);
        renderSettingsUsers();
        showToast(`Removed user "${u.name}"`);
      };
      els.settingsUsersList.appendChild(card);
    });
  }

  els.settingsAddUserForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = els.suName.value.trim();
    const email = els.suEmail.value.trim().toLowerCase();
    const password = els.suPassword.value;
    const role = els.suRole.value;
    const rights = {
      edit: els.suRightEdit.checked,
      save: els.suRightSave.checked,
      export: els.suRightExport.checked,
      manage: els.suRightManage.checked
    };

    const users = loadJSON(STORAGE_KEYS.USERS, []);
    if (users.some(u => u.email === email)) {
      showToast('A user with that email already exists');
      return;
    }
    if (cloudReady() && isCloudUser()) {
      try {
        const h = await AcaciaCloud.addUser({ companyId: currentUser.companyId, name, email, password, role });
        users.push({ name, email, role, rights, companyId: currentUser.companyId, company: currentUser.company, passwordHash: h.passwordHash, passwordSalt: h.passwordSalt });
      } catch (err) {
        showToast(err.code === 'exists' ? 'That email already has a login for this company' : ('Could not add the user to the cloud: ' + (err.message || 'try again')));
        return;
      }
    } else {
      users.push({ name, email, password, role, rights });
    }
    saveJSON(STORAGE_KEYS.USERS, users);
    els.settingsAddUserForm.reset();
    applyRolePresets('Admin');
    renderSettingsUsers();
    showToast(`Added user "${name}" (${role})`);
  });

  let gateMode = 'login';
  function setGateMode(mode) {
    gateMode = mode;
    const isSignup = mode === 'signup';
    els.gateNameWrap.classList.toggle('hidden', !isSignup);
    els.gateRememberWrap.classList.toggle('hidden', isSignup);
    els.gateFormTitle.textContent = isSignup ? 'Create Account' : 'Login';
    els.gateSubmitBtn.textContent = isSignup ? 'Create Account' : 'Login';
    els.gateSwitchLink.textContent = isSignup ? 'Already have an account? Login' : 'Need an account? Create one';
  }
  els.gateTabLogin.addEventListener('click', () => setGateMode('login'));
  els.gateTabSignup.addEventListener('click', () => setGateMode('signup'));
  els.gateSwitchLink.addEventListener('click', () => setGateMode(gateMode === 'login' ? 'signup' : 'login'));

  // Pre-fill remembered email if saved
  const savedRememberEmail = localStorage.getItem(STORAGE_KEYS.REMEMBER_EMAIL);
  if (savedRememberEmail) {
    els.gateEmailInput.value = savedRememberEmail;
    els.gateRememberInput.checked = true;
  }

  const REMEMBERED_COMPANY = localStorage.getItem(REMEMBER_COMPANY_KEY);
  if (REMEMBERED_COMPANY) els.gateCompanyInput.value = REMEMBERED_COMPANY;

  els.gateAuthForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = els.gateNameInput.value.trim();
    const email = els.gateEmailInput.value.trim().toLowerCase();
    const password = els.gatePasswordInput.value;
    const company = els.gateCompanyInput.value.trim();
    const role = els.gateRoleInput.value;
    const remember = els.gateRememberInput.checked;
    const fail = (msg) => { els.gateErrorMsg.textContent = msg; els.gateErrorMsg.classList.remove('hidden'); };
    els.gateErrorMsg.classList.add('hidden');

    if (!cloudReady()) { fail('The cloud script did not load. Check your connection and reload.'); return; }

    const label = els.gateSubmitBtn.textContent;
    els.gateSubmitBtn.disabled = true;
    els.gateSubmitBtn.textContent = 'Please wait…';
    try {
      let user = null;
      let welcome = '';
      if (gateMode === 'signup') {
        try {
          const r = await AcaciaCloud.register({ company, name: name || 'Developer', email, password });
          if (r.blocked) { fail(r.blocked); return; }
          user = { name: name || 'Developer', email, role: 'Admin', companyId: r.companyId, company };
          AcaciaCloud.cacheUser(STORAGE_KEYS.USERS, { ...user, passwordHash: r.passwordHash, passwordSalt: r.passwordSalt });
          welcome = `Welcome, ${user.name}`;
        } catch (err) {
          fail(err.code === 'exists' ? 'That email is already registered (maybe on Sweet Flowers). Use Login with the same password.' : (err.message || 'Could not create the account.'));
          return;
        }
      } else {
        try {
          const u = await AcaciaCloud.signIn(email, password, company);
          if (u) {
            user = { name: u.name, email: u.email, role: /^admin/i.test(String(u.role || '')) ? 'Admin' : (u.role || role), companyId: u.companyId, company: u.company || company };
            AcaciaCloud.cacheUser(STORAGE_KEYS.USERS, { ...user, passwordHash: u.passwordHash, passwordSalt: u.passwordSalt });
          }
        } catch (err) {
          if (err.code === 'blocked') { fail(err.message); return; }   // otherwise offline / not set up: try this device's saved logins
        }
        if (!user) {
          const users = loadJSON(STORAGE_KEYS.USERS, []);
          for (const cand of users.filter(x => x.email === email && (!company || !x.company || x.company.toLowerCase() === company.toLowerCase()))) {
            if (await AcaciaCloud.verifyLocal(cand, password)) { user = { name: cand.name, email: cand.email, role: cand.role || role, companyId: cand.companyId, company: cand.company }; break; }
          }
        }
        if (!user) { fail('Invalid email or password. Use the same login as Sweet Flowers, or create an account.'); return; }
        welcome = `Welcome back, ${user.name}`;
      }

      currentUser = user;
      const st = await startCloudSession(user);
      if (st.startsWith('blocked:')) { currentUser = null; fail(st.slice(8)); return; }
      saveJSON(STORAGE_KEYS.SESSION, currentUser);
      if (remember) localStorage.setItem(STORAGE_KEYS.REMEMBER_EMAIL, email); else localStorage.removeItem(STORAGE_KEYS.REMEMBER_EMAIL);
      if (company) localStorage.setItem(REMEMBER_COMPANY_KEY, company);
      els.gatePasswordInput.value = '';
      updateAuthUI();
      showToast(welcome + (st === 'ok' ? ' · synced to your account' : ' · offline, saved on this device only'));
    } finally {
      els.gateSubmitBtn.disabled = false;
      els.gateSubmitBtn.textContent = label;
    }
  });

  function openAuthModal() { els.authModal.classList.remove('hidden'); els.authModal.classList.add('flex'); }
  function closeAuthModal() { els.authModal.classList.add('hidden'); els.authModal.classList.remove('flex'); }
  function handleLogout() {
    try { if (cloudReady()) AcaciaCloud.stop(); } catch {}
    currentUser = null;
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    closeAuthModal();
    els.dashboardModal.classList.add('hidden');
    updateAuthUI();
  }
  els.authBtn.addEventListener('click', openAuthModal);
  els.authCloseBtn.addEventListener('click', closeAuthModal);
  els.authLogoutBtn.addEventListener('click', handleLogout);
  els.headerLogoutBtn.addEventListener('click', handleLogout);

  els.dashboardBtn.addEventListener('click', () => {
    els.dashWelcome.textContent = `Welcome back, ${currentUser ? currentUser.name : 'Developer'}`;
    els.dashStatProjects.textContent = projects.length;
    els.dashStatTemplates.textContent = TEMPLATES.length;
    els.dashStatFont.textContent = settings.fontFamily;
    els.dashStatTheme.textContent = settings.theme;
    els.dashProjectsList.innerHTML = '';
    if (!projects.length) {
      els.dashProjectsList.innerHTML = `<div class="col-span-full p-4 rounded-xl border text-xs opacity-70" style="border-color: var(--border-color);">No saved projects yet. Save a draft in the editor to see it here.</div>`;
    } else {
      projects.slice(0, 6).forEach(proj => {
        const card = document.createElement('button');
        card.className = 'text-left p-4 rounded-xl border hover:border-lime-500 transition-colors';
        card.style.borderColor = 'var(--border-color)';
        card.innerHTML = `<div class="text-sm font-semibold">${proj.name}</div><div class="text-[11px] opacity-60 mt-1">Updated ${new Date(proj.updatedAt).toLocaleDateString()}</div>`;
        card.onclick = () => {
          currentCode = { ...proj };
          els.projectNameInput.value = currentCode.name;
          saveJSON(STORAGE_KEYS.CURRENT, currentCode);
          switchLang(activeLang);
          runPreview();
          els.dashboardModal.classList.add('hidden');
        };
        els.dashProjectsList.appendChild(card);
      });
    }
    els.dashboardModal.classList.remove('hidden');
    els.dashboardModal.classList.add('flex');
  });
  els.dashCloseBtn.addEventListener('click', () => {
    els.dashboardModal.classList.add('hidden');
    els.dashboardModal.classList.remove('flex');
  });
  els.dashNewProjectBtn.addEventListener('click', () => {
    currentCode = { id: null, name: 'Untitled Project', html: '', css: '', js: '' };
    els.projectNameInput.value = currentCode.name;
    switchLang('html');
    runPreview();
    els.dashboardModal.classList.add('hidden');
  });

  // ============================================================
  // 13. INITIALIZE
  // ============================================================
  els.projectNameInput.value = currentCode.name || 'Modern Landing Page';
  populateFontDropdowns();
  renderLetterChips();
  applyTheme(settings.theme);
  applyEditorSettings();
  renderFontLibraryList();
  applyViewport(settings.viewport);
  renderTemplates();
  renderProjects();
  renderSettingsUsers();
  applyRolePresets(els.suRole.value);
  switchSideTab('explorer');

  // ============================================================
  // IMAGES — add pictures to the website you are building
  // Upload (or drop / paste) an image, it is shrunk, saved with the project and used as  images/<name>
  // in your HTML / CSS / JS. The live preview and the downloaded index.html embed them automatically.
  // ============================================================
  const MAX_IMG_SIDE = 1600;

  function getAssets() { return (currentCode.assets && typeof currentCode.assets === 'object') ? currentCode.assets : {}; }

  function resolveAssets(text) {
    const a = getAssets();
    let out = String(text || '');
    Object.keys(a).forEach((name) => {
      out = out.split('./images/' + name).join(a[name]).split('images/' + name).join(a[name]);
    });
    return out;
  }

  function readAsDataURL(file) {
    return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(file); });
  }

  // Shrink big photos so projects stay small enough to save and sync
  async function prepareImage(file) {
    const raw = await readAsDataURL(file);
    if (/svg|gif/i.test(file.type)) return { dataUrl: raw, ext: file.type.includes('svg') ? 'svg' : 'gif' };
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = raw; });
    const scale = Math.min(1, MAX_IMG_SIDE / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
    if (scale === 1 && file.size < 250 * 1024) return { dataUrl: raw, ext: (file.type.split('/')[1] || 'png').replace('jpeg', 'jpg') };
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    let out = c.toDataURL('image/webp', 0.86);
    if (!out.startsWith('data:image/webp')) out = c.toDataURL('image/jpeg', 0.86);
    return { dataUrl: out, ext: out.startsWith('data:image/webp') ? 'webp' : 'jpg' };
  }

  function uniqueAssetName(base, ext) {
    const a = getAssets();
    const clean = (base || 'image').toLowerCase().replace(/\.[a-z0-9]+$/i, '').replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'image';
    let name = clean + '.' + ext, n = 2;
    while (a[name]) name = clean + '-' + (n++) + '.' + ext;
    return name;
  }

  function insertAtCursor(text) {
    const ta = els.textarea;
    const s0 = ta.selectionStart, e0 = ta.selectionEnd;
    ta.value = ta.value.slice(0, s0) + text + ta.value.slice(e0);
    ta.selectionStart = ta.selectionEnd = s0 + text.length;
    ta.focus();
    ta.dispatchEvent(new Event('input'));
  }

  function snippetFor(name) {
    if (activeLang === 'css') return `url('images/${name}')`;
    if (activeLang === 'js') return `'images/${name}'`;
    return `<img src="images/${name}" alt="${name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ')}">`;
  }

  async function addImageFiles(fileList, insertFirst) {
    const files = Array.from(fileList || []).filter(f => /^image\//.test(f.type));
    if (!files.length) { showToast('Choose an image file (PNG, JPG, WEBP, GIF or SVG)'); return []; }
    const names = [];
    for (const f of files) {
      try {
        const { dataUrl, ext } = await prepareImage(f);
        const name = uniqueAssetName(f.name.replace(/^image\.[a-z]+$/i, 'pasted-image'), ext);
        currentCode.assets = { ...getAssets(), [name]: dataUrl };
        names.push(name);
      } catch (err) { showToast('Could not read ' + f.name); }
    }
    if (!names.length) return [];
    saveJSON(STORAGE_KEYS.CURRENT, currentCode);
    if (insertFirst) insertAtCursor(snippetFor(names[0]));
    else runPreview();
    showToast(`${names.length} image${names.length > 1 ? 's' : ''} added · use images/${names[0]}`);
    return names;
  }

  function renderImagesModal() {
    let ov = document.getElementById('images-modal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'images-modal';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px';
      document.body.appendChild(ov);
      ov.addEventListener('click', (e) => { if (e.target === ov) ov.remove(); });
    }
    const a = getAssets(), names = Object.keys(a);
    const kb = Math.round(names.reduce((t, n) => t + a[n].length, 0) / 1024 * 0.75);
    ov.innerHTML = `
      <div style="background:var(--bg-panel);color:var(--text-primary);border:1px solid var(--border-color);border-radius:16px;width:min(640px,100%);max-height:86vh;display:flex;flex-direction:column;box-shadow:0 25px 50px -12px rgba(0,0,0,.4);font-family:var(--ui-font)">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--border-color)">
          <div><div style="font-weight:700;font-size:15px">Images for this website</div>
          <div style="font-size:12px;color:var(--text-muted)">Use them as <code>images/name.jpg</code> in HTML, CSS or JS · ${names.length} image${names.length === 1 ? '' : 's'} · ${kb} KB</div></div>
          <button id="img-close" style="border:0;background:none;color:var(--text-muted);font-size:20px;cursor:pointer">&times;</button>
        </div>
        <div style="padding:14px 18px;overflow:auto">
          <label id="img-drop" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:18px;border:2px dashed var(--border-color);border-radius:12px;cursor:pointer;background:var(--bg-panel-alt);text-align:center">
            <b style="font-size:13px">Click to upload, or drop images here</b>
            <span style="font-size:12px;color:var(--text-muted)">PNG, JPG, WEBP, GIF, SVG · big photos are shrunk to ${MAX_IMG_SIDE}px</span>
            <input id="img-file" type="file" accept="image/*" multiple style="display:none">
          </label>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin-top:14px">
            ${names.map((n) => `
              <div style="border:1px solid var(--border-color);border-radius:12px;overflow:hidden;background:var(--bg-panel-alt)">
                <div style="height:100px;background:#8883 center/contain no-repeat url('${a[n]}')"></div>
                <div style="padding:8px">
                  <div style="font-size:12px;font-weight:600;word-break:break-all">${n}</div>
                  <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">
                    <button data-ins="${n}" style="border:0;border-radius:8px;padding:4px 8px;font-size:11px;font-weight:700;background:var(--accent-lime);color:#11181c;cursor:pointer">Insert</button>
                    <button data-cp="${n}" style="border:1px solid var(--border-color);border-radius:8px;padding:4px 8px;font-size:11px;background:transparent;color:var(--text-primary);cursor:pointer">Copy path</button>
                    <button data-del="${n}" style="border:1px solid var(--border-color);border-radius:8px;padding:4px 8px;font-size:11px;background:transparent;color:#e11d48;cursor:pointer">Delete</button>
                  </div>
                </div>
              </div>`).join('') || '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);font-size:13px;padding:10px">No images yet.</div>'}
          </div>
        </div>
      </div>`;
    ov.querySelector('#img-close').onclick = () => ov.remove();
    const fileInput = ov.querySelector('#img-file');
    fileInput.onchange = async () => { await addImageFiles(fileInput.files, false); renderImagesModal(); };
    const drop = ov.querySelector('#img-drop');
    drop.ondragover = (e) => { e.preventDefault(); drop.style.borderColor = 'var(--accent-green)'; };
    drop.ondragleave = () => { drop.style.borderColor = 'var(--border-color)'; };
    drop.ondrop = async (e) => { e.preventDefault(); await addImageFiles(e.dataTransfer.files, false); renderImagesModal(); };
    ov.querySelectorAll('[data-ins]').forEach(b => b.onclick = () => { insertAtCursor(snippetFor(b.dataset.ins)); ov.remove(); });
    ov.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => { navigator.clipboard && navigator.clipboard.writeText('images/' + b.dataset.cp); showToast('Copied images/' + b.dataset.cp); });
    ov.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const next = { ...getAssets() }; delete next[b.dataset.del];
      currentCode.assets = next; saveJSON(STORAGE_KEYS.CURRENT, currentCode); runPreview(); renderImagesModal();
    });
  }

  document.getElementById('images-btn').addEventListener('click', renderImagesModal);
  // drop or paste a picture straight into the code editor
  els.textarea.addEventListener('dragover', (e) => { if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) e.preventDefault(); });
  els.textarea.addEventListener('drop', (e) => {
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); addImageFiles(e.dataTransfer.files, true); }
  });
  els.textarea.addEventListener('paste', (e) => {
    const files = Array.from((e.clipboardData && e.clipboardData.files) || []).filter(f => /^image\//.test(f.type));
    if (files.length) { e.preventDefault(); addImageFiles(files, true); }
  });

  updateAuthUI();
  switchLang('html');
  runPreview();

  // Already signed in on this device: reconnect to the cloud and pull the company's projects
  if (currentUser && isCloudUser()) {
    startCloudSession(currentUser).then((st) => {
      if (String(st).startsWith('blocked:')) { handleLogout(); showToast(String(st).slice(8)); }
    }).catch(() => {});
  } else if (currentUser && OLD_COMPANY_RE.test(String(currentUser.companyId || ''))) {
    // signed in with the old company login: ask for the Sweet Flowers login once
    handleLogout();
    showToast('Please log in again with your Sweet Flowers email and password');
  }
})();

/* Install button: a floating "Install app" pill that appears only when the browser says this app can be installed
   (Chrome / Edge / Android). Same behaviour as Acacia Sell. Hidden once installed or dismissed for the session. */
(function () {
  var dp = null, btn = null;
  function standalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function hide() { if (btn && btn.parentNode) btn.parentNode.removeChild(btn); btn = null; }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); dp = e;
    if (standalone() || btn) return;
    try { if (sessionStorage.getItem('acx_install_hidden')) return; } catch (x) {}
    btn = document.createElement('div');
    btn.setAttribute('role', 'button');
    btn.title = 'Install AcaciCanvas Studio';
    btn.style.cssText = 'position:fixed;right:16px;bottom:44px;z-index:2147483000;display:flex;align-items:center;gap:6px;background:#b7f24b;color:#11181c;border-radius:999px;padding:9px 8px 9px 16px;font:700 13px system-ui,Segoe UI,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.28);cursor:pointer';
    btn.innerHTML = '<span>⬇ Install app</span><span data-x="1" title="Dismiss" style="padding:0 8px;opacity:.7;font-size:16px;line-height:1">&times;</span>';
    btn.addEventListener('click', function (ev) {
      if (ev.target && ev.target.getAttribute && ev.target.getAttribute('data-x')) { try { sessionStorage.setItem('acx_install_hidden', '1'); } catch (x) {} hide(); return; }
      if (!dp) return;
      dp.prompt();
      dp.userChoice.then(function () { dp = null; hide(); }, function () {});
    });
    (document.body || document.documentElement).appendChild(btn);
  });
  window.addEventListener('appinstalled', hide);
})();
