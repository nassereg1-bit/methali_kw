/**
 * منصة المثالي في الاختبارات - الموجه الرئيسي وإدارة النوافذ المنبثقة
 */

const ModalManager = {
  open({ title, bodyHtml, footerHtml = '', wide = false, fullscreen = false }) {
    const backdrop = document.getElementById('appModalBackdrop');
    const box = document.getElementById('appModalBox');
    document.getElementById('appModalTitle').innerHTML = title;
    document.getElementById('appModalBody').innerHTML = bodyHtml;
    document.getElementById('appModalFooter').innerHTML = footerHtml;

    box.classList.remove('modal-wide', 'modal-fullscreen');
    if (fullscreen) box.classList.add('modal-fullscreen');
    else if (wide) box.classList.add('modal-wide');

    backdrop.classList.add('open');
  },

  close() {
    document.getElementById('appModalBackdrop').classList.remove('open');
    document.getElementById('appModalBody').innerHTML = '';
    document.getElementById('appModalFooter').innerHTML = '';
  }
};

window.ModalManager = ModalManager;

const Router = {
  currentRoute: 'student-home',
  params: {},

  async navigate(route, params = {}) {
    this.currentRoute = route;
    this.params = params;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.updateHeaderButtons();

    const mainEl = document.getElementById('mainAppContainer');
    if (!mainEl) return;

    if (route === 'student-home') {
      await StudentView.renderHome(mainEl);
    } else if (route === 'student-grade') {
      await StudentView.renderGrade(mainEl, params.gradeId);
    } else if (route === 'student-grade-category') {
      StudentView.renderGradeCategory(mainEl, params.gradeId, params.category);
    } else if (route === 'student-unit') {
      await StudentView.renderUnit(mainEl, params.unitId);
    } else if (route === 'student-chapter') {
      await StudentView.renderChapter(mainEl, params.chapterId);
    } else if (route === 'student-lesson') {
      StudentView.renderLesson(mainEl, params.lessonId);
    } else if (route.startsWith('admin')) {
      const tab = route.replace('admin-', '') || 'dashboard';
      await AdminView.renderShell(mainEl, tab === 'admin' ? 'dashboard' : tab);
    }
  },

  updateHeaderButtons() {
    const actionsEl = document.getElementById('headerActionsArea');
    if (!actionsEl) return;
    const isAdminRoute = this.currentRoute.startsWith('admin');
    const isLogged = AdminAuth.isAuthenticated();

    if (isAdminRoute) {
      actionsEl.innerHTML = `
        <button class="btn btn-outline btn-sm" onclick="Router.navigate('student-home')">🎓 معاينة واجهة الطالب</button>
        ${isLogged ? `<button class="btn btn-danger btn-sm" onclick="AdminAuth.logout(false)">🚪 خروج</button>` : ''}
      `;
    } else {
      actionsEl.innerHTML = `
        <button class="btn btn-gold btn-sm" onclick="Router.navigate('admin-dashboard')">⚙️ لوحة الإدارة (Admin)</button>
      `;
    }
  }
};

window.Router = Router;

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await loadAppState();
    if (window.importBundledExams) await window.importBundledExams();
    if (AdminAuth.isAuthenticated()) AdminAuth.startActivityMonitor();
    await Router.navigate('student-home');
  } catch (err) {
    console.error(err);
    showToast('حدث خطأ أثناء تحميل المنصة.', 'error');
  }
});
