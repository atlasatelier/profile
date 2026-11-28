(function(){
  const $=(s,r=document)=>[...r.querySelectorAll(s)];
  const fine=matchMedia('(hover:hover)').matches, reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

  // reveal on scroll
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  $('.reveal').forEach(el=>io.observe(el));

  // 3D tilt cards
  if(fine&&!reduce){
    $('.tilt').forEach(el=>{
      const max=+el.dataset.tilt||10;
      el.addEventListener('pointermove',e=>{
        const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        el.style.transform=`perspective(900px) rotateY(${(x-.5)*max*2}deg) rotateX(${(.5-y)*max*2}deg) translateZ(18px) scale(1.02)`;
        el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');
      });
      el.addEventListener('pointerleave',()=>{el.style.transform=''});
    });
    // cursor dot
    const c=$('.cursor')[0];let cx=0,cy=0,tx=0,ty=0;
    addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;c.style.opacity=1});
    (function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;c.style.transform=`translate(${cx-7}px,${cy-7}px)`;requestAnimationFrame(loop)})();
    $('a,.tilt').forEach(a=>{a.addEventListener('pointerenter',()=>{c.style.width=c.style.height='44px'});a.addEventListener('pointerleave',()=>{c.style.width=c.style.height='14px'})});
  }

  // scroll-driven 3D: hero name, earth parallax + quote
  const name=$('.hero__name')[0], earth=$('.earth')[0], bg=$('.earth__bg')[0], q=$('.earth__quote')[0];
  let mx=0,my=0;
  addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  function frame(){
    if(!reduce){
      const y=scrollY,h=innerHeight;
      const hp=Math.min(1,y/h);
      name.style.transform=`rotateY(${mx*8}deg) rotateX(${-my*6+hp*25}deg) translateY(${hp*-60}px)`;
      name.style.opacity=1-hp*.9;
      const r=earth.getBoundingClientRect(),p=Math.max(-1,Math.min(1,(r.top+r.height/2-h/2)/h));
      bg.style.setProperty('--py',(p*-90)+'px');
      bg.style.setProperty('--sc',1.05+Math.max(0,1-Math.abs(p))*.12);
      q.style.setProperty('--rx',(p*20)+'deg');
      q.style.setProperty('--tz',(-Math.abs(p)*160)+'px');
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
