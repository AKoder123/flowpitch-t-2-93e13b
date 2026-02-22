document.addEventListener('DOMContentLoaded',function(){
  const data = window.DECK_CONTENT;
  const slidesData = Array.isArray(data.slides)?data.slides:[];
  const slidesContainer = document.getElementById('slides');
  const progressEl = document.getElementById('progress');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let index = 0;

  function render(){
    slidesContainer.innerHTML = '';
    slidesData.forEach((s,i)=>{
      const sec = document.createElement('section');
      sec.className = 'slide';
      if(i===index) sec.classList.add('active');
      // Title area
      const h = document.createElement('div');
      h.className = 'title';
      h.textContent = s.title || '';
      sec.appendChild(h);
      if(s.subtitle){
        const sub = document.createElement('div');sub.className='subtitle';sub.textContent=s.subtitle;sec.appendChild(sub);
      }
      // Bullets
      if(Array.isArray(s.bullets) && s.bullets.length){
        const ul = document.createElement('ul');ul.className='bullets';
        s.bullets.forEach(b=>{const li=document.createElement('li');li.textContent=b;ul.appendChild(li)});
        sec.appendChild(ul);
      }
      // Speaker line
      if(s.speaker_line){
        const sp = document.createElement('div');sp.className='speaker';sp.textContent='Speaker: '+s.speaker_line;sec.appendChild(sp);
      }
      slidesContainer.appendChild(sec);
    });
    updateProgress();
  }

  function updateProgress(){
    const total = slidesData.length||1;
    progressEl.textContent = (index+1)+ ' / ' + total;
    // toggle active
    Array.from(slidesContainer.children).forEach((el,i)=>{
      el.classList.toggle('active', i===index);
    });
  }

  function go(n){
    const last = slidesData.length-1;
    index = Math.max(0, Math.min(last, n));
    updateProgress();
  }

  prevBtn.addEventListener('click',()=>go(index-1));
  nextBtn.addEventListener('click',()=>go(index+1));

  document.addEventListener('keydown', (e)=>{
    if(e.key==='ArrowRight' || e.key==='PageDown') go(index+1);
    if(e.key==='ArrowLeft' || e.key==='PageUp') go(index-1);
  });

  // Touch / swipe
  let touchStartX = null;
  slidesContainer.addEventListener('touchstart', (e)=>{touchStartX = e.changedTouches[0].clientX});
  slidesContainer.addEventListener('touchend', (e)=>{
    if(touchStartX===null) return; const dx = e.changedTouches[0].clientX - touchStartX; if(Math.abs(dx)>40){ if(dx<0) go(index+1); else go(index-1) } touchStartX=null;
  });

  // Click slide to advance
  slidesContainer.addEventListener('click', ()=> go(index+1));

  // initial render
  render();

  // make stage responsive height on small screens
  function resize(){
    const stage = document.getElementById('stage');
    const vh = Math.max(window.innerHeight - 220, 360);
    stage.style.minHeight = vh + 'px';
  }
  window.addEventListener('resize', resize); resize();
});
