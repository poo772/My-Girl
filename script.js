const track = document.getElementById('track');
const totalSlides = 7;
const VIDEO_SLIDE_INDEX = 4;
let current = 0;

// build dots
const dotsWrap = document.getElementById('dots');
for(let i=0;i<totalSlides;i++){
  const d = document.createElement('div');
  d.className = 'dot' + (i===0 ? ' active' : '');
  dotsWrap.appendChild(d);
}
function updateDots(){
  [...dotsWrap.children].forEach((d,i)=> d.classList.toggle('active', i===current));
}

const ourVideo = document.getElementById('ourVideo');
function handleVideoState(){
  if(!ourVideo) return;
  if(current === VIDEO_SLIDE_INDEX){
    ourVideo.currentTime = 0;
    ourVideo.play().catch(()=>{ /* file video belum diganti / autoplay diblokir browser */ });
  } else {
    ourVideo.pause();
  }
}

function goTo(index){
  current = Math.max(0, Math.min(totalSlides-1, index));
  track.style.transform = `translateX(-${current * (100/totalSlides)}%)`;
  updateDots();
  handleVideoState();
}

function openEnvelope(){
  document.getElementById('phone').classList.add('opened');
  startMusic();
  setTimeout(()=>{ goTo(1); }, 550);
}

function startMusic(){
  const bgm = document.getElementById('bgm');
  bgm.play().catch(()=>{ /* file musik belum diganti / browser memblokir autoplay */ });
}

// falling hearts on closing screen
const fallWrap = document.getElementById('fallWrap');
const heartIcons = ['✨','💙','🤍','💐'];
for(let i=0;i<16;i++){
  const h = document.createElement('div');
  h.className = 'heart-fall';
  h.textContent = heartIcons[Math.floor(Math.random()*heartIcons.length)];
  h.style.left = Math.random()*100 + '%';
  h.style.animationDuration = (5+Math.random()*5) + 's';
  h.style.animationDelay = (Math.random()*6) + 's';
  fallWrap.appendChild(h);
}

// soft glowing "I LOVE YOU" text falling behind the letter (bersamaan, ukuran & kecepatan acak)
const loveFallWrap = document.getElementById('loveFallWrap');
for(let i=0;i<7;i++){
  const t = document.createElement('div');
  t.className = 'love-fall';
  t.textContent = 'I LOVE YOU';
  t.style.left = (Math.random()*70) + '%';
  t.style.fontSize = (10 + Math.random()*8) + 'px';
  t.style.animationDuration = (6 + Math.random()*4) + 's';
  t.style.animationDelay = '0s';
  loveFallWrap.appendChild(t);
}
