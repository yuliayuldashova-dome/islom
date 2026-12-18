'use strict';
const $ = id => document.getElementById(id);
const rooms = [
  {name:'Standart', beds:'1 mehmon · 1 ta karavot', price:450000, image:'1631049307264-da0ec9d70304'},
  {name:'Ikki kishilik', beds:'2 mehmon · 2 ta alohida karavot', price:530000, image:'1655287330904-8c03daa84d14'},
  {name:'Deluks', beds:'2 mehmon · 1 ta katta karavot', price:580000, image:'1566665797739-1674de7a421a'}
];
const money = n => n.toLocaleString('en-US').replaceAll(',', ' ') + ' so‘m';
const photo = (r,w) => 'https://images.unsplash.com/photo-'+r.image+'?auto=format&fit=crop&w='+w+'&q=82';
const scene=$('scene'), slides=[scene.src,...rooms.map(r=>photo(r,1800))];
let current=0;
function showPhoto(step){
  current=(current+step+slides.length)%slides.length;
  scene.src=slides[current];
  $('count').textContent='0'+(current+1)+' / 04';
}
$('prev').onclick=()=>showPhoto(-1);
$('next').onclick=()=>showPhoto(1);
function menu(open){
  $('menu').classList.toggle('open',open);
  $('toggle').setAttribute('aria-expanded',String(open));
  $('toggle').textContent=open?'×':'☰';
}
$('toggle').onclick=()=>menu(!$('menu').classList.contains('open'));
document.addEventListener('click',event=>{if(!event.target.closest('#toggle')) menu(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape')menu(false)});
const start=$('start'),end=$('end'),room=$('room'),result=$('result');
rooms.forEach((r,i)=>{
  room.add(new Option(r.name,i));
  const card=document.createElement('article');
  card.innerHTML='<img loading="lazy" src="'+photo(r,850)+'" alt="'+r.name+' xona namunasi"><div class="details"><h3>'+r.name+'</h3><p>'+r.beds+'</p><div class="price"><span><b>'+money(r.price)+'</b>bir kecha uchun</span><button aria-label="'+r.name+' xonani tanlash">Tanlash</button></div></div>';
  card.querySelector('button').onclick=()=>{room.value=i; $('booking').requestSubmit()};
  $('cards').append(card);
});
const day=86400000;
const dateText = val => val.split('-').reverse().join('.');
const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tashkent'}).format(new Date());
function syncDates(){
  if(!start.value)return;
  end.min=new Date(start.valueAsNumber+day).toISOString().slice(0,10);
  if(!end.value || end.value<end.min)end.value=end.min;
}
start.min=start.value=today();
syncDates();
start.onchange=syncDates;
$('booking').onsubmit=e=>{
  e.preventDefault();
  start.min=today();
  if(!$('booking').reportValidity())return;
  const r=rooms[room.value],nights=(end.valueAsNumber-start.valueAsNumber)/day;
  $('summary').textContent=r.name+' xona';
  $('dates').textContent=dateText(start.value)+' — '+dateText(end.value);
  $('math').textContent=nights+' kecha × '+money(r.price);
  $('total').textContent=money(nights*r.price);
  result.showModal();
};
$('close').onclick=()=>result.close();
$('edit').onclick=()=>{result.close();$('booking').scrollIntoView({block:'center'});start.focus({preventScroll:true})};
