const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));

document.querySelectorAll('.courses .course-card').forEach((card,index)=>{
  const lessonPage=document.createElement('a');
  lessonPage.className='audio-page-link';
  lessonPage.href=`lesson.html?track=business&lesson=${index+1}`;
  lessonPage.textContent='صفحة الدرس والصوت';
  card.append(lessonPage);
});
