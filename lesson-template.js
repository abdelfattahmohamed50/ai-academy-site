const params = new URLSearchParams(window.location.search);
const lessonTrack = params.get('track');
const lessonNumber = Number(params.get('lesson'));
const lesson = window.trackContent?.[lessonTrack]?.lessons?.[lessonNumber - 1];
const trackNames = { students: 'مسار الطلبة', teachers: 'مسار المدرسين' };
const businessVideos = [
  'https://youtu.be/_fIs9G0PbsI',
  'https://youtu.be/zFxRCR2DTg8',
  'https://youtu.be/vIotjVKQeBQ',
  'https://youtu.be/N9QKhsYy8FI',
  'https://youtu.be/y2ZHxQlrX8M',
  'https://youtu.be/3-F5pvU3Pbs',
  'https://youtu.be/qdRfDyuD_3k'
];
const businessAudio = [
  'lesson-01-ai-basics.mp3',
  'lesson-02-customer-replies.mp3',
  'lesson-03-selling-post.mp3',
  'lesson-04-product-photo.mp3',
  'lesson-05-product-description.mp3',
  'lesson-06-content-calendar.mp3',
  null
];

if (!lesson || !Number.isInteger(lessonNumber) || lessonNumber < 1) {
  document.querySelector('#lesson-title').textContent = 'الدرس غير موجود';
  document.querySelector('#lesson-summary').textContent = 'ارجع للمسارات واختار درسًا من القائمة.';
  document.querySelector('.lesson-template').hidden = true;
} else {
  const title = document.querySelector('#lesson-title');
  title.textContent = lesson.title;
  document.querySelector('#lesson-number').textContent = String(lessonNumber).padStart(2, '0');
  document.querySelector('#lesson-track-label').textContent = `${trackNames[lessonTrack] || 'مسار أصحاب المشاريع'} · الدرس ${String(lessonNumber).padStart(2, '0')}`;
  document.querySelector('#lesson-summary').textContent = lesson.summary;
  document.querySelector('#lesson-objective').textContent = lesson.objective;
  document.querySelector('#lesson-example').textContent = lesson.example;
  document.querySelector('#lesson-practice').textContent = lesson.practice;
  document.querySelector('#lesson-check').textContent = lesson.check;
  document.querySelector('#lesson-safety').textContent = lesson.safety;
  const trackLabel = trackNames[lessonTrack] || 'مسار أصحاب المشاريع';
  document.querySelector('#track-back').href = lessonTrack === 'business' ? 'index.html#courses' : `tracks/${lessonTrack}.html`;
  document.querySelector('#track-back').textContent = `← ${trackLabel}`;
  document.title = `${lesson.title} | ${trackLabel} | AI Academy`;

  if (lessonTrack === 'business') {
    const audioBox = document.querySelector('#lesson-audio');
    const player = document.querySelector('#lesson-audio-player');
    const audioFile = businessAudio[lessonNumber - 1];
    const videoUrl = businessVideos[lessonNumber - 1];
    if (videoUrl) {
      document.querySelector('#lesson-video-link').href = videoUrl;
      audioBox.hidden = false;
    }
    if (audioFile) {
      document.querySelector('#lesson-audio-source').src = `audio/${audioFile}`;
      player.hidden = false;
      player.load();
      document.querySelector('#lesson-status').textContent = 'الصوت والفيديو مرتبطان بالدرس نفسه.';
    } else {
      player.hidden = true;
      const kicker = audioBox.querySelector('.kicker');
      if (kicker) kicker.textContent = 'فيديو الدرس على يوتيوب';
      document.querySelector('#lesson-status').textContent = 'فيديو الدرس متاح الآن على يوتيوب.';
    }
  }
}
