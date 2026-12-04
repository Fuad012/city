var $=function(i){return document.getElementById(i)};
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},3400)}
var CAUTION=50000;
/* ---------- image groups (files in /images) ---------- */
function P(n){return 'images/p'+(n<10?'0':'')+n+'.jpg'}
var CATS=[
 ['living','Living',[15,26,28,29,30,31,42,46,47,48,50,52]],
 ['bed','Bedrooms',[1,2,4,5,6,7,32,33,35,37,38,39,40,51,56,58,59]],
 ['kit','Kitchen & Dining',[17,18,19,20,41,44,49,54,21,22,43,45,53,57]],
 ['bath','Bathrooms',[10,11,12,13,14,16,36]],
 ['fun','Games & Fitness',[8,9,55,25,34]],
 ['out','Exterior',[0,60]]
];
var FAC=[["🔌","24/7 Electricity: Gen, Nepa or Solar"],["🌐","Free High-Speed WiFi & Netflix"],["🎮","PS5 Gaming Experience"],["🎱","Snooker • Table Tennis • Chess • Jenga"],["🚰","Constant Water Supply"],["🛋️","Elegant Lounge Area"],["🛡️","24/7 Security & Estate Guards"],["🛏️","Beautifully Furnished Rooms"],["🍳","Fully Equipped Modern Kitchen"],["🧺","Washing Machine"],["🏃","Treadmill for Your Fitness Needs"],["🚗","Spacious Parking Space"],["⚽","Watch All Live Football Matches"],["❄️","Air Conditioner assured all night (Gen, Solar or Nepa)"]];
var FPH=[["Games Lounge",P(8),"Snooker, table tennis, chess & Jenga"],["Fitness Corner",P(55),"Treadmill for your fitness needs"],["Modern Kitchen",P(41),"Fully equipped with modern appliances"],["Laundry",P(25),"Washing machine ready for you"],["Bar & Dining",P(21),"Stylish bar stools and dining space"],["Gated Compound",P(60),"24/7 security, estate guards and parking"]];
$('fph').innerHTML=FPH.map(function(x){return '<div class="gl pc hov rv"><img src="'+x[1]+'" alt="'+x[0]+'" loading="lazy"><div class="x"><h3>'+x[0]+'</h3><p>'+x[2]+'</p></div></div>'}).join('');
$('fg').innerHTML=FAC.map(function(x){return '<div class="gl fc hov rv"><i>'+x[0]+'</i><h3>'+x[1]+'</h3></div>'}).join('');
/* gallery */
var GAL=[];CATS.forEach(function(c){c[2].forEach(function(n){GAL.push([P(n),c[0]])})});
for(var e=1;e<=7;e++)GAL.push(['images/e'+e+'.jpg','ev']);
var FL=[['all','All']].concat(CATS.map(function(c){return [c[0],c[1]]})).concat([['ev','Events']]);
$('fl').innerHTML=FL.map(function(f,i){return '<button data-f="'+f[0]+'"'+(i?'':' class="on"')+'>'+f[1]+'</button>'}).join('');
function gal(f){$('gal').innerHTML=GAL.filter(function(g){return f=='all'||g[1]==f}).map(function(g){return '<img src="'+g[0]+'" alt="City Nest photo" loading="lazy" decoding="async">'}).join('')}
gal('all');
$('fl').onclick=function(e){var f=e.target.dataset.f;if(!f)return;this.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b===e.target)});gal(f)};
$('gal').onclick=function(e){if(e.target.tagName=='IMG'){$('lb').firstChild.src=e.target.src;$('lb').classList.add('on')}};
$('lb').onclick=function(){this.classList.remove('on')};
/* reviews (hidden until reviews.js has entries) */
if(typeof REVIEWS!=='undefined'&&REVIEWS.length){
  $('rvs').style.display='block';
  $('rvg').innerHTML=REVIEWS.map(function(r){return '<div class="gl rv2 hov"><div class="st">'+'★'.repeat(r.stars||5)+'</div><p style="position:relative">'+esc(r.text)+'</p><small style="position:relative">'+esc(r.name)+' · '+esc(r.src)+'</small></div>'}).join('');
}
/* ---------- effects ---------- */
var IO=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('v');IO.unobserve(x.target);x.target.querySelectorAll('[data-n]').forEach(cnt)}})},{threshold:.12});
function cnt(el){var t=+el.dataset.n,i=0,s=setInterval(function(){i+=Math.ceil(t/40);if(i>=t){i=t;clearInterval(s)}el.textContent=i},40)}
document.addEventListener('pointerdown',function(e){
  var t=e.target.closest('.btn,.hov');if(!t)return;
  var r=t.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);
  s.className='rpl';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
  if(getComputedStyle(t).position==='static')t.style.position='relative';
  t.appendChild(s);setTimeout(function(){s.remove()},800);
});
function route(){
  var h=(location.hash||'#home').slice(1);if(!$(h)||!$(h).classList.contains('pg'))h='home';
  document.querySelectorAll('.pg').forEach(function(p){p.classList.toggle('on',p.id==h)});
  document.querySelectorAll('.links a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+h)});
  $('ln').classList.remove('open');window.scrollTo(0,0);
  var tv=$('tv');if(h!=='home'&&tv)tv.pause();
  document.querySelectorAll('#'+h+' .rv').forEach(function(e){IO.observe(e)});
}
window.addEventListener('hashchange',route);route();
$('mb').onclick=function(){$('ln').classList.toggle('open')};
/* ---------- rates, availability, booking ---------- */
var AV={booked:{},units:DB.def.units},SEL={a:null,b:null},UID=null;
var CAL=Cal($('cal'),{bk:function(){return AV.booked},sel:function(){return SEL},pick:pick});
function sorted(){return AV.units.slice().sort(function(a,b){return (b.price||0)-(a.price||0)})}
function unit(id){return AV.units.filter(function(u){return u.id==id})[0]}
function rtext(u){var r=u.rooms||1;return r>=3?'All 3 bedrooms, the whole compound':r+' bedroom'+(r>1?'s':'')+'. The other '+(3-r)+' room'+(3-r>1?'s are':' is')+' locked for your privacy'}
var UIMG={studio:P(1),'1br':P(2),'2br':P(58),'3br':P(31)};
var UDESC={studio:'A cosy, self-contained space, ideal for a solo getaway or a quick stay, with access to every City Nest facility.',
 '1br':'A beautifully furnished bedroom with ambient lighting, plus the lounge, modern kitchen and all our facilities.',
 '2br':'Two furnished bedrooms, ideal for friends or family, with the elegant lounge, kitchen and games to enjoy.',
 '3br':'The whole compound: three bedrooms, the lounge, kitchen and games lounge, with complete privacy for your group.'};
var IMGOV={},WATCH={};
function watchImgs(){AV.units.forEach(function(u){if(WATCH[u.id])return;WATCH[u.id]=1;DB.watchImg(u.id,function(uri){if(uri)IMGOV[u.id]=uri;else delete IMGOV[u.id];units()})})}
function ucard(u,full){
  return '<div class="gl rc hov rv"><img src="'+(IMGOV[u.id]||UIMG[u.id]||P(29))+'" alt="'+esc(u.name)+'" loading="lazy"><div class="x"><span class="bd '+(u.available?'y':'n')+'">'+(u.available?'Available':'Currently unavailable')+'</span><h3>'+esc(u.name)+'</h3>'+(u.price?'<div class="pr">'+money(u.price).replace('₦','<span>₦</span>')+'</div><p>per night</p>':'<div class="pr" style="font-size:1.5rem">Ask for price</div>')+((full&&(u.desc||UDESC[u.id]))?'<p class="ds">'+esc(u.desc||UDESC[u.id])+'</p>':'')+'<p>'+esc(rtext(u))+'</p>'+(u.available?'<button class="btn" data-pick="'+esc(u.id)+'">Check dates</button>':'')+'</div></div>';
}
function units(){
  $('rg').innerHTML=sorted().map(function(u){return ucard(u,false)}).join('');
  $('hr').innerHTML=sorted().map(function(u){return ucard(u,false)}).join('');
  $('ag2').innerHTML=sorted().map(function(u){return ucard(u,true)}).join('');
  var opts=sorted().filter(function(u){return u.available}).map(function(u){return '<option value="'+esc(u.id)+'">'+esc(u.name)+(u.price?' ('+money(u.price)+')':'')+'</option>'}).join('');
  ['au','u'].forEach(function(id){var s=$(id),v=UID||s.value;s.innerHTML=opts;if(v&&unit(v)&&unit(v).available)s.value=v});
  document.querySelectorAll('#rg .rv,#hr .rv,#ag2 .rv').forEach(function(e){e.classList.add('v')});
  total();
}
document.addEventListener('click',function(e){var id=e.target.dataset&&e.target.dataset.pick;if(!id)return;UID=id;$('au').value=id;$('u').value=id;location.hash='#availability'});
$('au').onchange=function(){UID=this.value;$('u').value=this.value;total()};
$('u').onchange=function(){UID=this.value;$('au').value=this.value;total()};
function nts(a,b){return Math.round((parse(b)-parse(a))/864e5)}
function total(){
  var u=unit($('u').value),a=$('a').value,b=$('b').value;
  $('tot').textContent=(u&&u.price&&a&&b&&b>a)?nts(a,b)+' night(s) × '+money(u.price)+' = '+money(nts(a,b)*u.price)+'  +  '+money(CAUTION)+' refundable caution fee':'';
}
$('a').onchange=$('b').onchange=total;
function pick(s){
  if(AV.booked[s])return;
  if(!SEL.a||SEL.b||s<=SEL.a){SEL={a:s,b:null}}
  else if(free(AV.booked,SEL.a,s)){SEL.b=s}
  else{toast('Some of those nights are already booked. Please choose different dates.');SEL={a:s,b:null}}
  $('smy').textContent=SEL.b?'Check-in '+SEL.a+'  ·  Check-out '+SEL.b+'  ·  '+nts(SEL.a,SEL.b)+' night(s)':'Check-in '+SEL.a+'. Now choose your check-out date.';
  CAL.render();
}
$('gobook').onclick=function(){
  if(!SEL.b){toast('Please choose a check-in and a check-out date first.');return}
  $('a').value=SEL.a;$('b').value=SEL.b;$('u').value=$('au').value;total();location.hash='#book';
};
function apply(d){
  AV.booked=expand(d);
  AV.units=(d.units&&d.units.length)?d.units:DB.def.units;
  CAL.render();units();watchImgs();
}
DB.load().then(apply);units();
$('f').addEventListener('submit',function(e){
  e.preventDefault();
  var a=$('a').value,b=$('b').value,u=unit($('u').value);
  if(!u){toast('Please choose an apartment type.');return}
  if(a&&b&&(b<=a||!free(AV.booked,a,b))){toast('Sorry, those dates are not available. Please check the Availability page.');return}
  var m='Hello City Nest, I would like to book.\nName: '+($('n').value||'-')+'\nPhone: '+($('p').value||'-')+'\nApartment: '+u.name+' ('+money(u.price)+'/night)\nCheck-in: '+(a||'-')+'\nCheck-out: '+(b||'-')+(a&&b?'\nNights: '+nts(a,b)+'\nEstimated total: '+money(nts(a,b)*u.price)+' + '+money(CAUTION)+' refundable caution fee':'')+'\nGuests: '+($('g').value||'-')+'\nNote: '+($('m').value||'-');
  window.open('https://wa.me/2349067870343?text='+encodeURIComponent(m),'_blank');
});
