/**
 * منصة المثالي في الاختبارات - واجهة الطالب التفاعلية
 * تعرض الصفوف (10، 11، 12) -> داخل كل صف:
 *   1) الاختبارات النهائية (Final Exams)
 *   2) بنك الأسئلة التفاعلي (Interactive Question Bank)
 *   3) اختبارات الوحدات والفصول والدروس (الوحدة -> الفصل -> الدرس -> الاختبار)
 */

// بنوك الأسئلة المضمنة داخل ملفات الموقع؛ تظهر لجميع الزوار على GitHub Pages.
const STATIC_QUESTION_BANKS = {
  grade_10: [
    { title: 'بنك أسئلة الكيمياء التفاعلي - الصف العاشر', file: 'بنك عاشر كيمياء تفاعلي - نسخة الطالب (5).html' }
  ],
  grade_11: [
    { title: 'بنك أسئلة الكيمياء التفاعلي - الصف الحادي عشر العلمي', file: 'بنك_تفاعلي_كيمياء_حادي_عشر_علمي_فترة_أولى_نسخة_الطالب (4).html' }
  ],
  grade_12: [
    { title: 'بنك أسئلة الكيمياء التفاعلي - الصف الثاني عشر العلمي', file: 'بنك_كيمياء_12ع_نسخة_الطالب_المحمية (1).html' }
  ]
};

// ملفات الاختبارات المنشورة فعلياً في GitHub (لا تعتمد على تخزين المتصفح).
const STATIC_EXAMS = [
  {
    "title": "exam 2019 2020",
    "file": "exam_2019_2020_student (1).html",
    "gradeId": "grade_12",
    "category": "final_exam"
  },
  {
    "title": "exam 2022 2023",
    "file": "exam_2022_2023_student (1).html",
    "gradeId": "grade_12",
    "category": "final_exam"
  },
  {
    "title": "exam 2023 2024",
    "file": "exam_2023_2024_student (1).html",
    "gradeId": "grade_12",
    "category": "final_exam"
  },
  {
    "title": "exam 2024 2025",
    "file": "exam_2024_2025_student (1).html",
    "gradeId": "grade_12",
    "category": "final_exam"
  },
  {
    "title": "exam 2025 2026",
    "file": "exam_2025_2026_student (1).html",
    "gradeId": "grade_12",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 10",
    "file": "g10_exam_10_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 1",
    "file": "g10_exam_1_student (2).html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 2",
    "file": "g10_exam_2_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 3",
    "file": "g10_exam_3_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 4",
    "file": "g10_exam_4_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 5",
    "file": "g10_exam_5_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 6",
    "file": "g10_exam_6_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 7",
    "file": "g10_exam_7_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 8",
    "file": "g10_exam_8_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g10 exam 9",
    "file": "g10_exam_9_student.html",
    "gradeId": "grade_10",
    "category": "final_exam"
  },
  {
    "title": "g11 exam 2021 2022",
    "file": "g11_exam_2021_2022_student.html",
    "gradeId": "grade_11",
    "category": "final_exam"
  },
  {
    "title": "g11 exam 2022 2023",
    "file": "g11_exam_2022_2023_student.html",
    "gradeId": "grade_11",
    "category": "final_exam"
  },
  {
    "title": "g11 exam 2023 2024",
    "file": "g11_exam_2023_2024_student (1).html",
    "gradeId": "grade_11",
    "category": "final_exam"
  },
  {
    "title": "g11 exam 2023 2024",
    "file": "g11_exam_2023_2024_student.html",
    "gradeId": "grade_11",
    "category": "final_exam"
  },
  {
    "title": "g11 exam 2024 2025",
    "file": "g11_exam_2024_2025_student.html",
    "gradeId": "grade_11",
    "category": "final_exam"
  },
  {
    "title": "g11 exam 2025 2026",
    "file": "g11_exam_2025_2026_student.html",
    "gradeId": "grade_11",
    "category": "final_exam"
  }
];

