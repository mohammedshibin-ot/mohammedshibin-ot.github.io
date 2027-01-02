document.documentElement.classList.add('js');
const box=document.getElementById('posts');
const list=typeof POSTS==='undefined'?[]:POSTS;
if(!list.length){box.textContent='My first article is coming soon.'}
list.forEach(p=>{const d=document.createElement('details');d.className='item';
 const s=document.createElement('summary');s.textContent=p.title;const m=document.createElement('small');m.textContent=p.date;const b=document.createElement('div');
 p.text.split(/\n\s*\n/).forEach(t=>{const e=document.createElement('p');e.textContent=t;b.appendChild(e)});d.append(s,m,b);box.appendChild(d)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv,#book').forEach(e=>io.observe(e));

// videos, photos and certificates
const $=id=>document.getElementById(id),view=$('view'),sv=$('stagev');
const show=el=>{sv.replaceChildren(el);view.showModal()};
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.muted=true;v.play().catch(()=>{})}else v.pause()}));
document.querySelectorAll('.tile video').forEach(v=>vio.observe(v));
document.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{const v=document.createElement('video');v.src=b.dataset.full;v.controls=v.autoplay=v.playsInline=true;show(v)});
document.querySelectorAll('.shot').forEach(b=>b.onclick=()=>{const i=new Image();i.src=b.dataset.full;i.alt=b.querySelector('img').alt;show(i)});
document.querySelectorAll('.cert').forEach(b=>b.onclick=()=>{const i=new Image();i.alt=b.dataset.title+' certificate';i.onerror=()=>sv.textContent='This certificate will be added soon.';show(i);i.src=b.dataset.src});
view.addEventListener('close',()=>sv.replaceChildren());

// booking calendar
const bk=$('booking'),now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
let cur=new Date(today.getFullYear(),today.getMonth(),1),day=null,slot=null;
const ready=()=>$('send').disabled=!(day&&slot);
function cal(){$('month').textContent=cur.toLocaleDateString('en-IN',{month:'long',year:'numeric'});const g=$('days');g.replaceChildren();
 ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{const s=document.createElement('span');s.textContent=d;g.appendChild(s)});
 for(let i=0;i<cur.getDay();i++)g.appendChild(document.createElement('span'));
 const n=new Date(cur.getFullYear(),cur.getMonth()+1,0).getDate();
 for(let d=1;d<=n;d++){const date=new Date(cur.getFullYear(),cur.getMonth(),d),b=document.createElement('button');b.type='button';b.textContent=d;b.disabled=date<today;
  if(day&&+day===+date)b.className='on';b.onclick=()=>{day=date;cal();ready()};g.appendChild(b)}
 $('prev').disabled=cur<=today}
$('prev').onclick=()=>{cur.setMonth(cur.getMonth()-1);cal()};$('next').onclick=()=>{cur.setMonth(cur.getMonth()+1);cal()};
document.querySelectorAll('.times button').forEach(b=>b.onclick=()=>{slot=b.textContent;document.querySelectorAll('.times button').forEach(x=>x.classList.toggle('on',x===b));ready()});
$('open').onclick=()=>{cal();bk.showModal()};
$('send').onclick=()=>{const body=`Name: ${$('who').value}\nDate: ${day.toDateString()}\nTime: ${slot} IST\nWhat I want to talk about: `;
 location.href='mailto:muhammedshibinnt776@gmail.com?subject='+encodeURIComponent('1-to-1 session request')+'&body='+encodeURIComponent(body)};
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})});
