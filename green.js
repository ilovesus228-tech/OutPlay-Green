const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const prices=[[[60,70],[90,120],[240,310],[390,500],[440,550],[390,450]],[[60,70],[100,130],[270,340],[440,550],[540,650],[490,550]]]
const names=['1 час утром','1 час','3 часа','5 часов','Ночь','Полночь'],times=['08:00–14:00','кроме утра','','','23:00–10:00','00:00–09:00'],zones=['Общий зал','VIP-зал']
let day=0,slot=4,hall=0,n=1
function update(){room();
$('#copy').textContent='Скопировать расчёт'
all('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',i===day))
all('.halls button').forEach((b,i)=>b.setAttribute('aria-pressed',i===hall))
all('#rates button').forEach((b,i)=>{
 b.setAttribute('aria-pressed',i===slot)
 b.querySelector('b').textContent=prices[day][i][hall]+' ₽'
})
$('.stub h3').textContent=zones[hall]
$('.stub img').src=hall?'photo-5.webp':'photo-2.webp'
$('#choice').textContent=[day?'Выходные':'Будни',names[slot],times[slot]].filter(Boolean).join(' · ')
$('#each').textContent=n+' × '+prices[day][slot][hall]+' ₽'
$('output').textContent=(n*prices[day][slot][hall]).toLocaleString('ru-RU')+' ₽'
$('#num').textContent=n;$('#minus').disabled=n===1
}
$('#rates').innerHTML=names.map((name,i)=>'<button><span>'+name+'</span><small>'+(['08:00–14:00','кроме утра','пакет','пакет','23:00–10:00','00:00–09:00'][i])+'</small><b></b></button>').join('')
all('#rates button').forEach((b,i)=>b.onclick=()=>{slot=i;update();fade($('output'))})
all('.halls button').forEach((b,i)=>b.onclick=()=>{hall=i;update();fade($('.stub img'))})
all('.switch button').forEach((b,i)=>b.onclick=()=>{day=i;update()})
$('#minus').onclick=()=>{n=Math.max(1,n-1);update()};$('#plus').onclick=()=>{n++;update()}
let hero=0,photo=0
function fade(el){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.32},{opacity:1}],{duration:420})}
const pics=[2,5,1,6,7,3],labels=['Игровой зал','Игровые места','Системные блоки','Клавиатура и мышь','За игрой','Вход в клуб']
let switching=false
async function cycleScene(){
 const current=$('#scene')
 if(switching||document.hidden||current.getBoundingClientRect().bottom<=0)return
 switching=true
 const overlay=new Image()
 try{
  hero=(hero+1)%4
  overlay.src='photo-'+[1,5,7,2][hero]+'.webp'
  await overlay.decode()
  overlay.alt=''
  overlay.style.cssText='position:absolute;inset:auto;left:'+current.offsetLeft+'px;top:'+current.offsetTop+'px;width:'+current.offsetWidth+'px;height:'+current.offsetHeight+'px;object-position:'+getComputedStyle(current).objectPosition+';scale:1.05;translate:'+current.style.translate
  current.after(overlay)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)await overlay.animate([{opacity:0},{opacity:1}],{duration:1150,easing:'ease-in-out'}).finished
  current.src=overlay.src
  current.alt=labels[[2,1,4,0][hero]]
  await current.decode()
 }catch{}finally{overlay.remove();switching=false}
}
setInterval(cycleScene,6000)
function show(step){photo=(photo+step+6)%6;$('.photos').replaceChildren()
for(let i=0;i<3;i++){const j=(photo+i)%6,b=document.createElement('button'),img=new Image();img.src='photo-'+pics[j]+'.webp';img.alt=labels[j];b.append(img);$('.photos').append(b);b.onclick=()=>{view(j);$('dialog').showModal()}}
$('#caption').textContent=labels[photo]}
$('#back').onclick=()=>show(-1);$('#forward').onclick=()=>show(1);show(0)
let current=0
function view(i){current=(i+6)%6;const img=$('dialog img');img.src='photo-'+pics[current]+'.webp';img.alt=labels[current];$('.viewer span').textContent=labels[current];fade(img)}
$('#left').onclick=()=>view(current-1);$('#right').onclick=()=>view(current+1)
$('dialog').onclick=e=>{if(e.target===$('dialog')||e.target===$('dialog>button'))$('dialog').close()}
$('dialog').onkeydown=e=>{if(e.key==='ArrowLeft')view(current-1);if(e.key==='ArrowRight')view(current+1)}
all('[data-slot]').forEach(a=>a.onclick=()=>{day=0;slot=+a.dataset.slot;update()})
$('#copy').onclick=async()=>{const text='OutPlay Green, Пермь, Танкистов, 12 — '+zones[hall]+' · '+$('#choice').textContent+', игроков: '+n+', итого '+$('output').textContent+'. Бронь: +7 951 925-66-00';try{await navigator.clipboard.writeText(text);$('#copy').textContent='Расчёт скопирован'}catch{prompt('Скопируйте расчёт',text)}}
let x
$('dialog img').ontouchstart=e=>x=e.touches[0].clientX
$('dialog img').ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)view(current-Math.sign(dx))}
const gear=[
['Видеокарта','RTX 3060 · 12 ГБ','GeForce RTX 5060'],
['Процессор','Intel Core i5-10400F','AMD Ryzen 5 7500F'],
['Память','16 ГБ','32 ГБ DDR5 · 6000 МГц'],
['Плата','B460M-A PRO','ASUS PRIME B850M-K'],
['Монитор','24″ · 165 Гц · 0,8 мс','24″ · 240 Гц'],
['Клавиатура','Zone51 Adamant 80%'],
['Мышь','Logitech G102 Lightsync'],
['Гарнитура','HyperX Cloud Alpha','HyperX Alpha 7.1']]
function highlight(i){
all('#specs div').forEach((el,j)=>el.classList.toggle('lit',i===(j<4?0:j===4?1:2)))
$('.rig strong').textContent=zones[hall]
}
function room(){
all('.rooms button').forEach((b,i)=>b.setAttribute('aria-pressed',i===hall))
$('#specs').innerHTML=gear.map(r=>'<div>'+r[0]+'<b>'+(r[hall+1]||r[1])+'</b></div>').join('')
$('.rig img').src='photo-'+(hall?5:2)+'.webp'
$('.rig').classList.toggle('vip',!!hall)
$('#pick').textContent='Тарифы · '+zones[hall]
highlight(0)
}
all('.rooms button').forEach((b,i)=>b.onclick=()=>{hall=i;update();fade($('.rig img'));fade($('#specs'))})