const StudentView = {
  searchQuery: '',

  // فتح بنك الأسئلة برابط نسبي آمن يعمل على GitHub Pages
  // سواء كان الموقع على النطاق الرئيسي أو داخل مسار مستودع مثل /methali_kw/.
  openStaticQuestionBank(file) {
    try {
      const encodedPath = String(file).split('/').map(part => encodeURIComponent(part)).join('/');
      const targetUrl = new URL(encodedPath, document.baseURI);
      window.open(targetUrl.href, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('تعذر فتح بنك الأسئلة:', error);
      showToast('تعذر فتح بنك الأسئلة. تأكد من رفع ملف البنك إلى GitHub.', 'error');
    }
  },

  async renderHome(container) {
    cleanupObjectURLs();
    const grades = [...window.AppState.grades].sort((a, b) => (a.order || 0) - (b.order || 0));

    container.innerHTML = `
      <div class="hero-banner">
        <span class="hero-badge">🏆 البوابة التفاعلية للاختبارات وبنوك الأسئلة</span>
        <h2>مرحباً بك في ${escapeHTML(window.AppState.settings.platformName)}</h2>
        <p>${escapeHTML(window.AppState.settings.platformSubtitle)} — اختر صفك الدراسي للدخول إلى الاختبارات النهائية، بنك الأسئلة التفاعلي، واختبارات الوحدات والدروس.</p>
        <div class="student-search-bar">
          <input type="text" id="studentGlobalSearch" placeholder="🔍 ابحث عن اختبار نهائي، بنك أسئلة، أو اختبار درس..." value="${escapeHTML(this.searchQuery)}">
        </div>
      </div>
      <div id="studentSearchResultsArea"></div>
      <h3 style="font-size:1.35rem; font-weight:800; margin-bottom:1.25rem; color:var(--chem-gold-light);">🎓 الصفوف الدراسية</h3>
      <div class="cards-grid" id="gradesCardsGrid"></div>
    `;

    const searchInput = document.getElementById('studentGlobalSearch');
    searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim();
      this.renderSearchResults();
    });

    if (this.searchQuery) this.renderSearchResults();

    const grid = document.getElementById('gradesCardsGrid');
    if (grades.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><span class="empty-icon">🎓</span><h3>لا توجد صفوف دراسية مضافة حالياً</h3></div>`;
      return;
    }

    for (const grade of grades) {
      const publishedExams = window.AppState.exams.filter(e => e.gradeId === grade.id && e.status !== 'draft');
      const finalCount = publishedExams.filter(e => e.category === 'final_exam').length + STATIC_EXAMS.filter(e => e.gradeId === grade.id && e.category === 'final_exam').length;
      const qbankCount = publishedExams.filter(e => e.category === 'question_bank').length
      + (STATIC_QUESTION_BANKS[grade.id] || []).length;
      const unitsCount = window.AppState.units.filter(u => u.gradeId === grade.id).length;

      let coverHtml = `<span class="edu-card-icon-fallback">${escapeHTML(grade.icon || '🧪')}</span>`;
      if (grade.coverBlobId) {
        const url = await window.examsDB.getBlobURL(grade.coverBlobId);
        if (url) coverHtml = `<img src="${registerObjectURL(url)}" alt="${escapeHTML(grade.name)}">`;
      }

      const card = document.createElement('div');
      card.className = 'edu-card';
      card.innerHTML = `
        <div class="edu-card-cover">
          ${coverHtml}
          <span class="edu-card-badge">الصف ${escapeHTML(grade.number)}</span>
        </div>
        <div class="edu-card-body">
          <h3 class="edu-card-title">${escapeHTML(grade.name)}</h3>
          <p class="edu-card-desc">${formatScientificText(grade.description || '')}</p>
          <div class="edu-card-footer">
            <span>🏆 ${finalCount} نهائي | 🧠 ${qbankCount} بنك أسئلة | 📂 ${unitsCount} وحدات</span>
            <span>دخول ←</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => Router.navigate('student-grade', { gradeId: grade.id }));
      grid.appendChild(card);
    }
  },

  renderSearchResults() {
    const area = document.getElementById('studentSearchResultsArea');
    if (!area) return;
    if (!this.searchQuery) {
      area.innerHTML = '';
      return;
    }
    const q = this.searchQuery.toLowerCase();
    const matched = window.AppState.exams.filter(ex =>
      ex.status !== 'draft' &&
      ((ex.title && ex.title.toLowerCase().includes(q)) ||
       (ex.description && ex.description.toLowerCase().includes(q)))
    );

    if (matched.length === 0) {
      area.innerHTML = `<div class="security-alert-box">لا توجد اختبارات مطابقة للبحث: "<strong>${escapeHTML(this.searchQuery)}</strong>"</div>`;
      return;
    }

    const itemsHtml = matched.map(ex => {
      const grade = window.AppState.grades.find(g => g.id === ex.gradeId);
      const catLabel = ex.category === 'final_exam' ? '🏆 اختبار نهائي' : ex.category === 'question_bank' ? '🧠 بنك الأسئلة التفاعلي' : '📖 اختبار درس';
      return `
        <div class="resource-item">
          <div class="resource-info">
            <h4>${escapeHTML(ex.title)} <span class="pill-badge ${ex.category === 'final_exam' ? 'pill-final' : ex.category === 'question_bank' ? 'pill-qbank' : 'pill-lesson'}">${catLabel}</span></h4>
            <p>${escapeHTML(grade?.name || '')} ${ex.description ? `• ${formatScientificText(ex.description)}` : ''}</p>
          </div>
          <div class="resource-actions">
            <button class="btn btn-gold btn-sm" onclick="StudentView.launchSandboxedExam('${ex.id}')">🚀 ابدأ الاختبار</button>
          </div>
        </div>
      `;
    }).join('');

    area.innerHTML = `
      <div style="background:var(--bg-secondary); border:1px solid var(--chem-emerald); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:2rem;">
        <h4 style="color:var(--chem-emerald); margin-bottom:0.85rem;">🔎 نتائج البحث في الاختبارات (${matched.length})</h4>
        ${itemsHtml}
      </div>
    `;
  },

  /**
   * صفحة الصف الدراسي: تعرض 3 أقسام رئيسية:
   * 1. الاختبارات النهائية
   * 2. بنك الأسئلة التفاعلي
   * 3. اختبارات الوحدات والفصول والدروس
   */
  async renderGrade(container, gradeId) {
    cleanupObjectURLs();
    const grade = window.AppState.grades.find(g => g.id === gradeId);
    if (!grade) return Router.navigate('student-home');

    const publishedExams = window.AppState.exams.filter(e => e.gradeId === gradeId && e.status !== 'draft');
    const finalExamsCount = publishedExams.filter(e => e.category === 'final_exam').length + STATIC_EXAMS.filter(e => e.gradeId === gradeId && e.category === 'final_exam').length;
    const qbankCount = publishedExams.filter(e => e.category === 'question_bank').length + (STATIC_QUESTION_BANKS[gradeId] || []).length;
    const units = window.AppState.units
      .filter(u => u.gradeId === gradeId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    container.innerHTML = `
      <div class="breadcrumbs">
        <span class="crumb-item" onclick="Router.navigate('student-home')">🏠 الرئيسية</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">${escapeHTML(grade.name)}</span>
      </div>

      <div class="panel-header">
        <div>
          <h2>${escapeHTML(grade.icon || '🎓')} ${escapeHTML(grade.name)}</h2>
          <p style="color:var(--text-muted); font-size:0.92rem;">اختر القسم المطلوب: الاختبارات النهائية، بنك الأسئلة التفاعلي، أو اختبارات الوحدات والدروس</p>
        </div>
        <button class="btn btn-outline" onclick="Router.navigate('student-home')">→ العودة للصفوف</button>
      </div>

      <!-- البطاقات الرئيسية داخل الصف: الاختبارات النهائية + بنك الأسئلة التفاعلي -->
      <h3 style="font-size:1.2rem; font-weight:800; color:var(--chem-gold-light); margin-bottom:1rem;">🌟 الأقسام الرئيسية للاختبارات</h3>
      <div class="cards-grid" style="margin-bottom:2.5rem;">
        <div class="edu-card" onclick="Router.navigate('student-grade-category', { gradeId: '${grade.id}', category: 'final_exam' })">
          <div class="edu-card-cover final-exam-cover">
            <span class="edu-card-icon-fallback">🏆</span>
            <span class="edu-card-badge">نماذج رسمية وتجريبية</span>
          </div>
          <div class="edu-card-body">
            <h3 class="edu-card-title">الاختبارات النهائية</h3>
            <p class="edu-card-desc">نماذج الاختبارات النهائية التفاعلية الشاملة للمنهج بنظام التصحيح الفوري والتدريب على نمط الاختبار النهائي.</p>
            <div class="edu-card-footer">
              <span>📝 ${finalCountText(finalExamsCount)}</span>
              <span>فتح الاختبارات النهائية ←</span>
            </div>
          </div>
        </div>

        <div class="edu-card" onclick="Router.navigate('student-grade-category', { gradeId: '${grade.id}', category: 'question_bank' })">
          <div class="edu-card-cover qbank-cover">
            <span class="edu-card-icon-fallback">🧠</span>
            <span class="edu-card-badge">تفاعلي شامل</span>
          </div>
          <div class="edu-card-body">
            <h3 class="edu-card-title">بنك الأسئلة التفاعلي</h3>
            <p class="edu-card-desc">بنوك الأسئلة التفاعلية المصنفة والمصممة بتقنية HTML التفاعلية لتدريب الطلاب على جميع أنماط الأسئلة.</p>
            <div class="edu-card-footer">
              <span>💡 ${qbankCountText(qbankCount)}</span>
              <span>فتح بنك الأسئلة ←</span>
            </div>
          </div>
        </div>
        ${gradeId !== 'grade_10' ? `
        <div class="edu-card" onclick="Router.navigate('student-grade-category', { gradeId: '${grade.id}', category: 'lesson_quiz' })">
          <div class="edu-card-cover final-exam-cover"><span class="edu-card-icon-fallback">📝</span></div>
          <div class="edu-card-body"><h3 class="edu-card-title">الاختبارات القصيرة</h3>
            <p class="edu-card-desc">اختبارات HTML التفاعلية المنشورة على الموقع.</p>
            <div class="edu-card-footer"><span>${STATIC_EXAMS.filter(e => e.gradeId === gradeId && e.category === 'lesson_quiz').length + publishedExams.filter(e => e.category === 'lesson_quiz').length} اختبار</span><span>فتح الاختبارات ←</span></div>
          </div>
        </div>
        ` : ''}
      </div>

      <!-- قسم اختبارات الوحدات والفصول والدروس -->
      <h3 style="font-size:1.2rem; font-weight:800; color:var(--chem-emerald); margin-bottom:1rem;">📂 اختبارات الوحدات والفصول والدروس</h3>
      <div class="cards-grid" id="gradeUnitsGrid"></div>
    `;

    function finalCountText(n) { return n === 0 ? 'لا توجد اختبارات نهائية بعد' : `${n} اختبار نهائي متاح`; }
    function qbankCountText(n) { return n === 0 ? 'لا توجد بنوك أسئلة بعد' : `${n} بنك أسئلة تفاعلي`; }

    const unitsGrid = document.getElementById('gradeUnitsGrid');
    if (units.length === 0) {
      unitsGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><span class="empty-icon">📂</span><h3>لا توجد وحدات دراسية مضافة لهذا الصف بعد</h3><p>يمكن للمشرف إضافة الوحدات والفصول والدروس من لوحة الإدارة.</p></div>`;
      return;
    }

    for (const unit of units) {
      const chaptersCount = window.AppState.chapters.filter(c => c.unitId === unit.id).length;
      const examsInUnit = publishedExams.filter(e => e.unitId === unit.id).length;

      let coverHtml = `<span class="edu-card-icon-fallback">⚛️</span>`;
      if (unit.coverBlobId) {
        const url = await window.examsDB.getBlobURL(unit.coverBlobId);
        if (url) coverHtml = `<img src="${registerObjectURL(url)}" alt="${escapeHTML(unit.name)}">`;
      }

      const card = document.createElement('div');
      card.className = 'edu-card';
      card.innerHTML = `
        <div class="edu-card-cover">
          ${coverHtml}
          <span class="edu-card-badge">الوحدة ${escapeHTML(unit.number)}</span>
        </div>
        <div class="edu-card-body">
          <h3 class="edu-card-title">${escapeHTML(unit.name)}</h3>
          <p class="edu-card-desc">${formatScientificText(unit.description || 'استعراض فصول ودروس هذه الوحدة واختباراتها التفاعلية.')}</p>
          <div class="edu-card-footer">
            <span>📑 ${chaptersCount} فصول | 🧪 ${examsInUnit} اختبارات</span>
            <span>عرض الفصول ←</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => Router.navigate('student-unit', { unitId: unit.id }));
      unitsGrid.appendChild(card);
    }
  },

  /**
   * عرض قائمة الاختبارات النهائية أو بنك الأسئلة التفاعلي داخل الصف
   */
  renderGradeCategory(container, gradeId, category) {
    cleanupObjectURLs();
    const grade = window.AppState.grades.find(g => g.id === gradeId);
    if (!grade) return Router.navigate('student-home');

    const isFinal = category === 'final_exam';
    const isQuiz = category === 'lesson_quiz';
    const title = isFinal ? '🏆 الاختبارات النهائية' : isQuiz ? '📝 الاختبارات القصيرة' : '🧠 بنك الأسئلة التفاعلي';
    const subtitle = isFinal
      ? 'اختر نموذج الاختبار النهائي لبدء الحل والتصحيح الفوري'
      : 'اختر بنك الأسئلة التفاعلي للتدرب على أسئلة المنهج';

    const exams = window.AppState.exams
      .filter(e => e.gradeId === gradeId && e.category === category && e.status !== 'draft')
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    const staticBanks = (category === 'question_bank' ? (STATIC_QUESTION_BANKS[gradeId] || []) : []);
    const staticExams = STATIC_EXAMS.filter(e => e.gradeId === gradeId && e.category === category);
    const staticExamsHtml = staticExams.map(ex => `
      <div class="resource-item">
        <div class="resource-info"><h4>📝 ${escapeHTML(ex.title)}</h4><p>اختبار تفاعلي منشور ضمن ملفات الموقع.</p></div>
        <div class="resource-actions"><button class="btn btn-gold" onclick="StudentView.openStaticQuestionBank('${ex.file}')">🚀 افتح الاختبار</button></div>
      </div>`).join('');
    const staticBanksHtml = staticBanks.map(bank => `
      <div class="resource-item" style="border-color:rgba(16,185,129,0.38);">
        <div class="resource-info">
          <h4>🧠 ${escapeHTML(bank.title)}</h4>
          <p>بنك أسئلة تفاعلي مرفق مع ملفات المنصة ويعمل مباشرة من الموقع.</p>
        </div>
        <div class="resource-actions">
          <button class="btn btn-primary" onclick="StudentView.openStaticQuestionBank('${bank.file}')">🚀 افتح بنك الأسئلة</button>
        </div>
      </div>
    `).join('');

    const examsHtml = exams.map((ex, idx) => {
          const dateStr = ex.updatedAt ? new Date(ex.updatedAt).toLocaleDateString('ar-KW') : '';
          return `
            <div class="resource-item" style="border-color: ${isFinal ? 'rgba(245,158,11,0.38)' : 'rgba(16,185,129,0.38)'};">
              <div class="resource-info">
                <h4>${isFinal ? '🏆' : '🧠'} ${escapeHTML(ex.title)}</h4>
                <p>${formatScientificText(ex.description || '')} ${ex.durationMinutes ? `• ⏱️ المدة المقترحة: ${ex.durationMinutes} دقيقة` : ''} ${dateStr ? `• التحديث: ${dateStr}` : ''}</p>
              </div>
              <div class="resource-actions">
                <button class="btn ${isFinal ? 'btn-gold' : 'btn-primary'}" onclick="StudentView.launchSandboxedExam('${ex.id}')">🚀 ابدأ الاختبار الآن</button>
              </div>
            </div>
          `;
        }).join('');

    const listHtml = (examsHtml + staticBanksHtml + staticExamsHtml) || `<div class="empty-state"><span class="empty-icon">${isFinal ? '🏆' : '🧠'}</span><h3>لا توجد عناصر مضافة في هذا القسم حالياً</h3><p>سيتم نشر الاختبارات قريباً من قِبل المعلم.</p></div>`;

    container.innerHTML = `
      <div class="breadcrumbs">
        <span class="crumb-item" onclick="Router.navigate('student-home')">🏠 الرئيسية</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-item" onclick="Router.navigate('student-grade', { gradeId: '${grade.id}' })">${escapeHTML(grade.name)}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">${title}</span>
      </div>

      <div class="panel-header">
        <div>
          <h2>${title} — ${escapeHTML(grade.name)}</h2>
          <p style="color:var(--text-muted); font-size:0.92rem;">${subtitle}</p>
        </div>
        <button class="btn btn-outline" onclick="Router.navigate('student-grade', { gradeId: '${grade.id}' })">→ العودة لصفحة الصف</button>
      </div>

      <div>${listHtml}</div>
    `;
  },

  async renderUnit(container, unitId) {
    cleanupObjectURLs();
    const unit = window.AppState.units.find(u => u.id === unitId);
    if (!unit) return Router.navigate('student-home');
    const grade = window.AppState.grades.find(g => g.id === unit.gradeId);

    const chapters = window.AppState.chapters
      .filter(c => c.unitId === unitId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    container.innerHTML = `
      <div class="breadcrumbs">
        <span class="crumb-item" onclick="Router.navigate('student-home')">🏠 الرئيسية</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-item" onclick="Router.navigate('student-grade', { gradeId: '${grade?.id}' })">${escapeHTML(grade?.name || '')}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">الوحدة ${escapeHTML(unit.number)}: ${escapeHTML(unit.name)}</span>
      </div>

      <div class="panel-header">
        <div>
          <h2>📑 فصول الوحدة ${escapeHTML(unit.number)}: ${escapeHTML(unit.name)}</h2>
          <p style="color:var(--text-muted); font-size:0.92rem;">اختر الفصل لعرض الدروس والاختبارات التفاعلية الخاصة به</p>
        </div>
        <button class="btn btn-outline" onclick="Router.navigate('student-grade', { gradeId: '${grade?.id}' })">→ العودة للصف</button>
      </div>
      <div class="cards-grid" id="chaptersCardsGrid"></div>
    `;

    const grid = document.getElementById('chaptersCardsGrid');
    if (chapters.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><span class="empty-icon">📑</span><h3>لا توجد فصول مضافة في هذه الوحدة بعد</h3></div>`;
      return;
    }

    for (const chapter of chapters) {
      const lessonsCount = window.AppState.lessons.filter(l => l.chapterId === chapter.id).length;
      const examsCount = window.AppState.exams.filter(e => e.chapterId === chapter.id && e.status !== 'draft').length;

      const card = document.createElement('div');
      card.className = 'edu-card';
      card.innerHTML = `
        <div class="edu-card-cover">
          <span class="edu-card-icon-fallback">🧬</span>
          <span class="edu-card-badge">الفصل ${escapeHTML(chapter.number)}</span>
        </div>
        <div class="edu-card-body">
          <h3 class="edu-card-title">${escapeHTML(chapter.name)}</h3>
          <p class="edu-card-desc">${formatScientificText(chapter.description || '')}</p>
          <div class="edu-card-footer">
            <span>📖 ${lessonsCount} دروس | 🧪 ${examsCount} اختبارات</span>
            <span>عرض الدروس ←</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => Router.navigate('student-chapter', { chapterId: chapter.id }));
      grid.appendChild(card);
    }
  },

  async renderChapter(container, chapterId) {
    cleanupObjectURLs();
    const chapter = window.AppState.chapters.find(c => c.id === chapterId);
    if (!chapter) return Router.navigate('student-home');
    const unit = window.AppState.units.find(u => u.id === chapter.unitId);
    const grade = window.AppState.grades.find(g => g.id === chapter.gradeId);

    const lessons = window.AppState.lessons
      .filter(l => l.chapterId === chapterId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    container.innerHTML = `
      <div class="breadcrumbs">
        <span class="crumb-item" onclick="Router.navigate('student-home')">🏠 الرئيسية</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-item" onclick="Router.navigate('student-grade', { gradeId: '${grade?.id}' })">${escapeHTML(grade?.name || '')}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-item" onclick="Router.navigate('student-unit', { unitId: '${unit?.id}' })">الوحدة ${escapeHTML(unit?.number || '')}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">الفصل ${escapeHTML(chapter.number)}: ${escapeHTML(chapter.name)}</span>
      </div>

      <div class="panel-header">
        <div>
          <h2>📖 دروس الفصل ${escapeHTML(chapter.number)}: ${escapeHTML(chapter.name)}</h2>
          <p style="color:var(--text-muted); font-size:0.92rem;">اختر الدرس للدخول إلى الاختبارات التفاعلية الخاصة به</p>
        </div>
        <button class="btn btn-outline" onclick="Router.navigate('student-unit', { unitId: '${unit?.id}' })">→ العودة للفصول</button>
      </div>
      <div class="cards-grid" id="lessonsCardsGrid"></div>
    `;

    const grid = document.getElementById('lessonsCardsGrid');
    if (lessons.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><span class="empty-icon">📖</span><h3>لا توجد دروس مضافة في هذا الفصل بعد</h3></div>`;
      return;
    }

    for (const lesson of lessons) {
      const examsCount = window.AppState.exams.filter(e => e.lessonId === lesson.id && e.status !== 'draft').length;
      const card = document.createElement('div');
      card.className = 'edu-card';
      card.innerHTML = `
        <div class="edu-card-cover">
          <span class="edu-card-icon-fallback">⚗️</span>
          <span class="edu-card-badge">الدرس ${escapeHTML(lesson.number)}</span>
        </div>
        <div class="edu-card-body">
          <h3 class="edu-card-title">${escapeHTML(lesson.name)}</h3>
          <p class="edu-card-desc">${formatScientificText(lesson.description || '')}</p>
          <div class="edu-card-footer">
            <span>🧪 ${examsCount} اختبارات تفاعلية</span>
            <span>فتح اختبارات الدرس ←</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => Router.navigate('student-lesson', { lessonId: lesson.id }));
      grid.appendChild(card);
    }
  },

  renderLesson(container, lessonId) {
    cleanupObjectURLs();
    const lesson = window.AppState.lessons.find(l => l.id === lessonId);
    if (!lesson) return Router.navigate('student-home');
    const chapter = window.AppState.chapters.find(c => c.id === lesson.chapterId);
    const unit = window.AppState.units.find(u => u.id === lesson.unitId);
    const grade = window.AppState.grades.find(g => g.id === lesson.gradeId);

    const exams = window.AppState.exams
      .filter(e => e.lessonId === lesson.id && e.status !== 'draft')
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    const examsHtml = exams.length === 0
      ? `<div class="empty-state"><span class="empty-icon">🧪</span><h3>لا توجد اختبارات مضافة لهذا الدرس حالياً</h3></div>`
      : exams.map(ex => `
          <div class="resource-item" style="border-color:rgba(245,158,11,0.35);">
            <div class="resource-info">
              <h4>🧪 ${escapeHTML(ex.title)}</h4>
              <p>${formatScientificText(ex.description || 'اختبار تفاعلي للدرس')}</p>
            </div>
            <div class="resource-actions">
              <button class="btn btn-gold" onclick="StudentView.launchSandboxedExam('${ex.id}')">🚀 ابدأ الاختبار</button>
            </div>
          </div>
        `).join('');

    container.innerHTML = `
      <div class="breadcrumbs">
        <span class="crumb-item" onclick="Router.navigate('student-home')">🏠 الرئيسية</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-item" onclick="Router.navigate('student-grade', { gradeId: '${grade?.id}' })">${escapeHTML(grade?.name || '')}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-item" onclick="Router.navigate('student-unit', { unitId: '${unit?.id}' })">الوحدة ${escapeHTML(unit?.number || '')}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-item" onclick="Router.navigate('student-chapter', { chapterId: '${chapter?.id}' })">الفصل ${escapeHTML(chapter?.number || '')}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">الدرس ${escapeHTML(lesson.number)}: ${escapeHTML(lesson.name)}</span>
      </div>

      <div class="panel-header">
        <div>
          <h2>🧪 اختبارات الدرس ${escapeHTML(lesson.number)}: ${escapeHTML(lesson.name)}</h2>
          <p style="color:var(--text-muted); font-size:0.92rem;">${formatScientificText(lesson.description || '')}</p>
        </div>
        <button class="btn btn-outline" onclick="Router.navigate('student-chapter', { chapterId: '${chapter?.id}' })">→ العودة للدروس</button>
      </div>

      ${examsHtml}
    `;
  },

  /**
   * تشغيل الاختبار التفاعلي (HTML المكتوب مباشرة في المحرر أو المستورد) داخل إطار معزول أمنياً
   */
  launchSandboxedExam(examId) {
    const exam = window.AppState.exams.find(e => e.id === examId);
    if (!exam || !exam.htmlCode) {
      return showToast('محتوى HTML الخاص بهذا الاختبار غير متوفر.', 'error');
    }

    const perms = window.AppState.settings.permissions || {};
    const sandboxTokens = [];
    if (perms.allowIframeScripts !== false) sandboxTokens.push('allow-scripts');
    if (perms.allowIframeForms !== false) sandboxTokens.push('allow-forms');
    if (perms.allowIframeModals !== false) sandboxTokens.push('allow-modals');
    sandboxTokens.push('allow-popups');

    const preparedHtml = prepareSandboxedExamHtml(exam.htmlCode);

    const allowDownload = window.AppState.settings.allowExamSourceDownload === true;
    const downloadBtn = allowDownload
      ? `<button class="btn btn-outline" onclick="StudentView.downloadExamHtml('${exam.id}')">⬇️ تحميل ملف الاختبار HTML</button>`
      : '';

    ModalManager.open({
      title: `🧪 ${escapeHTML(exam.title)}`,
      bodyHtml: `
        <iframe
          id="studentSandboxedExamFrame"
          class="sandbox-iframe"
          sandbox="${sandboxTokens.join(' ')}"
          allow="autoplay; fullscreen"
          title="${escapeHTML(exam.title)}">
        </iframe>
      `,
      fullscreen: true,
      footerHtml: `
        ${downloadBtn}
        <button class="btn btn-danger" onclick="ModalManager.close()">إنهاء وإغلاق الاختبار</button>
      `
    });

    setTimeout(() => {
      const frame = document.getElementById('studentSandboxedExamFrame');
      if (frame) frame.srcdoc = preparedHtml;
    }, 20);
  },

  downloadExamHtml(examId) {
    const exam = window.AppState.exams.find(e => e.id === examId);
    if (!exam || !exam.htmlCode) return;
    const blob = new Blob([exam.htmlCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exam.title || 'exam'}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
};

window.StudentView = StudentView;
