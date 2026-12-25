const params = new URLSearchParams(window.location.search);
const lessonTrack = params.get('track');
const lessonNumber = Number(params.get('lesson'));
const lesson = window.trackContent?.[lessonTrack]?.lessons?.[lessonNumber - 1];
const trackNames = { students: 'مسار الطلبة', teachers: 'مسار المدرسين' };

if (!lesson || !Number.isInteger(lessonNumber) || lessonNumber < 1) {
  document.querySelector('#lesson-title').textContent = 'الدرس غير موجود';
  document.querySelector('#lesson-summary').textContent = 'ارجع للمسارات واختار درسًا من القائمة.';
  document.querySelector('.lesson-template').hidden = true;
} else {
  const title = document.querySelector('#lesson-title');
  title.textContent = lesson.title;
  document.querySelector('#lesson-number').textContent = String(lessonNumber).padStart(2, '0');
  document.querySelector('#lesson-track-label').textContent = `${trackNames[lessonTrack]} · الدرس ${String(lessonNumber).padStart(2, '0')}`;
  document.querySelector('#lesson-summary').textContent = lesson.summary;
  document.querySelector('#lesson-objective').textContent = lesson.objective;
  document.querySelector('#lesson-example').textContent = lesson.example;
  document.querySelector('#lesson-practice').textContent = lesson.practice;
  document.querySelector('#lesson-check').textContent = lesson.check;
  document.querySelector('#lesson-safety').textContent = lesson.safety;
  document.querySelector('#track-back').href = `tracks/${lessonTrack}.html`;
  document.querySelector('#track-back').textContent = `← ${trackNames[lessonTrack]}`;
  document.title = `${lesson.title} | ${trackNames[lessonTrack]} | AI Academy`;
}
