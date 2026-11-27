/**
 * منصة المثالي في الاختبارات - لوحة تحكم الإدارة المتكاملة (Admin Dashboard)
 * تتيح كتابة وتعديل أكواد HTML مباشرة للاختبارات النهائية وبنك الأسئلة التفاعلي واختبارات الدروس مع معاينة حية فورية + نظام صلاحيات مرن
 */

const AdminView = {
  currentTab: 'dashboard',
  filters: {
    gradeId: '',
    unitId: '',
    chapterId: '',
    category: '',
    search: ''
  },

  renderLogin(container) {
    container.innerHTML = `
      <div style="max-width:440px; margin:3rem auto; background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:2.25rem; box-shadow:var(--shadow-lg);">
        <div style="text-align:center; margin-bottom:1.5rem;">
          <div style="font-size:3rem; margin-bottom:0.5rem;">🔐</div>
          <h2 style="font-size:1.5rem; font-weight:800; color:var(--chem-gold-light);">دخول لوحة تحكم الإدارة</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-top:4px;">منصة المثالي في الاختبارات — منطقة المشرفين فقط</p>
        </div>
        <form id="adminLoginForm">
          <div class="form-group">
            <label class="form-label">اسم المستخدم</label>
            <input type="text" id="loginUsername" class="form-control" required autocomplete="username" placeholder="أدخل اسم المستخدم">
          </div>
          <div class="form-group">
            <label class="form-label">كلمة المرور</label>
            <input type="password" id="loginPassword" class="form-control" required autocomplete="current-password" placeholder="••••••••">
          </div>
          <button type="submit" class="btn btn-primary btn-lg" style="width:100%; margin-top:0.5rem;">🔓 تسجيل الدخول</button>
        </form>
        <div style="margin-top:1.25rem; padding-top:1rem; border-top:1px solid var(--border-subtle); font-size:0.82rem; color:var(--text-muted); text-align:center;">
          بيانات الدخول الافتراضية لأول مرة: <strong>admin</strong> / <strong>admin123</strong><br>
          (يُرجى تغيير كلمة المرور وضبط الصلاحيات من تبويب الصلاحيات والأمان)
        </div>
      </div>
    `;

    document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const user = document.getElementById('loginUsername').value;
      const pass = document.getElementById('loginPassword').value;
      const ok = await AdminAuth.login(user, pass);
      if (ok) {
        showToast('تم تسجيل الدخول إلى لوحة الإدارة بنجاح.');
        Router.navigate('admin-dashboard');
      } else {
        showToast('اسم المستخدم أو كلمة المرور غير صحيحة.', 'error');
      }
    });
  },

  async renderShell(container, tab = 'dashboard') {
    if (!AdminAuth.isAuthenticated()) {
      return this.renderLogin(container);
    }
    this.currentTab = tab;

    const menuItems = [
      { id: 'dashboard', icon: '📊', label: 'الرئيسية والإحصائيات' },
      { id: 'final-exams', icon: '🏆', label: 'الاختبارات النهائية (HTML)' },
      { id: 'question-bank', icon: '🧠', label: 'بنك الأسئلة التفاعلي (HTML)' },
      { id: 'lesson-exams', icon: '📖', label: 'اختبارات الدروس (HTML)' },
      { id: 'grades', icon: '🎓', label: 'إدارة الصفوف (10-11-12)' },
      { id: 'structure', icon: '📂', label: 'الوحدات والفصول والدروس' },
      { id: 'branding', icon: '🎨', label: 'المظهر والشعار' },
      { id: 'permissions', icon: '🛡️', label: 'الصلاحيات والأمان' },
      { id: 'backup', icon: '💾', label: 'النسخ الاحتياطي (JSON)' }
    ];

    const navHtml = menuItems.map(item => `
      <button class="admin-nav-btn ${this.currentTab === item.id ? 'active' : ''}" onclick="AdminView.switchTab('${item.id}')">
        <span>${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `).join('');

    container.innerHTML = `
      <div class="admin-layout">
        <aside class="admin-sidebar">
          ${navHtml}
          <hr style="border-color:var(--border-subtle); margin:0.5rem 0;">
          <button class="admin-nav-btn" style="color:#fca5a5;" onclick="AdminAuth.logout(false)">
            <span>🚪</span>
            <span>تسجيل الخروج</span>
          </button>
        </aside>
        <section class="admin-content" id="adminTabContent"></section>
      </div>
    `;

    const contentEl = document.getElementById('adminTabContent');
    switch (this.currentTab) {
      case 'dashboard': this.renderDashboardTab(contentEl); break;
      case 'final-exams': this.renderExamsManagerTab(contentEl, 'final_exam'); break;
      case 'question-bank': this.renderExamsManagerTab(contentEl, 'question_bank'); break;
      case 'lesson-exams': this.renderExamsManagerTab(contentEl, 'lesson_quiz'); break;
      case 'grades': this.renderGradesTab(contentEl); break;
      case 'structure': this.renderStructureTab(contentEl); break;
      case 'branding': await this.renderBrandingTab(contentEl); break;
      case 'permissions': this.renderPermissionsTab(contentEl); break;
      case 'backup': this.renderBackupTab(contentEl); break;
    }
  },

  switchTab(tab) {
    Router.navigate(`admin-${tab}`);
  },

  /* ================= 1. الرئيسية والإحصائيات ================= */
  renderDashboardTab(el) {
    const s = window.AppState;
    const finalCount = s.exams.filter(e => e.category === 'final_exam').length;
    const qbankCount = s.exams.filter(e => e.category === 'question_bank').length;
    const lessonExamCount = s.exams.filter(e => e.category === 'lesson_quiz').length;

    const stats = [
      { label: 'الصفوف الدراسية', val: s.grades.length, icon: '🎓' },
      { label: 'الاختبارات النهائية', val: finalCount, icon: '🏆' },
      { label: 'بنك الأسئلة التفاعلي', val: qbankCount, icon: '🧠' },
      { label: 'اختبارات الدروس', val: lessonExamCount, icon: '📖' },
      { label: 'الوحدات الدراسية', val: s.units.length, icon: '📂' },
      { label: 'الفصول الدراسية', val: s.chapters.length, icon: '📑' }
    ];

    const statsHtml = stats.map(st => `
      <div class="stat-card">
        <div>
          <div class="stat-val">${st.val}</div>
          <div class="stat-label">${st.label}</div>
        </div>
        <div class="stat-icon">${st.icon}</div>
      </div>
    `).join('');

    el.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>📊 لوحة الإحصائيات والتحكم السريع</h2>
          <p style="color:var(--text-muted); font-size:0.9rem;">إدارة الاختبارات النهائية وبنوك الأسئلة التفاعلية بنظام كود HTML المباشر</p>
        </div>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          ${hasPermission('canImportHtmlFiles') ? `
            <button class="btn btn-gold" onclick="AdminView.triggerDirectHtmlFileImport('final_exam')">📂 استيراد اختبار نهائي (HTML)</button>
            <button class="btn btn-primary" onclick="AdminView.triggerDirectHtmlFileImport('question_bank')">📂 استيراد بنك أسئلة (HTML)</button>
          ` : ''}
          ${hasPermission('canCreateHtmlExams') ? `
            <button class="btn btn-outline" onclick="AdminView.openHtmlExamEditorModal(null, 'final_exam')">✏️ محرر HTML</button>
          ` : ''}
        </div>
      </div>

      <div class="stats-grid">${statsHtml}</div>

      <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1.5rem; margin-bottom:1.5rem;">
        <h3 style="font-size:1.15rem; font-weight:800; color:var(--chem-gold-light); margin-bottom:1rem;">⚡ اختصارات العمل السريع</h3>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <button class="btn btn-outline" onclick="AdminView.openHtmlExamEditorModal(null, 'final_exam')">➕ إضافة اختبار نهائي بـ HTML</button>
          <button class="btn btn-outline" onclick="AdminView.openHtmlExamEditorModal(null, 'question_bank')">➕ إضافة بنك أسئلة تفاعلي بـ HTML</button>
          <button class="btn btn-outline" onclick="AdminView.openHtmlExamEditorModal(null, 'lesson_quiz')">➕ إضافة اختبار درس بـ HTML</button>
          <button class="btn btn-outline" onclick="AdminView.switchTab('structure')">📂 إدارة الوحدات والفصول والدروس</button>
          <button class="btn btn-outline" onclick="AdminView.switchTab('permissions')">🛡️ ضبط صلاحيات الأدمن</button>
        </div>
      </div>

      <div class="security-alert-box">
        <strong>💡 نظام بناء الاختبارات بنظام HTML المباشر:</strong><br>
        يمكنك كتابة أو لصق كود <strong>HTML / CSS / JavaScript</strong> الخاص بأي اختبار نهائي أو بنك أسئلة تفاعلي مباشرة داخل محرر المنصة، مع <strong>معاينة حية فورية</strong> قبل النشر، وإمكانية تعديل الكود في أي وقت أو حفظه كمسودة قبل إتاحته للطلاب.
      </div>
    `;
  },

  /* ================= 2 & 3 & 4. إدارة الاختبارات النهائية + بنك الأسئلة التفاعلي + اختبارات الدروس ================= */
  renderExamsManagerTab(el, category) {
    const isFinal = category === 'final_exam';
    const isQbank = category === 'question_bank';
    const title = isFinal ? '🏆 إدارة الاختبارات النهائية (بنظام HTML)' : isQbank ? '🧠 إدارة بنك الأسئلة التفاعلي (بنظام HTML)' : '📖 إدارة اختبارات الدروس (بنظام HTML)';
    const subtitle = isFinal
      ? 'أنشئ وعدّل الاختبارات النهائية لكل صف دراسي (العاشر، 11، 12) بكتابة كود HTML مباشرة أو تعديله'
      : isQbank
      ? 'أنشئ وعدّل بنوك الأسئلة التفاعلية لكل صف دراسي بنظام HTML التفاعلي مع المعاينة الحية'
      : 'أنشئ وعدّل الاختبارات التفاعلية المرتبطة بالوحدات والفصول والدروس';

    let exams = window.AppState.exams
      .filter(e => e.category === category)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    if (this.filters.gradeId) exams = exams.filter(e => e.gradeId === this.filters.gradeId);
    if (this.filters.search) {
      const q = this.filters.search.toLowerCase();
      exams = exams.filter(e => e.title.toLowerCase().includes(q) || (e.description && e.description.toLowerCase().includes(q)));
    }

    const gradeOptions = window.AppState.grades.map(g =>
      `<option value="${g.id}" ${this.filters.gradeId === g.id ? 'selected' : ''}>${escapeHTML(g.name)}</option>`
    ).join('');

    const rowsHtml = exams.map((ex, idx) => {
      const g = window.AppState.grades.find(x => x.id === ex.gradeId);
      const u = ex.unitId ? window.AppState.units.find(x => x.id === ex.unitId) : null;
      const c = ex.chapterId ? window.AppState.chapters.find(x => x.id === ex.chapterId) : null;
      const l = ex.lessonId ? window.AppState.lessons.find(x => x.id === ex.lessonId) : null;

      let pathText = escapeHTML(g?.name || 'غير محدد');
      if (!isFinal && !isQbank && (u || c || l)) {
        pathText += ` ← ${escapeHTML(u?.name || '')} ← ${escapeHTML(c?.name || '')} ← ${escapeHTML(l?.name || '')}`;
      }

      const statusBadge = ex.status === 'draft'
        ? `<span class="pill-badge pill-draft">مسودة (مخفي)</span>`
        : `<span class="pill-badge pill-published">منشور للطلاب</span>`;

      const canEdit = hasPermission('canEditHtmlCode');
      const canDel = hasPermission('canDeleteExams');

      return `
        <tr draggable="true" data-id="${ex.id}">
          <td><span class="drag-handle" title="اسحب لإعادة الترتيب">⠿</span> ${idx + 1}</td>
          <td><strong>${escapeHTML(ex.title)}</strong><br><span style="font-size:0.78rem; color:var(--text-muted);">${escapeHTML(ex.description || '')}</span></td>
          <td>${pathText}</td>
          <td>${statusBadge}</td>
          <td>
            <button class="btn btn-gold btn-sm" onclick="StudentView.launchSandboxedExam('${ex.id}')">👁️ معاينة الطالب</button>
            ${canEdit ? `<button class="btn btn-info btn-sm" onclick="AdminView.openHtmlExamEditorModal('${ex.id}', '${category}')">✏️ تعديل الكود والبيانات</button>` : ''}
            ${canEdit ? `<button class="btn btn-outline btn-sm" onclick="AdminView.toggleExamStatus('${ex.id}')">${ex.status === 'draft' ? '📢 نشر' : '🔒 إخفاء'}</button>` : ''}
            ${canDel ? `<button class="btn btn-danger btn-sm" onclick="AdminView.deleteExam('${ex.id}', '${category}')">🗑️ حذف</button>` : ''}
          </td>
        </tr>
      `;
    }).join('');

    el.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>${title}</h2>
          <p style="color:var(--text-muted); font-size:0.88rem;">${subtitle}</p>
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          ${hasPermission('canImportHtmlFiles') ? `
            <button class="btn btn-gold" onclick="AdminView.triggerDirectHtmlFileImport('${category}')">
              📂 استيراد ملف HTML من الجهاز
            </button>
          ` : ''}
          ${hasPermission('canCreateHtmlExams') ? `
            <button class="btn btn-primary" onclick="AdminView.openHtmlExamEditorModal(null, '${category}')">
              ➕ إنشاء جديد بالمحرر
            </button>
          ` : ''}
          ${(!hasPermission('canImportHtmlFiles') && !hasPermission('canCreateHtmlExams')) ? `<span class="pill-badge pill-draft">صلاحيات الإنشاء والاستيراد معطلة</span>` : ''}
        </div>
      </div>

      <div class="filters-bar">
        <input type="text" class="form-control" style="max-width:250px;" placeholder="🔎 بحث بعنوان الاختبار..." value="${escapeHTML(this.filters.search)}" oninput="AdminView.filters.search=this.value; AdminView.renderExamsManagerTab(document.getElementById('adminTabContent'), '${category}')">
        <select class="form-control" style="max-width:230px;" onchange="AdminView.filters.gradeId=this.value; AdminView.renderExamsManagerTab(document.getElementById('adminTabContent'), '${category}')">
          <option value="">جميع الصفوف (10 - 11 - 12)</option>
          ${gradeOptions}
        </select>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:75px;">الترتيب</th>
              <th>العنوان والوصف</th>
              <th>الصف / المسار</th>
              <th>حالة النشر</th>
              <th style="width:340px;">التحكم والتعديل</th>
            </tr>
          </thead>
          <tbody id="examsTableBody">
            ${rowsHtml || '<tr><td colspan="5" style="text-align:center;">لا توجد عناصر مضافة في هذا القسم بعد.</td></tr>'}
          </tbody>
        </table>
      </div>
    `;

    this.enableTableDragSort('examsTableBody', window.AppState.exams);
  },

  /**
   * نافذة محرر HTML التفاعلي المتكامل (كتابة كود HTML مباشرة + معاينة حية فورية + قوالب مساعدة)
   */
  openHtmlExamEditorModal(examId = null, defaultCategory = 'final_exam') {
    const exam = examId ? window.AppState.exams.find(e => e.id === examId) : null;
    if (exam && !hasPermission('canEditHtmlCode')) {
      return showToast('ليس لديك صلاحية لتعديل كود HTML.', 'error');
    }
    if (!exam && !hasPermission('canCreateHtmlExams')) {
      return showToast('ليس لديك صلاحية لإنشاء اختبارات جديدة.', 'error');
    }

    const cat = exam ? exam.category : defaultCategory;
    const selGrade = exam ? exam.gradeId : (this.filters.gradeId || (window.AppState.grades[0]?.id || ''));
    const selUnit = exam ? (exam.unitId || '') : '';
    const selChapter = exam ? (exam.chapterId || '') : '';
    const selLesson = exam ? (exam.lessonId || '') : '';

    const gradeOptions = window.AppState.grades.map(g =>
      `<option value="${g.id}" ${selGrade === g.id ? 'selected' : ''}>${escapeHTML(g.name)}</option>`
    ).join('');

    const unitsList = selGrade ? window.AppState.units.filter(u => u.gradeId === selGrade) : [];
    const unitOptions = unitsList.map(u =>
      `<option value="${u.id}" ${selUnit === u.id ? 'selected' : ''}>الوحدة ${escapeHTML(u.number)}: ${escapeHTML(u.name)}</option>`
    ).join('');

    const chaptersList = selUnit ? window.AppState.chapters.filter(c => c.unitId === selUnit) : [];
    const chapterOptions = chaptersList.map(c =>
      `<option value="${c.id}" ${selChapter === c.id ? 'selected' : ''}>الفصل ${escapeHTML(c.number)}: ${escapeHTML(c.name)}</option>`
    ).join('');

    const lessonsList = selChapter ? window.AppState.lessons.filter(l => l.chapterId === selChapter) : [];
    const lessonOptions = lessonsList.map(l =>
      `<option value="${l.id}" ${selLesson === l.id ? 'selected' : ''}>الدرس ${escapeHTML(l.number)}: ${escapeHTML(l.name)}</option>`
    ).join('');

    const initialCode = exam ? exam.htmlCode : window.DEFAULT_HTML_EXAM_TEMPLATE;

    ModalManager.open({
      title: exam ? `✏️ تعديل كود وبيانات: ${escapeHTML(exam.title)}` : '🛠️ محرر إنشاء اختبار / بنك أسئلة بنظام HTML المباشر',
      wide: true,
      bodyHtml: `
        <form id="htmlExamForm">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">نوع القسم *</label>
              <select id="exCategory" class="form-control" onchange="AdminView.toggleHierarchyFields(this.value)">
                <option value="final_exam" ${cat === 'final_exam' ? 'selected' : ''}>🏆 الاختبارات النهائية</option>
                <option value="question_bank" ${cat === 'question_bank' ? 'selected' : ''}>🧠 بنك الأسئلة التفاعلي</option>
                <option value="lesson_quiz" ${cat === 'lesson_quiz' ? 'selected' : ''}>📖 اختبار تابع لدرس محدد</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">الصف الدراسي *</label>
              <select id="exGradeId" class="form-control" required onchange="AdminView.populateUnitsSelect('exGradeId', 'exUnitId', 'exChapterId', 'exLessonId')">
                <option value="">-- اختر الصف --</option>
                ${gradeOptions}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">حالة النشر</label>
              <select id="exStatus" class="form-control">
                <option value="published" ${!exam || exam.status !== 'draft' ? 'selected' : ''}>📢 منشور (يظهر للطلاب)</option>
                <option value="draft" ${exam && exam.status === 'draft' ? 'selected' : ''}>🔒 مسودة (مخفي للتعديل)</option>
              </select>
            </div>
          </div>

          <div id="exHierarchyRow" class="form-row" style="display:${cat === 'lesson_quiz' ? 'grid' : 'none'};">
            <div class="form-group">
              <label class="form-label">الوحدة الدراسية</label>
              <select id="exUnitId" class="form-control" onchange="AdminView.populateChaptersSelect('exUnitId', 'exChapterId', 'exLessonId')">
                <option value="">-- اختر الوحدة --</option>
                ${unitOptions}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">الفصل الدراسي</label>
              <select id="exChapterId" class="form-control" onchange="AdminView.populateLessonsSelect('exChapterId', 'exLessonId')">
                <option value="">-- اختر الفصل --</option>
                ${chapterOptions}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">الدرس</label>
              <select id="exLessonId" class="form-control">
                <option value="">-- اختر الدرس --</option>
                ${lessonOptions}
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">عنوان الاختبار / بنك الأسئلة *</label>
              <input type="text" id="exTitle" class="form-control" required value="${exam ? escapeHTML(exam.title) : ''}" placeholder="مثال: الاختبار النهائي التجريبي الأول - كيمياء 12">
            </div>
            <div class="form-group">
              <label class="form-label">المدة المقترحة (بالدقائق - اختياري)</label>
              <input type="number" id="exDuration" class="form-control" value="${exam && exam.durationMinutes ? exam.durationMinutes : ''}" placeholder="مثال: 60">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">وصف وتعليمات للطالب</label>
            <input type="text" id="exDesc" class="form-control" value="${exam ? escapeHTML(exam.description || '') : ''}" placeholder="مثال: يشمل أسئلة اختيار من متعدد وأسئلة مقالية قصيرة مع التصحيح الفوري">
          </div>

          <div class="form-group">
            <label class="form-label">💻 محرر كود HTML التفاعلي (اكتب أو الصق الكود هنا وشاهد المعاينة الحية مباشرة)</label>
            <div class="editor-toolbar">
              <button type="button" class="btn btn-primary btn-sm" onclick="AdminView.importHtmlIntoEditor()">📂 استيراد ملف HTML من الجهاز</button>
              <button type="button" class="btn btn-gold btn-sm" onclick="AdminView.refreshLivePreview()">▶️ تحديث المعاينة الحية</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="AdminView.insertStarterTemplate()">📄 إدراج قالب اختبار HTML جاهز</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="AdminView.insertChemicalQuestionSnippet()">➕ إضافة سؤال كيمياء جديد للكود</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="AdminView.formatHtmlEditor()">✨ تنظيم المسافات</button>
            </div>

            <div class="editor-split-grid">
              <div>
                <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:4px;">محرر الكود (HTML / CSS / JS):</div>
                <textarea id="exHtmlCode" class="html-code-editor" spellcheck="false" placeholder="اكتب كود HTML الكامل هنا...">${escapeHTML(initialCode)}</textarea>
              </div>
              <div>
                <div style="font-size:0.78rem; color:var(--chem-emerald); margin-bottom:4px;">المعاينة الحية المباشرة (كما يراها الطالب):</div>
                <iframe id="exLivePreviewFrame" class="live-preview-frame" sandbox="allow-scripts allow-forms allow-modals"></iframe>
              </div>
            </div>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ModalManager.close()">إلغاء</button>
        <button class="btn btn-primary" onclick="AdminView.saveHtmlExam('${examId || ''}')">💾 حفظ واعتماد الاختبار</button>
      `
    });

    // تشغيل المعاينة الحية فور فتح المحرر
    setTimeout(() => this.refreshLivePreview(), 80);
  },


  /**
   * فتح نافذة اختيار ملف HTML من الجهاز مباشرة (يقبل ملفات .html و .htm فقط)
   * ويقوم باستخراج العنوان والكود تلقائياً وفتح المحرر جاهزاً للاعتماد أو التعديل
   */
  triggerDirectHtmlFileImport(defaultCategory = 'final_exam') {
    if (!hasPermission('canImportHtmlFiles')) {
      return showToast('صلاحية استيراد ملفات HTML معطلة من إعدادات الصلاحيات.', 'error');
    }
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.html,.htm,text/html';
    fileInput.onchange = async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const lowerName = file.name.toLowerCase();
      if (!lowerName.endsWith('.html') && !lowerName.endsWith('.htm')) {
        return showToast('يرجى اختيار ملف بصيغة HTML (.html أو .htm) فقط.', 'error');
      }
      try {
        const htmlText = await file.text();
        const titleMatch = htmlText.match(/<title[^>]*>([^<]+)<\/title>/i);
        const extractedTitle = (titleMatch && titleMatch[1].trim())
          ? titleMatch[1].trim()
          : file.name.replace(/\.(html|htm)$/i, '');

        this.openHtmlExamEditorModal(null, defaultCategory);
        setTimeout(() => {
          const titleEl = document.getElementById('exTitle');
          const codeEl = document.getElementById('exHtmlCode');
          if (titleEl) titleEl.value = extractedTitle;
          if (codeEl) codeEl.value = htmlText;
          this.refreshLivePreview();
          showToast(`تم استيراد "${file.name}" بنجاح! تأكد من اختيار الصف ثم اضغط «حفظ واعتماد الاختبار».`);
        }, 120);
      } catch (err) {
        console.error(err);
        showToast('تعذر قراءة ملف HTML المحدد.', 'error');
      }
    };
    fileInput.click();
  },

  /**
   * استيراد ملف HTML من الجهاز مباشرة إلى محرر الكود المفتوح حالياً
   */
  importHtmlIntoEditor() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.html,.htm,text/html';
    fileInput.onchange = async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const lowerName = file.name.toLowerCase();
      if (!lowerName.endsWith('.html') && !lowerName.endsWith('.htm')) {
        return showToast('يرجى اختيار ملف بصيغة HTML (.html أو .htm) فقط.', 'error');
      }
      const htmlText = await file.text();
      const titleMatch = htmlText.match(/<title[^>]*>([^<]+)<\/title>/i);
      const extractedTitle = (titleMatch && titleMatch[1].trim())
        ? titleMatch[1].trim()
        : file.name.replace(/\.(html|htm)$/i, '');

      const titleEl = document.getElementById('exTitle');
      const codeEl = document.getElementById('exHtmlCode');
      if (titleEl && !titleEl.value.trim()) {
        titleEl.value = extractedTitle;
      }
      if (codeEl) {
        codeEl.value = htmlText;
      }
      this.refreshLivePreview();
      showToast(`تم تحميل كود الملف "${file.name}" إلى المحرر بنجاح.`);
    };
    fileInput.click();
  },

  toggleHierarchyFields(category) {
    const row = document.getElementById('exHierarchyRow');
    if (row) row.style.display = category === 'lesson_quiz' ? 'grid' : 'none';
  },

  refreshLivePreview() {
    const codeEl = document.getElementById('exHtmlCode');
    const frame = document.getElementById('exLivePreviewFrame');
    if (!codeEl || !frame) return;
    frame.srcdoc = prepareSandboxedExamHtml(codeEl.value);
  },

  insertStarterTemplate() {
    const codeEl = document.getElementById('exHtmlCode');
    if (!codeEl) return;
    if (codeEl.value.trim() && !confirm('سيتم استبدال الكود الحالي بالقالب الافتراضي. هل تريد المتابعة؟')) return;
    codeEl.value = window.DEFAULT_HTML_EXAM_TEMPLATE;
    this.refreshLivePreview();
    showToast('تم إدراج قالب اختبار HTML الجاهز.');
  },

  insertChemicalQuestionSnippet() {
    const codeEl = document.getElementById('exHtmlCode');
    if (!codeEl) return;
    const qNum = (codeEl.value.match(/class="question-card"/g) || []).length + 1;
    const snippet = `
    <div class="question-card">
      <div class="question-title">${qNum}. اكتب نص السؤال الكيميائي هنا (مثال: <span class="chem">H<sub>2</sub>O</span>):</div>
      <select id="q${qNum}">
        <option value="">-- اختر الإجابة --</option>
        <option value="A">الاختيار الأول</option>
        <option value="B">الاختيار الثاني</option>
        <option value="C">الاختيار الثالث</option>
      </select>
    </div>
`;
    const pos = codeEl.selectionStart || codeEl.value.length;
    codeEl.value = codeEl.value.slice(0, pos) + snippet + codeEl.value.slice(pos);
    this.refreshLivePreview();
    showToast(`تم إدراج هيكل السؤال رقم ${qNum} في المحرر.`);
  },

  formatHtmlEditor() {
    const codeEl = document.getElementById('exHtmlCode');
    if (!codeEl) return;
    codeEl.value = codeEl.value.trim();
    this.refreshLivePreview();
  },

  async saveHtmlExam(examId) {
    const category = document.getElementById('exCategory').value;
    const gradeId = document.getElementById('exGradeId').value;
    const status = document.getElementById('exStatus').value;
    const unitId = category === 'lesson_quiz' ? (document.getElementById('exUnitId')?.value || '') : '';
    const chapterId = category === 'lesson_quiz' ? (document.getElementById('exChapterId')?.value || '') : '';
    const lessonId = category === 'lesson_quiz' ? (document.getElementById('exLessonId')?.value || '') : '';
    const title = document.getElementById('exTitle').value.trim();
    const durationMinutes = parseInt(document.getElementById('exDuration').value, 10) || null;
    const description = document.getElementById('exDesc').value.trim();
    const htmlCode = document.getElementById('exHtmlCode').value;

    if (!gradeId || !title) {
      return showToast('يرجى تحديد الصف الدراسي وإدخال عنوان الاختبار.', 'error');
    }
    if (!htmlCode || !htmlCode.trim()) {
      return showToast('لا يمكن حفظ اختبار بدون كود HTML.', 'error');
    }

    if (examId) {
      const idx = window.AppState.exams.findIndex(e => e.id === examId);
      if (idx !== -1) {
        window.AppState.exams[idx] = {
          ...window.AppState.exams[idx],
          category,
          gradeId,
          unitId,
          chapterId,
          lessonId,
          title,
          durationMinutes,
          description,
          status,
          htmlCode,
          updatedAt: new Date().toISOString()
        };
      }
    } else {
      window.AppState.exams.push({
        id: generateId('exam'),
        category,
        gradeId,
        unitId,
        chapterId,
        lessonId,
        title,
        durationMinutes,
        description,
        status,
        htmlCode,
        order: window.AppState.exams.length + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    await persistAppState();
    ModalManager.close();
    showToast('تم حفظ كود وبيانات الاختبار بنجاح!');
    const targetTab = category === 'final_exam' ? 'final-exams' : category === 'question_bank' ? 'question-bank' : 'lesson-exams';
    this.switchTab(targetTab);
  },

  async toggleExamStatus(examId) {
    const idx = window.AppState.exams.findIndex(e => e.id === examId);
    if (idx === -1) return;
    window.AppState.exams[idx].status = window.AppState.exams[idx].status === 'draft' ? 'published' : 'draft';
    await persistAppState();
    showToast(window.AppState.exams[idx].status === 'published' ? 'تم نشر الاختبار للطلاب.' : 'تم تحويل الاختبار إلى مسودة مخفية.');
    this.renderExamsManagerTab(document.getElementById('adminTabContent'), window.AppState.exams[idx].category);
  },

  async deleteExam(examId, category) {
    if (!hasPermission('canDeleteExams')) return showToast('صلاحية الحذف معطلة.', 'error');
    if (!confirm('⚠️ هل أنت متأكد من حذف هذا الاختبار نهائياً؟')) return;
    window.AppState.exams = window.AppState.exams.filter(e => e.id !== examId);
    await persistAppState();
    showToast('تم حذف الاختبار بنجاح.');
    this.renderExamsManagerTab(document.getElementById('adminTabContent'), category);
  },

  /* ================= 5. إدارة الصفوف (10 - 11 - 12) ================= */
  renderGradesTab(el) {
    const grades = [...window.AppState.grades].sort((a, b) => (a.order || 0) - (b.order || 0));
    const canManage = hasPermission('canManageGrades');

    const rowsHtml = grades.map((g, idx) => `
      <tr draggable="true" data-id="${g.id}">
        <td><span class="drag-handle">⠿</span> ${idx + 1}</td>
        <td><strong>${escapeHTML(g.icon || '🧪')} ${escapeHTML(g.name)}</strong></td>
        <td>الصف ${escapeHTML(g.number)}</td>
        <td>${escapeHTML(g.description || '-')}</td>
        <td>
          ${canManage ? `
            <button class="btn btn-info btn-sm" onclick="AdminView.openGradeModal('${g.id}')">✏️ تعديل</button>
            <button class="btn btn-danger btn-sm" onclick="AdminView.deleteGrade('${g.id}')">🗑️ حذف</button>
          ` : '<span style="color:var(--text-muted); font-size:0.82rem;">للقراءة فقط</span>'}
        </td>
      </tr>
    `).join('');

    el.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>🎓 إدارة الصفوف الدراسية</h2>
          <p style="color:var(--text-muted); font-size:0.88rem;">الصف العاشر، الحادي عشر العلمي، الثاني عشر العلمي (أو إضافة صفوف جديدة)</p>
        </div>
        ${canManage ? `<button class="btn btn-primary" onclick="AdminView.openGradeModal()">➕ إضافة صف دراسي</button>` : ''}
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:80px;">الترتيب</th>
              <th>اسم الصف</th>
              <th>الرقم</th>
              <th>الوصف</th>
              <th style="width:180px;">الإجراءات</th>
            </tr>
          </thead>
          <tbody id="gradesTableBody">
            ${rowsHtml || '<tr><td colspan="5" style="text-align:center;">لا توجد صفوف مضافة.</td></tr>'}
          </tbody>
        </table>
      </div>
    `;
    this.enableTableDragSort('gradesTableBody', window.AppState.grades);
  },

  openGradeModal(gradeId = null) {
    const grade = gradeId ? window.AppState.grades.find(g => g.id === gradeId) : null;
    ModalManager.open({
      title: grade ? '✏️ تعديل الصف الدراسي' : '➕ إضافة صف دراسي',
      bodyHtml: `
        <form id="gradeForm">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">رقم الصف *</label>
              <input type="number" id="gNumber" class="form-control" required value="${grade ? escapeHTML(grade.number) : ''}">
            </div>
            <div class="form-group">
              <label class="form-label">أيقونة الصف</label>
              <input type="text" id="gIcon" class="form-control" value="${grade ? escapeHTML(grade.icon || '🧪') : '🧪'}">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">اسم الصف *</label>
            <input type="text" id="gName" class="form-control" required value="${grade ? escapeHTML(grade.name) : ''}">
          </div>
          <div class="form-group">
            <label class="form-label">الوصف</label>
            <textarea id="gDesc" class="form-control" rows="2">${grade ? escapeHTML(grade.description || '') : ''}</textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ModalManager.close()">إلغاء</button>
        <button class="btn btn-primary" onclick="AdminView.saveGrade('${gradeId || ''}')">💾 حفظ</button>
      `
    });
  },

  async saveGrade(gradeId) {
    const number = document.getElementById('gNumber').value.trim();
    const icon = document.getElementById('gIcon').value.trim() || '🧪';
    const name = document.getElementById('gName').value.trim();
    const description = document.getElementById('gDesc').value.trim();
    if (!number || !name) return showToast('يرجى إدخال رقم الصف واسمه.', 'error');

    if (gradeId) {
      const idx = window.AppState.grades.findIndex(g => g.id === gradeId);
      if (idx !== -1) window.AppState.grades[idx] = { ...window.AppState.grades[idx], number, icon, name, description };
    } else {
      window.AppState.grades.push({ id: generateId('grade'), number, icon, name, description, order: window.AppState.grades.length + 1 });
    }
    await persistAppState();
    ModalManager.close();
    showToast('تم حفظ الصف بنجاح.');
    this.renderGradesTab(document.getElementById('adminTabContent'));
  },

  async deleteGrade(gradeId) {
    if (!confirm('⚠️ هل أنت متأكد من حذف هذا الصف وجميع محتوياته؟')) return;
    window.AppState.grades = window.AppState.grades.filter(g => g.id !== gradeId);
    window.AppState.units = window.AppState.units.filter(u => u.gradeId !== gradeId);
    window.AppState.chapters = window.AppState.chapters.filter(c => c.gradeId !== gradeId);
    window.AppState.lessons = window.AppState.lessons.filter(l => l.gradeId !== gradeId);
    window.AppState.exams = window.AppState.exams.filter(e => e.gradeId !== gradeId);
    await persistAppState();
    showToast('تم حذف الصف.');
    this.renderGradesTab(document.getElementById('adminTabContent'));
  },

  /* ================= 6. إدارة الهيكل التعليمي (الوحدات والفصول والدروس) ================= */
  renderStructureTab(el) {
    const canManage = hasPermission('canManageStructure');
    const grades = window.AppState.grades;
    const units = window.AppState.units;
    const chapters = window.AppState.chapters;
    const lessons = window.AppState.lessons;

    const unitsHtml = units.map(u => {
      const g = grades.find(x => x.id === u.gradeId);
      return `
        <tr>
          <td><span class="pill-badge pill-final">وحدة ${escapeHTML(u.number)}</span></td>
          <td><strong>${escapeHTML(u.name)}</strong></td>
          <td>${escapeHTML(g?.name || '')}</td>
          <td>
            ${canManage ? `<button class="btn btn-danger btn-sm" onclick="AdminView.deleteStructureItem('units', '${u.id}')">🗑️ حذف</button>` : ''}
          </td>
        </tr>
      `;
    }).join('');

    const chaptersHtml = chapters.map(c => {
      const u = units.find(x => x.id === c.unitId);
      return `
        <tr>
          <td><span class="pill-badge pill-qbank">فصل ${escapeHTML(c.number)}</span></td>
          <td><strong>${escapeHTML(c.name)}</strong></td>
          <td>${escapeHTML(u?.name || '')}</td>
          <td>
            ${canManage ? `<button class="btn btn-danger btn-sm" onclick="AdminView.deleteStructureItem('chapters', '${c.id}')">🗑️ حذف</button>` : ''}
          </td>
        </tr>
      `;
    }).join('');

    const lessonsHtml = lessons.map(l => {
      const c = chapters.find(x => x.id === l.chapterId);
      return `
        <tr>
          <td><span class="pill-badge pill-lesson">درس ${escapeHTML(l.number)}</span></td>
          <td><strong>${escapeHTML(l.name)}</strong></td>
          <td>${escapeHTML(c?.name || '')}</td>
          <td>
            <button class="btn btn-gold btn-sm" onclick="AdminView.openHtmlExamEditorModal(null, 'lesson_quiz')">+ اختبار HTML</button>
            ${canManage ? `<button class="btn btn-danger btn-sm" onclick="AdminView.deleteStructureItem('lessons', '${l.id}')">🗑️ حذف</button>` : ''}
          </td>
        </tr>
      `;
    }).join('');

    el.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>📂 إدارة الوحدات والفصول والدروس</h2>
          <p style="color:var(--text-muted); font-size:0.88rem;">تنظيم التسلسل الهرمي لربط اختبارات الدروس به</p>
        </div>
        ${canManage ? `
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="AdminView.openQuickStructureModal('unit')">➕ إضافة وحدة</button>
            <button class="btn btn-primary btn-sm" onclick="AdminView.openQuickStructureModal('chapter')">➕ إضافة فصل</button>
            <button class="btn btn-primary btn-sm" onclick="AdminView.openQuickStructureModal('lesson')">➕ إضافة درس</button>
          </div>
        ` : ''}
      </div>

      <h3 style="margin-bottom:0.75rem; color:var(--chem-gold-light);">1. الوحدات الدراسية (${units.length})</h3>
      <div class="table-responsive" style="margin-bottom:1.75rem;">
        <table class="data-table">
          <thead><tr><th>الرقم</th><th>اسم الوحدة</th><th>الصف</th><th>إجراء</th></tr></thead>
          <tbody>${unitsHtml || '<tr><td colspan="4" style="text-align:center;">لا توجد وحدات.</td></tr>'}</tbody>
        </table>
      </div>

      <h3 style="margin-bottom:0.75rem; color:var(--chem-emerald);">2. الفصول الدراسية (${chapters.length})</h3>
      <div class="table-responsive" style="margin-bottom:1.75rem;">
        <table class="data-table">
          <thead><tr><th>الرقم</th><th>اسم الفصل</th><th>الوحدة</th><th>إجراء</th></tr></thead>
          <tbody>${chaptersHtml || '<tr><td colspan="4" style="text-align:center;">لا توجد فصول.</td></tr>'}</tbody>
        </table>
      </div>

      <h3 style="margin-bottom:0.75rem; color:#93c5fd;">3. الدروس (${lessons.length})</h3>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>الرقم</th><th>اسم الدرس</th><th>الفصل</th><th>إجراء</th></tr></thead>
          <tbody>${lessonsHtml || '<tr><td colspan="4" style="text-align:center;">لا توجد دروس.</td></tr>'}</tbody>
        </table>
      </div>
    `;
  },

  openQuickStructureModal(type) {
    const gradeOptions = window.AppState.grades.map(g => `<option value="${g.id}">${escapeHTML(g.name)}</option>`).join('');
    const unitOptions = window.AppState.units.map(u => `<option value="${u.id}">الوحدة ${escapeHTML(u.number)}: ${escapeHTML(u.name)}</option>`).join('');
    const chapterOptions = window.AppState.chapters.map(c => `<option value="${c.id}">الفصل ${escapeHTML(c.number)}: ${escapeHTML(c.name)}</option>`).join('');

    let extraSelects = '';
    if (type === 'unit') {
      extraSelects = `<div class="form-group"><label class="form-label">اختر الصف *</label><select id="stGradeId" class="form-control" required>${gradeOptions}</select></div>`;
    } else if (type === 'chapter') {
      extraSelects = `<div class="form-group"><label class="form-label">اختر الوحدة *</label><select id="stUnitId" class="form-control" required>${unitOptions}</select></div>`;
    } else if (type === 'lesson') {
      extraSelects = `<div class="form-group"><label class="form-label">اختر الفصل *</label><select id="stChapterId" class="form-control" required>${chapterOptions}</select></div>`;
    }

    const titleMap = { unit: '➕ إضافة وحدة دراسية', chapter: '➕ إضافة فصل دراسي', lesson: '➕ إضافة درس' };
    ModalManager.open({
      title: titleMap[type],
      bodyHtml: `
        ${extraSelects}
        <div class="form-row">
          <div class="form-group"><label class="form-label">الرقم *</label><input type="text" id="stNumber" class="form-control" required placeholder="مثال: 1"></div>
          <div class="form-group"><label class="form-label">الاسم *</label><input type="text" id="stName" class="form-control" required></div>
        </div>
        <div class="form-group"><label class="form-label">وصف مختصر</label><input type="text" id="stDesc" class="form-control"></div>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ModalManager.close()">إلغاء</button>
        <button class="btn btn-primary" onclick="AdminView.saveQuickStructure('${type}')">💾 حفظ</button>
      `
    });
  },

  async saveQuickStructure(type) {
    const number = document.getElementById('stNumber').value.trim();
    const name = document.getElementById('stName').value.trim();
    const description = document.getElementById('stDesc').value.trim();
    if (!number || !name) return showToast('يرجى إدخال الرقم والاسم.', 'error');

    if (type === 'unit') {
      const gradeId = document.getElementById('stGradeId').value;
      if (!gradeId) return showToast('اختر الصف أولاً.', 'error');
      window.AppState.units.push({ id: generateId('unit'), gradeId, number, name, description, order: window.AppState.units.length + 1 });
    } else if (type === 'chapter') {
      const unitId = document.getElementById('stUnitId').value;
      const unit = window.AppState.units.find(u => u.id === unitId);
      if (!unit) return showToast('اختر الوحدة أولاً.', 'error');
      window.AppState.chapters.push({ id: generateId('ch'), gradeId: unit.gradeId, unitId, number, name, description, order: window.AppState.chapters.length + 1 });
    } else if (type === 'lesson') {
      const chapterId = document.getElementById('stChapterId').value;
      const ch = window.AppState.chapters.find(c => c.id === chapterId);
      if (!ch) return showToast('اختر الفصل أولاً.', 'error');
      window.AppState.lessons.push({ id: generateId('lesson'), gradeId: ch.gradeId, unitId: ch.unitId, chapterId, number, name, description, order: window.AppState.lessons.length + 1 });
    }

    await persistAppState();
    ModalManager.close();
    showToast('تمت الإضافة بنجاح.');
    this.renderStructureTab(document.getElementById('adminTabContent'));
  },

  async deleteStructureItem(collection, id) {
    if (!confirm('⚠️ هل أنت متأكد من الحذف؟')) return;
    window.AppState[collection] = window.AppState[collection].filter(x => x.id !== id);
    await persistAppState();
    showToast('تم الحذف بنجاح.');
    this.renderStructureTab(document.getElementById('adminTabContent'));
  },

  /* ================= 7. المظهر والشعار ================= */
  async renderBrandingTab(el) {
    if (!hasPermission('canManageBranding')) {
      el.innerHTML = `<div class="security-alert-box">🔒 صلاحية تعديل المظهر والشعار معطلة من إعدادات الصلاحيات.</div>`;
      return;
    }
    const s = window.AppState.settings;
    let logoPreview = 'assets/images/default-logo.svg';
    if (s.logoBlobId) {
      const url = await window.examsDB.getBlobURL(s.logoBlobId);
      if (url) logoPreview = registerObjectURL(url);
    }

    el.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>🎨 إدارة المظهر وهوية المنصة والشعار</h2>
          <p style="color:var(--text-muted); font-size:0.88rem;">تخصيص شعار المنصة، العنوان الرئيسي، ونمط الألوان</p>
        </div>
      </div>

      <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1.75rem; max-width:720px;">
        <div style="display:flex; align-items:center; gap:1.25rem; margin-bottom:1.5rem; padding-bottom:1.25rem; border-bottom:1px solid var(--border-subtle);">
          <img src="${logoPreview}" style="width:82px; height:82px; border-radius:50%; border:2px solid var(--chem-gold); object-fit:cover; background:#0f172a;">
          <div>
            <h4>شعار منصة المثالي في الاختبارات</h4>
            <p style="font-size:0.84rem; color:var(--text-muted);">يمكنك رفع شعار مخصص بصيغة PNG أو SVG أو JPG</p>
          </div>
        </div>

        <form id="brandingForm">
          <div class="form-group"><label class="form-label">رفع شعار جديد</label><input type="file" id="bLogoFile" class="form-control" accept="image/*"></div>
          <div class="form-group"><label class="form-label">اسم المنصة في أعلى الصفحة *</label><input type="text" id="bName" class="form-control" required value="${escapeHTML(s.platformName)}"></div>
          <div class="form-group"><label class="form-label">الوصف الفرعي للمنصة</label><input type="text" id="bSub" class="form-control" value="${escapeHTML(s.platformSubtitle)}"></div>
          <div class="form-group">
            <label class="form-label">نمط الألوان</label>
            <select id="bTheme" class="form-control">
              <option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>الوضع الليلي الفخم (أزرق داكن + ذهبي + زمردي)</option>
              <option value="light" ${s.theme === 'light' ? 'selected' : ''}>الوضع النهاري المشرق</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary">💾 حفظ المظهر</button>
        </form>
      </div>
    `;

    document.getElementById('brandingForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const logoFile = document.getElementById('bLogoFile').files[0];
      if (logoFile) {
        if (window.AppState.settings.logoBlobId) await window.examsDB.deleteBlob(window.AppState.settings.logoBlobId);
        const newBlobId = generateId('blob_logo');
        await window.examsDB.saveBlob(newBlobId, logoFile);
        window.AppState.settings.logoBlobId = newBlobId;
      }
      window.AppState.settings.platformName = document.getElementById('bName').value.trim() || 'منصة المثالي في الاختبارات';
      window.AppState.settings.platformSubtitle = document.getElementById('bSub').value.trim();
      window.AppState.settings.theme = document.getElementById('bTheme').value;
      await persistAppState();
      showToast('تم حفظ المظهر والشعار بنجاح.');
      this.renderBrandingTab(el);
    });
  },

  /* ================= 8. الصلاحيات والأمان (لوحة تحكم صلاحيات الأدمن وبيئة تشغيل HTML) ================= */
  renderPermissionsTab(el) {
    const s = window.AppState.settings;
    const p = s.permissions;

    const permItems = [
      { key: 'canImportHtmlFiles', label: '📂 السماح باستيراد ملفات HTML جاهزة من الجهاز مباشرة' },
      { key: 'canCreateHtmlExams', label: '➕ السماح بإنشاء اختبارات وبنوك أسئلة HTML جديدة بالمحرر' },
      { key: 'canEditHtmlCode', label: '✏️ السماح بتعديل كود HTML للاختبارات القائمة' },
      { key: 'canDeleteExams', label: '🗑️ السماح بحذف الاختبارات النهائية وبنوك الأسئلة' },
      { key: 'canManageGrades', label: '🎓 السماح بإضافة وتعديل وحذف الصفوف الدراسية' },
      { key: 'canManageStructure', label: '📂 السماح بتعديل الوحدات والفصول والدروس' },
      { key: 'canManageBranding', label: '🎨 السماح بتغيير شعار واسم ومظهر المنصة' },
      { key: 'canBackupRestore', label: '💾 السماح بتصدير واستعادة النسخ الاحتياطية' },
      { key: 'allowIframeScripts', label: '⚙️ تفعيل تشغيل أكواد JavaScript داخل الاختبارات (موصى به للتصحيح التلقائي)' },
      { key: 'allowIframeForms', label: '📝 السماح بالنماذج والقوائم المنسدلة داخل الاختبارات' },
      { key: 'allowIframeModals', label: '🔔 السماح بالنوافذ التنبيهية داخل الاختبار' }
    ];

    const permsHtml = permItems.map(item => `
      <div class="perm-card">
        <label for="perm_${item.key}">${item.label}</label>
        <input type="checkbox" id="perm_${item.key}" ${p[item.key] !== false ? 'checked' : ''} style="width:20px; height:20px; accent-color:var(--chem-emerald);">
      </div>
    `).join('');

    el.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>🛡️ إدارة صلاحيات الأدمن والأمان</h2>
          <p style="color:var(--text-muted); font-size:0.88rem;">تحكم كامل في صلاحيات التحرير والحذف، بيئة تشغيل HTML، وكلمة مرور الإدارة</p>
        </div>
      </div>

      <form id="permissionsAndSecurityForm">
        <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1.5rem; margin-bottom:1.5rem;">
          <h3 style="color:var(--chem-gold-light); margin-bottom:0.5rem;">🎛️ مصفوفة الصلاحيات والتحكم</h3>
          <p style="color:var(--text-muted); font-size:0.86rem; margin-bottom:1rem;">يمكنك تفعيل أو قفل أي صلاحية في لوحة الإدارة أو في بيئة تشغيل اختبارات HTML:</p>
          <div class="perm-grid">${permsHtml}</div>

          <div style="margin-top:1.25rem; padding-top:1rem; border-top:1px solid var(--border-subtle);">
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700;">
              <input type="checkbox" id="sAllowExamSourceDl" ${s.allowExamSourceDownload === true ? 'checked' : ''} style="width:18px; height:18px;">
              <span>⬇️ السماح للطلاب بتحميل كود الاختبار بصيغة HTML (إغلاقه يحمي اختباراتك من النسخ)</span>
            </label>
          </div>
        </div>

        <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1.5rem; max-width:680px;">
          <h3 style="color:var(--chem-emerald); margin-bottom:1rem;">🔐 بيانات الدخول ومهلة الجلسة</h3>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">اسم مستخدم الإدارة *</label>
              <input type="text" id="sAdminUser" class="form-control" required value="${escapeHTML(s.adminUsername)}">
            </div>
            <div class="form-group">
              <label class="form-label">مهلة الخمول لإغلاق الجلسة (بالدقائق)</label>
              <input type="number" id="sTimeout" class="form-control" min="5" max="240" value="${s.sessionTimeoutMinutes || 30}">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">كلمة المرور الجديدة (اختياري)</label>
              <input type="password" id="sNewPass" class="form-control" placeholder="اتركها فارغة للإبقاء على الحالية">
            </div>
            <div class="form-group">
              <label class="form-label">تأكيد كلمة المرور الجديدة</label>
              <input type="password" id="sConfirmPass" class="form-control" placeholder="••••••••">
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-lg" style="margin-top:0.5rem;">💾 حفظ الصلاحيات وإعدادات الأمان</button>
        </div>
      </form>
    `;

    document.getElementById('permissionsAndSecurityForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      for (const item of permItems) {
        const cb = document.getElementById(`perm_${item.key}`);
        if (cb) window.AppState.settings.permissions[item.key] = cb.checked;
      }
      window.AppState.settings.allowExamSourceDownload = document.getElementById('sAllowExamSourceDl').checked;

      const newUser = document.getElementById('sAdminUser').value.trim();
      const timeout = parseInt(document.getElementById('sTimeout').value, 10) || 30;
      const newPass = document.getElementById('sNewPass').value;
      const confirmPass = document.getElementById('sConfirmPass').value;

      if (!newUser) return showToast('اسم المستخدم مطلوب.', 'error');
      if (newPass) {
        if (newPass.length < 4) return showToast('كلمة المرور يجب أن تكون 4 أحرف على الأقل.', 'error');
        if (newPass !== confirmPass) return showToast('كلمتا المرور غير متطابقتين.', 'error');
        window.AppState.settings.adminPasswordHash = await sha256(newPass);
      }

      window.AppState.settings.adminUsername = newUser;
      window.AppState.settings.sessionTimeoutMinutes = timeout;

      await persistAppState();
      showToast('تم حفظ الصلاحيات وإعدادات الأمان بنجاح!');
    });
  },

  /* ================= 9. النسخ الاحتياطي ================= */
  renderBackupTab(el) {
    if (!hasPermission('canBackupRestore')) {
      el.innerHTML = `<div class="security-alert-box">🔒 صلاحية النسخ الاحتياطي معطلة من إعدادات الصلاحيات.</div>`;
      return;
    }

    el.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>💾 النسخ الاحتياطي واستعادة البيانات (JSON)</h2>
          <p style="color:var(--text-muted); font-size:0.88rem;">احتفظ بنسخة كاملة من جميع الاختبارات النهائية وبنوك الأسئلة وأكواد HTML الخاصة بك</p>
        </div>
      </div>

      <div class="cards-grid">
        <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1.5rem;">
          <h3 style="color:var(--chem-emerald); margin-bottom:0.6rem;">📤 تصدير نسخة احتياطية كاملة</h3>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.25rem;">
            تحميل ملف <strong>JSON</strong> يضم جميع الصفوف، الاختبارات النهائية، بنوك الأسئلة التفاعلية، وأكواد HTML والصور.
          </p>
          <button class="btn btn-primary" onclick="AdminView.exportBackup()">⬇️ تحميل النسخة الاحتياطية (JSON)</button>
        </div>

        <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1.5rem;">
          <h3 style="color:var(--chem-gold-light); margin-bottom:0.6rem;">📥 استعادة نسخة احتياطية</h3>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.25rem;">
            اختر ملف النسخة الاحتياطية (<strong>.json</strong>) لاسترجاع جميع بيانات المنصة فوراً.
          </p>
          <input type="file" id="backupImportFile" accept=".json,application/json" class="form-control" style="margin-bottom:0.85rem;">
          <button class="btn btn-gold" onclick="AdminView.importBackup()">⬆️ استعادة البيانات</button>
        </div>
      </div>
    `;
  },

  async exportBackup() {
    const blobs = await window.examsDB.getAllBlobs();
    const serializedBlobs = [];
    for (const rec of blobs) {
      const dataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(rec.blob);
      });
      serializedBlobs.push({ id: rec.id, name: rec.name, type: rec.type, dataUrl });
    }

    const payload = {
      platform: 'منصة المثالي في الاختبارات',
      exportedAt: new Date().toISOString(),
      state: window.AppState,
      blobs: serializedBlobs
    };

    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AlMithali_Exams_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('تم تصدير النسخة الاحتياطية بنجاح!');
  },

  async importBackup() {
    const input = document.getElementById('backupImportFile');
    if (!input.files || !input.files[0]) return showToast('يرجى اختيار ملف JSON أولاً.', 'error');
    if (!confirm('⚠️ سيتم استبدال البيانات الحالية بالنسخة الاحتياطية. هل تريد المتابعة؟')) return;

    try {
      const parsed = JSON.parse(await input.files[0].text());
      if (!parsed.state || !Array.isArray(parsed.state.grades)) throw new Error('ملف غير صالح');
      await window.examsDB.clearAllBlobs();
      if (Array.isArray(parsed.blobs)) {
        for (const item of parsed.blobs) {
          const blob = await (await fetch(item.dataUrl)).blob();
          await window.examsDB.saveBlob(item.id, blob, { name: item.name, type: item.type });
        }
      }
      window.AppState = parsed.state;
      await persistAppState();
      showToast('تمت استعادة النسخة الاحتياطية بنجاح!');
      this.renderDashboardTab(document.getElementById('adminTabContent'));
    } catch (e) {
      showToast('فشل استيراد ملف النسخة الاحتياطية.', 'error');
    }
  },

  /* ================= أدوات مساعدة للقوائم المترابطة والسحب والإفلات ================= */
  populateUnitsSelect(gradeSelId, unitSelId, chSelId = null, lessonSelId = null) {
    const gradeId = document.getElementById(gradeSelId).value;
    const unitSel = document.getElementById(unitSelId);
    if (!unitSel) return;
    const units = window.AppState.units.filter(u => u.gradeId === gradeId);
    unitSel.innerHTML = `<option value="">-- اختر الوحدة --</option>` +
      units.map(u => `<option value="${u.id}">الوحدة ${escapeHTML(u.number)}: ${escapeHTML(u.name)}</option>`).join('');
    if (chSelId && document.getElementById(chSelId)) document.getElementById(chSelId).innerHTML = `<option value="">-- اختر الفصل --</option>`;
    if (lessonSelId && document.getElementById(lessonSelId)) document.getElementById(lessonSelId).innerHTML = `<option value="">-- اختر الدرس --</option>`;
  },

  populateChaptersSelect(unitSelId, chSelId, lessonSelId = null) {
    const unitId = document.getElementById(unitSelId).value;
    const chSel = document.getElementById(chSelId);
    if (!chSel) return;
    const chapters = window.AppState.chapters.filter(c => c.unitId === unitId);
    chSel.innerHTML = `<option value="">-- اختر الفصل --</option>` +
      chapters.map(c => `<option value="${c.id}">الفصل ${escapeHTML(c.number)}: ${escapeHTML(c.name)}</option>`).join('');
    if (lessonSelId && document.getElementById(lessonSelId)) document.getElementById(lessonSelId).innerHTML = `<option value="">-- اختر الدرس --</option>`;
  },

  populateLessonsSelect(chSelId, lessonSelId) {
    const chId = document.getElementById(chSelId).value;
    const lSel = document.getElementById(lessonSelId);
    if (!lSel) return;
    const lessons = window.AppState.lessons.filter(l => l.chapterId === chId);
    lSel.innerHTML = `<option value="">-- اختر الدرس --</option>` +
      lessons.map(l => `<option value="${l.id}">الدرس ${escapeHTML(l.number)}: ${escapeHTML(l.name)}</option>`).join('');
  },

  enableTableDragSort(tbodyId, targetArray) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    let draggedRow = null;
    tbody.querySelectorAll('tr[draggable="true"]').forEach(row => {
      row.addEventListener('dragstart', () => { draggedRow = row; row.classList.add('dragging'); });
      row.addEventListener('dragend', async () => {
        row.classList.remove('dragging');
        draggedRow = null;
        const orderedIds = Array.from(tbody.querySelectorAll('tr[data-id]')).map(r => r.dataset.id);
        orderedIds.forEach((id, idx) => {
          const item = targetArray.find(x => x.id === id);
          if (item) item.order = idx + 1;
        });
        await persistAppState();
        showToast('تم تحديث الترتيب بنجاح.');
      });
      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (!draggedRow || draggedRow === row) return;
        const rect = row.getBoundingClientRect();
        const next = (e.clientY - rect.top) / (rect.bottom - rect.top) > 0.5;
        tbody.insertBefore(draggedRow, next ? row.nextSibling : row);
      });
    });
  }
};

window.AdminView = AdminView;
