/* استيراد الاختبارات المرفقة مع ملفات الموقع تلقائياً لكل متصفح جديد.
   هذه الملفات ثابتة ضمن نشر Netlify؛ أما الاختبارات التي يضيفها الأدمن لاحقاً
   فتظل محلية في IndexedDB إلى أن يتم ربط قاعدة بيانات سحابية مشتركة. */
const BUNDLED_EXAMS = [
  // الصف العاشر - الاختبارات النهائية
  ...[
    'g10_exam_1_student (2).html','g10_exam_2_student.html','g10_exam_3_student.html',
    'g10_exam_4_student.html','g10_exam_5_student.html','g10_exam_6_student.html',
    'g10_exam_7_student.html','g10_exam_8_student.html','g10_exam_9_student.html','g10_exam_10_student.html'
  ].map((file, i) => ({file, gradeId:'grade_10', category:'final_exam', title:`اختبار كيمياء - الصف العاشر - نموذج ${i+1}`})),
  // الصف الحادي عشر العلمي - الاختبارات النهائية
  ...[
    ['g11_exam_2021_2022_student.html','اختبار نهائي 2021-2022'],
    ['g11_exam_2022_2023_student.html','اختبار نهائي 2022-2023'],
    ['g11_exam_2023_2024_student.html','اختبار نهائي 2023-2024'],
    ['g11_exam_2023_2024_student (1).html','اختبار نهائي 2023-2024 (نسخة أخرى)'],
    ['g11_exam_2024_2025_student.html','اختبار نهائي 2024-2025'],
    ['g11_exam_2025_2026_student.html','اختبار نهائي 2025-2026']
  ].map(([file,title]) => ({file, gradeId:'grade_11', category:'final_exam', title})),
  // الصف الثاني عشر العلمي - الاختبارات النهائية
  ...[
    ['exam_2019_2020_student (1).html','اختبار نهائي 2019-2020'],
    ['exam_2022_2023_student (1).html','اختبار نهائي 2022-2023'],
    ['exam_2023_2024_student (1).html','اختبار نهائي 2023-2024'],
    ['exam_2024_2025_student (1).html','اختبار نهائي 2024-2025'],
    ['exam_2025_2026_student (1).html','اختبار نهائي 2025-2026']
  ].map(([file,title]) => ({file, gradeId:'grade_12', category:'final_exam', title})),
  // بنوك الأسئلة التفاعلية
  {file:'بنك عاشر كيمياء تفاعلي - نسخة الطالب (5).html', gradeId:'grade_10', category:'question_bank', title:'بنك أسئلة الكيمياء التفاعلي - الصف العاشر'},
  {file:'بنك_تفاعلي_كيمياء_حادي_عشر_علمي_فترة_أولى_نسخة_الطالب (4).html', gradeId:'grade_11', category:'question_bank', title:'بنك الكيمياء التفاعلي - الصف الحادي عشر العلمي - الفترة الأولى'},
  {file:'بنك_كيمياء_12ع_نسخة_الطالب_المحمية (1).html', gradeId:'grade_12', category:'question_bank', title:'بنك الكيمياء التفاعلي - الصف الثاني عشر العلمي'}
];

async function importBundledExams() {
  if (!window.AppState) return;
  let changed = false;
  for (const item of BUNDLED_EXAMS) {
    const id = 'bundled_' + item.file;
    if (window.AppState.exams.some(ex => ex.id === id)) continue;
    try {
      const url = new URL(item.file.split('/').map(encodeURIComponent).join('/'), location.href);
      const response = await fetch(url.href, {cache:'force-cache'});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const htmlCode = await response.text();
      if (!/<!doctype\s+html|<html[\s>]/i.test(htmlCode)) throw new Error('ملف HTML غير صالح');
      window.AppState.exams.push({
        id, category:item.category, gradeId:item.gradeId, unitId:'', chapterId:'', lessonId:'',
        title:item.title, durationMinutes:null, description:'اختبار مرفق مع ملفات المنصة',
        status:'published', htmlCode, order:window.AppState.exams.length + 1,
        createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), bundled:true
      });
      changed = true;
    } catch (error) {
      console.error('تعذر تحميل الاختبار المرفق:', item.file, error);
    }
  }
  if (changed) await persistAppState();
}
window.importBundledExams = importBundledExams;
