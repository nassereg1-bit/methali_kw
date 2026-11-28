/**
 * منصة المثالي في الاختبارات - إدارة الحالة، الصلاحيات، والقوالب الجاهزة لبناء الاختبارات بـ HTML
 */

const DEFAULT_HTML_EXAM_TEMPLATE = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>اختبار تفاعلي - منصة المثالي في الاختبارات</title>
  <style>
    body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f1f5f9; color: #0f172a; padding: 20px; direction: rtl; }
    .exam-box { max-width: 760px; margin: auto; background: #fff; border-radius: 14px; padding: 24px; box-shadow: 0 8px 24px rgba(0,0,0,0.08); border-top: 6px solid #0d9488; }
    h2 { color: #0f172a; margin-bottom: 8px; }
    .meta { color: #475569; font-size: 0.9rem; margin-bottom: 20px; }
    .question-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; margin-bottom: 16px; }
    .question-title { font-weight: bold; margin-bottom: 10px; font-size: 1.05rem; }
    select { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 1rem; background: #fff; }
    .btn-submit { background: #0d9488; color: #fff; border: none; padding: 12px 28px; border-radius: 8px; font-size: 1.05rem; font-weight: bold; cursor: pointer; margin-top: 10px; }
    .btn-submit:hover { background: #0f766e; }
    .result-box { margin-top: 18px; padding: 14px; border-radius: 10px; font-weight: bold; font-size: 1.15rem; display: none; }
    .chem { direction: ltr; unicode-bidi: isolate; display: inline-block; font-weight: bold; }
  </style>
</head>
<body>
  <div class="exam-box">
    <h2>🧪 نموذج اختبار تفاعلي - الكيمياء</h2>
    <p class="meta">اختر الإجابة الصحيحة من القائمة المنسدلة لكل سؤال ثم اضغط على «اعتماد النتيجة».</p>

    <div class="question-card">
      <div class="question-title">1. الصيغة الكيميائية لحمض الكبريتيك هي:</div>
      <select id="q1">
        <option value="">-- اختر الإجابة --</option>
        <option value="HCl">HCl</option>
        <option value="H2SO4">H₂SO₄</option>
        <option value="HNO3">HNO₃</option>
      </select>
    </div>

    <div class="question-card">
      <div class="question-title">2. قيمة الأس الهيدروجيني <span class="chem">pH</span> للمحلول المتعادل عند درجة <span class="chem">25 °C</span> تساوي:</div>
      <select id="q2">
        <option value="">-- اختر الإجابة --</option>
        <option value="7">7</option>
        <option value="14">14</option>
        <option value="0">0</option>
      </select>
    </div>

    <button class="btn-submit" onclick="checkAnswers()">✅ اعتماد النتيجة</button>
    <div id="resultBox" class="result-box"></div>
  </div>

  <script>
    function checkAnswers() {
      let score = 0;
      const total = 2;
      if (document.getElementById('q1').value === 'H2SO4') score++;
      if (document.getElementById('q2').value === '7') score++;

      const box = document.getElementById('resultBox');
      box.style.display = 'block';
      box.style.background = score === total ? '#dcfce7' : '#fef3c7';
      box.style.color = score === total ? '#166534' : '#92400e';
      box.textContent = 'درجتك هي: ' + score + ' من ' + total;
    }
  </script>
</body>
</html>`;

const DEFAULT_EXAM_PLATFORM_STATE = {
  settings: {
    platformName: 'منصة المثالي في الاختبارات',
    platformSubtitle: 'البوابة التفاعلية المتكاملة للاختبارات النهائية وبنوك الأسئلة التفاعلية للمرحلة الثانوية',
    logoBlobId: null,
    theme: 'dark',
    sessionTimeoutMinutes: 30,
    allowExamSourceDownload: false,
    // صلاحيات لوحة الإدارة القابلة للتخصيص
    permissions: {
      canManageGrades: true,
      canManageStructure: true,
      canCreateHtmlExams: true,
      canImportHtmlFiles: true,
      canEditHtmlCode: true,
      canDeleteExams: true,
      canManageBranding: true,
      canBackupRestore: true,
      canManageSecurity: true,
      allowIframeScripts: true,
      allowIframeForms: true,
      allowIframeModals: true
    },
    adminUsername: 'admin',
    // SHA-256 of 'admin123'
    adminPasswordHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9'
  },
  grades: [
    {
      id: 'grade_10',
      number: 10,
      name: 'الصف العاشر',
      description: 'الاختبارات النهائية وبنك الأسئلة التفاعلي لمنهج الكيمياء للصف العاشر.',
      icon: '🧪',
      coverBlobId: null,
      order: 1
    },
    {
      id: 'grade_11',
      number: 11,
      name: 'الصف الحادي عشر العلمي',
      description: 'الاختبارات النهائية وبنك الأسئلة التفاعلي لمنهج الكيمياء للصف الحادي عشر العلمي.',
      icon: '⚗️',
      coverBlobId: null,
      order: 2
    },
    {
      id: 'grade_12',
      number: 12,
      name: 'الصف الثاني عشر العلمي',
      description: 'الاختبارات النهائية وبنك الأسئلة التفاعلي لمنهج الكيمياء للصف الثاني عشر العلمي.',
      icon: '🔬',
      coverBlobId: null,
      order: 3
    }
  ],
  units: [],
  chapters: [],
  lessons: [],
  // القائمة الموحدة للاختبارات: (category: 'final_exam' | 'question_bank' | 'lesson_quiz')
  exams: []
};

window.AppState = null;
window.ActiveObjectURLs = [];

function registerObjectURL(url) {
  if (url && url.startsWith('blob:')) window.ActiveObjectURLs.push(url);
  return url;
}

function cleanupObjectURLs() {
  while (window.ActiveObjectURLs.length > 0) {
    try { URL.revokeObjectURL(window.ActiveObjectURLs.pop()); } catch (e) {}
  }
}

function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
}

async function sha256(text) {
  const msgUint8 = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatScientificText(text) {
  if (!text) return '';
  let safe = escapeHTML(text);
  safe = safe.replace(/\[\[(.*?)\]\]/g, (_, formula) => {
    const formatted = formula
      .replace(/([A-Za-z\)])(\d+)/g, '$1<sub>$2</sub>')
      .replace(/\^([0-9+\-]+)/g, '<sup>$1</sup>');
    return `<span class="chem-formula">${formatted}</span>`;
  });
  return safe;
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'error' ? '❌' : type === 'warning' ? '⚠️' : '✅';
  toast.innerHTML = `<span>${icon}</span><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function hasPermission(permKey) {
  return window.AppState?.settings?.permissions?.[permKey] !== false;
}

async function loadAppState() {
  await window.examsDB.init();
  let saved = await window.examsDB.getState();
  if (!saved) {
    saved = JSON.parse(JSON.stringify(DEFAULT_EXAM_PLATFORM_STATE));
    await window.examsDB.saveState(saved);
  } else {
    saved.settings = Object.assign({}, DEFAULT_EXAM_PLATFORM_STATE.settings, saved.settings || {});
    saved.settings.permissions = Object.assign(
      {},
      DEFAULT_EXAM_PLATFORM_STATE.settings.permissions,
      saved.settings.permissions || {}
    );
    saved.grades = saved.grades || [];
    for (const grade of DEFAULT_EXAM_PLATFORM_STATE.grades) {
      if (!saved.grades.some(g => g.id === grade.id)) saved.grades.push(JSON.parse(JSON.stringify(grade)));
    }
    saved.units = saved.units || [];
    saved.chapters = saved.chapters || [];
    saved.lessons = saved.lessons || [];
    saved.exams = saved.exams || [];
  }
  window.AppState = saved;
  applyThemeAndBranding();
  return window.AppState;
}

async function persistAppState() {
  if (!window.AppState) return;
  await window.examsDB.saveState(window.AppState);
  applyThemeAndBranding();
}

async function applyThemeAndBranding() {
  if (!window.AppState) return;
  const { settings } = window.AppState;
  if (settings.theme === 'light') {
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
  }

  document.title = settings.platformName || 'منصة المثالي في الاختبارات';
  const titleEl = document.getElementById('headerPlatformTitle');
  const subEl = document.getElementById('headerPlatformSubtitle');
  const logoEl = document.getElementById('headerPlatformLogo');

  if (titleEl) titleEl.textContent = settings.platformName;
  if (subEl) subEl.textContent = settings.platformSubtitle;

  if (logoEl) {
    if (settings.logoBlobId) {
      const url = await window.examsDB.getBlobURL(settings.logoBlobId);
      if (url) {
        logoEl.src = registerObjectURL(url);
        return;
      }
    }
    logoEl.src = 'assets/images/default-logo.svg';
  }
}

/* ================= نظام المصادقة والجلسة ================= */
const AdminAuth = {
  SESSION_KEY: 'al_mithali_exams_admin_session',
  inactivityTimer: null,

  isAuthenticated() {
    const raw = sessionStorage.getItem(this.SESSION_KEY);
    if (!raw) return false;
    try {
      const data = JSON.parse(raw);
      const timeoutMs = (window.AppState?.settings?.sessionTimeoutMinutes || 30) * 60 * 1000;
      if (Date.now() - data.lastActivity > timeoutMs) {
        this.logout(true);
        return false;
      }
      return data.loggedIn === true;
    } catch (e) {
      return false;
    }
  },

  async login(username, password) {
    const hash = await sha256(password);
    const validUser = window.AppState.settings.adminUsername;
    const validHash = window.AppState.settings.adminPasswordHash;
    if (username.trim() === validUser && hash === validHash) {
      sessionStorage.setItem(this.SESSION_KEY, JSON.stringify({
        loggedIn: true,
        lastActivity: Date.now()
      }));
      this.startActivityMonitor();
      return true;
    }
    return false;
  },

  touchActivity() {
    if (!this.isAuthenticated()) return;
    sessionStorage.setItem(this.SESSION_KEY, JSON.stringify({
      loggedIn: true,
      lastActivity: Date.now()
    }));
  },

  logout(dueToTimeout = false) {
    sessionStorage.removeItem(this.SESSION_KEY);
    if (this.inactivityTimer) clearInterval(this.inactivityTimer);
    if (dueToTimeout) {
      showToast('انتهت جلسة الإدارة تلقائياً بسبب الخمول.', 'warning');
    }
    if (window.Router) window.Router.navigate('student-home');
  },

  startActivityMonitor() {
    if (this.inactivityTimer) clearInterval(this.inactivityTimer);
    ['click', 'keydown', 'mousemove', 'scroll'].forEach(evt => {
      window.addEventListener(evt, () => this.touchActivity(), { passive: true });
    });
    this.inactivityTimer = setInterval(() => {
      if (window.Router && window.Router.currentRoute.startsWith('admin')) {
        if (!this.isAuthenticated()) this.logout(true);
      }
    }, 15000);
  }
};

window.AdminAuth = AdminAuth;
window.DEFAULT_HTML_EXAM_TEMPLATE = DEFAULT_HTML_EXAM_TEMPLATE;


/**
 * تجهيز كود HTML ليعمل بكفاءة كاملة داخل iframe معزول (srcdoc) حتى عند فتح المنصة محلياً (file://)
 * ويوفر بديلاً معزولاً في الذاكرة لـ localStorage و sessionStorage حتى لا تتعطل سكربتات الاختبار التفاعلية
 */
function prepareSandboxedExamHtml(rawHtml) {
  if (!rawHtml) return '';
  const storageShim = `<script>
(function() {
  function createMemoryStorage() {
    var store = {};
    return {
      getItem: function(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem: function(k, v) { store[k] = String(v); },
      removeItem: function(k) { delete store[k]; },
      clear: function() { store = {}; },
      key: function(i) { return Object.keys(store)[i] || null; },
      get length() { return Object.keys(store).length; }
    };
  }
  try {
    var testKey = '__sb_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
  } catch (e) {
    try {
      Object.defineProperty(window, 'localStorage', { value: createMemoryStorage(), configurable: true });
    } catch (err) {}
  }
  try {
    var testKey2 = '__sb_test2__';
    window.sessionStorage.setItem(testKey2, '1');
    window.sessionStorage.removeItem(testKey2);
  } catch (e) {
    try {
      Object.defineProperty(window, 'sessionStorage', { value: createMemoryStorage(), configurable: true });
    } catch (err) {}
  }
})();
<\/script>`;

  if (/<head[^>]*>/i.test(rawHtml)) {
    return rawHtml.replace(/<head[^>]*>/i, (match) => match + '\n' + storageShim);
  } else if (/<html[^>]*>/i.test(rawHtml)) {
    return rawHtml.replace(/<html[^>]*>/i, (match) => match + '\n<head>' + storageShim + '</head>');
  } else {
    return '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">' + storageShim + '</head><body>' + rawHtml + '</body></html>';
  }
}
window.prepareSandboxedExamHtml = prepareSandboxedExamHtml;
