const $ = selector => document.querySelector(selector);
const $all = selector => Array.from(document.querySelectorAll(selector));


function showSection(sectionId) {
  const sections = $all('.section');
  sections.forEach(sec => sec.classList.add('hidden'));
  const target = $("#" + sectionId);
  if(target){
    target.classList.remove('hidden');
    playArcadeSound('pop');
    flashScreen();
  }
}


const sounds = {
  pop: 'https://actions.google.com/sounds/v1/cartoon/pop.ogg',
  blip: 'https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg',
  select: 'https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg'
};
function playArcadeSound(name='pop'){
  try {
    const audio = new Audio(sounds[name] || sounds.pop);
    audio.volume = 0.4;
    audio.play();
  } catch(e){ }
}


function flashScreen(){
  const overlay = document.createElement('div');
  overlay.className = 'screen-flash';
  document.body.appendChild(overlay);
  setTimeout(()=> overlay.classList.add('fade'), 40);
  setTimeout(()=> overlay.remove(), 400);
  const container = document.querySelector('.arcade-container');
  container.classList.add('shake');
  setTimeout(()=> container.classList.remove('shake'), 300);
}

function typeIntro(selector, text, speed=30){
  const el = $(selector);
  if(!el) return;
  el.textContent = '';
  let i = 0;
  const interval = setInterval(()=>{
    el.textContent += text[i++] || '';
    if(i>=text.length) clearInterval(interval);
  }, speed);
}


let starCanvas, starCtx, stars = [], starAnim;
function initStarfield(){
  starCanvas = document.createElement('canvas');
  starCanvas.id = 'starfield';
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  document.body.appendChild(starCanvas);
  starCtx = starCanvas.getContext('2d');
  for(let i=0;i<120;i++) stars.push({x: Math.random()*starCanvas.width, y: Math.random()*starCanvas.height, s: Math.random()*1.6});
  starAnim = requestAnimationFrame(drawStars);
  window.addEventListener('resize', ()=>{
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
  });
}
function drawStars(){
  starCtx.clearRect(0,0,starCanvas.width, starCanvas.height);
  for(const st of stars){
    st.x -= 0.4 + st.s*0.2;
    if(st.x<0) st.x=starCanvas.width;
    starCtx.fillStyle = 'rgba(170,255,170,' + (0.3 + st.s*0.4) + ')';
    starCtx.fillRect(st.x, st.y, st.s, st.s);
  }
  starAnim = requestAnimationFrame(drawStars);
}


function initAvatar(){
  const avatar = $('#pixel-avatar');
  if(!avatar) return;
  let frame = 0;
  setInterval(()=>{
    avatar.style.backgroundPosition = (frame%4 * -64) + 'px 0px';
    frame++;
  }, 250);
}


function initProjects(){
  $all('.project .view').forEach(btn => btn.addEventListener('click', e => {
    const p = e.currentTarget.closest('.project');
    openProjectModal(p.dataset.title, p.dataset.desc);
  }));
}
function openProjectModal(title, desc){
  const modal = $('#project-modal');
  if(!modal) return;
  modal.querySelector('.modal-title').textContent = title;
  modal.querySelector('.modal-body').textContent = desc;
  modal.classList.remove('hidden');
  playArcadeSound('select');
}
function closeProjectModal(){
  const modal = $('#project-modal');
  if(modal) modal.classList.add('hidden');
}

function initContact(){
  const form = $('#contact-form');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    if(!name||!email||!msg){ form.classList.add('invalid'); return; }
    form.classList.remove('invalid');
    playArcadeSound('blip');
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled=true; btn.textContent='Sending...';
    setTimeout(()=>{ btn.textContent='Sent ✓'; btn.disabled=false; form.reset(); },900);
  });
}


function initShortcuts(){
  window.addEventListener('keydown', e=>{
    if(document.activeElement.tagName==='INPUT'||document.activeElement.tagName==='TEXTAREA') return;
    if(e.key.toLowerCase()==='a') showSection('about');
    if(e.key.toLowerCase()==='s') showSection('skills');
    if(e.key.toLowerCase()==='c') showSection('contact');
    if(e.key.toLowerCase()==='p') showSection('projects');
    if(e.key==='Escape') closeProjectModal();
  });
}



function initExtraAbout() {
  const btn = $('#show-more-btn');
  const extra = $('#extra-about');

  if (!btn || !extra) return;

  btn.addEventListener('click', () => {
    extra.classList.toggle('hidden');
    playArcadeSound('select');
  });
}



function initAll(){
  typeIntro('.title-sub', "Press START to explore the portfolio...",25);
  initStarfield();
  initAvatar();
  initProjects();
  initContact();
  initShortcuts();

 
  initExtraAbout();

  const modalClose = $('#project-modal-close'); 
  if(modalClose) modalClose.addEventListener('click', closeProjectModal);

  const resumeBtn = $('#download-resume'); 
  if(resumeBtn) resumeBtn.addEventListener('click', downloadResume);
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', initAll);
else initAll();

window.showSection = showSection;