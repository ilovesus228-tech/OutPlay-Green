(() => {
  const root=document.querySelector('.price-catalog');
  if(!root)return;
  const buttons=[...root.querySelectorAll('[data-duration]')];
  const days=[...root.querySelectorAll('[data-day]')];
  const cards=[...root.querySelectorAll('.zone-card')];
  const status=root.querySelector('#rate-status');
  const durations=['за 1 час','за 3 часа','за 5 часов','за ночь · 11 часов','за полночь · 9 часов'];
  const labels=['1 час','3 часа','5 часов','23:00–10:00','00:00–09:00'];
  let current=0,day='weekday';
  function select(index,selectedDay=day){
    current=index;day=selectedDay;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    days.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.day===day)));
    for(const card of cards){
      const amount=card.querySelector('.zone-amount');
      const value=card.dataset[day].split(',')[index];
      amount.textContent=value.replace('/',' / ')+' ₽';
      card.querySelector('.zone-period').textContent=durations[index];
      const note=card.querySelector('.zone-time');
      if(index===0){const [morning,other]=value.split('/');note.textContent=`08:00–14:00 — ${morning} ₽; остальное время — ${other} ₽`;}
      else note.textContent=index>=3?labels[index]:(day==='weekday'?'Будний день':'Выходной день');
      amount.classList.remove('rate-change');void amount.offsetWidth;amount.classList.add('rate-change');
    }
    status.textContent='Отображены цены: '+(day==='weekday'?'будни':'выходные')+', '+labels[index]+'.';
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
  days.forEach(b=>b.addEventListener('click',()=>select(current,b.dataset.day)));
  select(0);
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  for(const card of cards){
    card.addEventListener('pointermove',e=>{
      if(!fine.matches||reduce.matches||e.pointerType!=='mouse')return;
      const r=card.getBoundingClientRect();
      const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
      const y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
      card.style.setProperty('--px',x*100+'%');card.style.setProperty('--py',y*100+'%');
      card.style.setProperty('--r-x',((.5-y)*7)+'deg');card.style.setProperty('--r-y',((x-.5)*8)+'deg');
    });
    card.addEventListener('pointerleave',()=>{card.style.setProperty('--r-x','0deg');card.style.setProperty('--r-y','0deg');card.style.setProperty('--px','50%');card.style.setProperty('--py','50%')});
  }
})();

/* Panel triggers share one animation and focus controller. */
(() => {
  for(const button of document.querySelectorAll('[data-spec]')){
    const dialog=document.getElementById(button.dataset.spec);
    if(!dialog)continue;
    button.setAttribute('aria-controls',dialog.id);
    button.addEventListener('click',()=>window.stationPanels.show(dialog,button));
  }
})();