update()
const games='Dota 2|Valorant|Fortnite|Rust|GTA V Online|PUBG|League of Legends|CS:GO|Apex Legends|Rainbow Six Siege|StarCraft II|World of Warcraft|Dead by Daylight|Hearthstone|Warface|Call of Duty Warzone|Crossout|Genshin Impact|World of Tanks|osu!|Among Us|Battlefield 1|Battlefield V|DayZ|Escape from Tarkov'.split('|')
$('#games details p').textContent=games.join('  ·  ')

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
$('.hero').onpointermove=e=>{if(e.pointerType==='mouse')$('#scene').style.translate=(e.clientX/innerWidth-.5)*24+'px '+(e.clientY/innerHeight-.5)*20+'px'}
}

const rankNames=['Noob','Завсегдатай','Уважаемый','Смотритель','Элита']
function rank(i){
 all('.ranks button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('.ticket strong').textContent='−'+(i+1)+'%'
 $('.ticket span').textContent=rankNames[i]
 $('#lvl').textContent='LVL 0'+(i+1)
 fade($('.ticket strong'))
}
rankNames.forEach((v,i)=>{const b=document.createElement('button');b.textContent=(i+1)+'%';b.title=v;b.setAttribute('aria-label',v+' '+b.textContent);b.onclick=()=>rank(i);$('.ranks').append(b)})
rank(4)
const posters=[[570,0,'3'],[252490,3,'2'],[271590,4,'1'],[578080,5,'123'],[1172470,8,'13'],[359550,9,'13'],[381210,13,'23'],[221100,23,'12'],[945360,20,'3'],[1238840,21,'13'],[1238810,22,'13'],[386180,16,'13']]
const shelf=$('.shelf')
function catalog(k){
 all('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 shelf.replaceChildren()
 posters.forEach(([id,index,tags])=>{
 if(k&&!tags.includes(String(k)))return
 const item=document.createElement('article'),img=new Image(),label=document.createElement('b')
 label.textContent=games[index];img.alt='';img.loading='lazy'
 const base='/store_item_assets/steam/apps/'+id+'/'
 const paths=['https://shared.fastly.steamstatic.com'+base+'library_600x900.jpg','https://cdn.cloudflare.steamstatic.com/steam/apps/'+id+'/library_600x900.jpg','https://shared.fastly.steamstatic.com'+base+'header.jpg','photo-7.webp']
 img.onerror=()=>{if(paths.length)img.src=paths.shift()}
 img.src=paths.shift();item.append(img,label);shelf.append(item)
 })
 shelf.scrollLeft=0;arrows()
}
function arrows(){const [a,b]=all('.turn button');a.disabled=shelf.scrollLeft<2;b.disabled=shelf.scrollLeft+shelf.clientWidth>=shelf.scrollWidth-2}
all('.filters button').forEach((b,i)=>b.onclick=()=>catalog(i))
all('.turn button').forEach((b,i)=>b.onclick=()=>shelf.scrollBy({left:(i?1:-1)*(shelf.firstChild.offsetWidth+16)*Math.max(1,Math.floor(shelf.clientWidth/(shelf.firstChild.offsetWidth+16))),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))
shelf.onscroll=arrows;window.addEventListener('resize',arrows);catalog(0)
const trigger=$('#menu'),links=$('#sections')
function toggleNav(on){
 trigger.setAttribute('aria-expanded',on)
 links.classList.toggle('open',on)
}
trigger.onclick=()=>toggleNav(!links.classList.contains('open'))
document.addEventListener('click',e=>{if(!trigger.contains(e.target))toggleNav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggleNav(false);trigger.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleNav(false)})
function swipe(el,move){
 let start
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 el.addEventListener('touchend',e=>{if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)move(-Math.sign(dx))
 start=null},{passive:true})
}
swipe($('.photos'),show)
