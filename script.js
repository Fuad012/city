var $=function(i){return document.getElementById(i)};
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},3400)}
var CAUTION=50000;
/* ---------- image groups (files in /images) ---------- */
function P(n){return 'images/p'+(n<10?'0':'')+n+'.jpg'}
var CATS=[
 ['living','Living',[15,29,30,31,50,52]],
 ['bed','Bedrooms',[1,2,4,5,6,7,35,37,38,39,40,51,56,58,59]],
 ['kit','Kitchen & Dining',[17,18,19,20,41,54,21,43,45,57]],
 ['bath','Bathrooms',[10,11,12,13,36]],
 ['fun','Games & Fitness',[9,55,25]],
 ['out','Exterior',[0,60]]
];
var FAC=[["🔌","24/7 Electricity: Gen, Nepa or Solar"],["🌐","Free High-Speed WiFi & Netflix"],["🎮","PS5 Gaming Experience"],["🎱","Snooker • Table Tennis • Chess • Jenga"],["🚰","Constant Water Supply"],["🛋️","Elegant Lounge Area"],["🛡️","24/7 Security & Estate Guards"],["🛏️","Beautifully Furnished Rooms"],["🍳","Fully Equipped Modern Kitchen"],["🧺","Washing Machine"],["🏃","Treadmill for Your Fitness Needs"],["🚗","Spacious Parking Space"],["⚽","Watch All Live Football Matches"],["❄️","Air Conditioner assured all night (Gen, Solar or Nepa)"]];
var FPH=[["Games Lounge",P(9),"Snooker, table tennis, chess & Jenga"],["Fitness Corner",P(55),"Treadmill for your fitness needs"],["Modern Kitchen",P(41),"Fully equipped with modern appliances"],["Laundry",P(25),"Washing machine ready for you"],["Bar & Dining",P(21),"Stylish bar stools and dining space"],["Gated Compound",P(60),"24/7 security, estate guards and parking"]];
$('fph').innerHTML=FPH.map(function(x){return '<div class="gl pc hov rv"><img src="'+x[1]+'" alt="'+x[0]+'" loading="lazy"><div class="x"><h3>'+x[0]+'</h3><p>'+x[2]+'</p></div></div>'}).join('');
$('fg').innerHTML=FAC.map(function(x){return '<div class="gl fc hov rv"><i>'+x[0]+'</i><h3>'+x[1]+'</h3></div>'}).join('');
/* gallery */
var EXTRA={living:['ship','wallart'],kit:['kitchen-bar','laundry'],fun:['ps5','chess','ludo','snakes','treadmill'],out:['walkway','parking']};
var GAL=[];CATS.forEach(function(c){(EXTRA[c[0]]||[]).forEach(function(n){GAL.push(['images/n-'+n+'.jpg',c[0]])});c[2].forEach(function(n){GAL.push([P(n),c[0]])})});
for(var e=1;e<=7;e++)if(e!==4)GAL.push(['images/e'+e+'.jpg','ev']);
var FL=[['all','All']].concat(CATS.map(function(c){return [c[0],c[1]]})).concat([['ev','Events']]);
$('fl').innerHTML=FL.map(function(f,i){return '<button data-f="'+f[0]+'"'+(i?'':' class="on"')+'>'+f[1]+'</button>'}).join('');
function gal(f){$('gal').innerHTML=GAL.filter(function(g){return f=='all'||g[1]==f}).map(function(g){return '<img src="'+g[0]+'" alt="City Nest photo" loading="lazy" decoding="async">'}).join('')}
gal('all');
$('fl').onclick=function(e){var f=e.target.dataset.f;if(!f)return;this.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b===e.target)});gal(f)};
$('gal').onclick=function(e){if(e.target.tagName=='IMG'){$('lb').firstChild.src=e.target.src;$('lb').classList.add('on')}};
$('lb').onclick=function(){this.classList.remove('on')};
/* ---------- guest reviews ---------- */
var RV=[],RVS=0;
function stars(n){n=Math.max(0,Math.min(5,+n||0));return '★'.repeat(n)+'☆'.repeat(5-n)}
function rinit(n){return (n||'?').trim().charAt(0).toUpperCase()}
function rdate(d){return d?d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):''}
function allReviews(){
  var st=(typeof REVIEWS!=='undefined'?REVIEWS:[]).map(function(r){return {id:null,name:r.name,rating:r.stars||0,text:r.text,src:r.src,at:null,reply:r.reply||''}});
  return RV.concat(st);
}
function rcard(r){return '<div class="gl rv2 hov rv v"><div class="rh"><span class="av">'+esc(rinit(r.name))+'</span><div><b>'+esc(r.name)+'</b><small>'+(r.src?esc(r.src)+' review':'Guest review')+(r.at?' · '+rdate(r.at):'')+'</small></div>'+(r.rating?'<div class="st">'+stars(r.rating)+'</div>':'')+'</div><p class="rtx">'+esc(r.text)+'</p>'+(r.reply?'<div class="rrp"><b>Response from the owner</b> '+esc(r.reply)+'</div>':'')+'</div>'}
function rmq(L){
  var half=Math.ceil(L.length/2),rows=[L.slice(0,half),L.slice(half)].filter(function(r){return r.length});
  return '<div class="rmq">'+rows.map(function(r,i){var c=r.map(rcard).join(''),d=Math.max(30,r.length*6);
    return '<div class="rmq-r'+(i?' rev':'')+'"><div class="rmq-t" style="--d:'+d+'s">'+c+c+'</div></div>'}).join('')+'</div>';
}
function renderReviews(){
  var L=allReviews(),n=L.length,Rt=L.filter(function(r){return +r.rating>0}),rn=Rt.length,avg=rn?Rt.reduce(function(a,r){return a+(+r.rating||0)},0)/rn:0;
  var sum=n?(rn?'★ '+avg.toFixed(1)+' average from '+rn+' rated review'+(rn>1?'s':'')+' · ':'')+n+' guest review'+(n>1?'s':''):'No reviews yet. Be the first to share your stay!';
  $('rvsum').textContent=sum;$('rsm').textContent=sum;
  $('rvg').innerHTML=n?rmq(L):'<p style="text-align:center;color:var(--mu);grid-column:1/-1">No reviews yet. Be the first to share your stay!</p>';
  $('rvl').innerHTML=n?L.map(rcard).join(''):'';
}
function paintStars(){document.querySelectorAll('#rst .sb').forEach(function(b){b.classList.toggle('on',+b.dataset.s<=RVS)})}
function rclr(k){var f=$('fl_'+k);if(f){f.classList.remove('bad');$('er_'+k).textContent=''}}
$('rst').addEventListener('click',function(e){var v=e.target.dataset.s;if(!v)return;RVS=+v;paintStars();rclr('rr')});
$('rt').addEventListener('input',function(){$('rtc').textContent=this.value.length+' / 600';rclr('rt')});
$('rn').addEventListener('input',function(){rclr('rn')});
$('rvf').addEventListener('submit',function(e){
  e.preventDefault();
  if($('rvh').value)return;
  var n=($('rn').value||'').trim(),t=($('rt').value||'').trim(),E={};
  if(n.length<2)E.rn='Please enter your name.';
  if(!RVS)E.rr='Please choose a star rating.';
  if(t.length<5)E.rt='Please write a few words about your stay.';
  var first=null;
  ['rn','rr','rt'].forEach(function(k){var f=$('fl_'+k);if(E[k]){f.classList.add('bad');$('er_'+k).textContent=E[k];if(!first)first=f}else rclr(k)});
  if(first){toast('Please complete the highlighted fields.');first.scrollIntoView({behavior:'smooth',block:'center'});return}
  var last=0;try{last=+localStorage.getItem('cn_last_review')||0}catch(x){}
  if(Date.now()-last<120000){toast('Thanks! Please wait a moment before posting another review.');return}
  var btn=$('rsub');btn.disabled=true;btn.textContent='Posting...';
  DB.addReview({name:n.slice(0,60),rating:RVS,text:t.slice(0,600)}).then(function(){
    try{localStorage.setItem('cn_last_review',''+Date.now())}catch(x){}
    $('rvf').reset();RVS=0;paintStars();$('rtc').textContent='0 / 600';
    toast('Thank you! Your review will appear once approved.');
  }).catch(function(){toast('Could not post your review. Please try again.')}).then(function(){btn.disabled=false;btn.textContent='Post Review'});
});
renderReviews();
DB.watchReviews(function(a){RV=a;renderReviews();if(window.renderRvAdmin)renderRvAdmin()});
/* ---------- effects ---------- */
var IO=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('v');IO.unobserve(x.target);x.target.querySelectorAll('[data-n]').forEach(cnt)}})},{threshold:.12});
function cnt(el){var t=+el.dataset.n,i=0;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=t;return}el.textContent=0;var s=setInterval(function(){i+=Math.ceil(t/40);if(i>=t){i=t;clearInterval(s)}el.textContent=i},40)}
document.addEventListener('pointerdown',function(e){
  var t=e.target.closest('.btn,.hov');if(!t)return;
  var r=t.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);
  s.className='rpl';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
  if(getComputedStyle(t).position==='static')t.style.position='relative';
  t.appendChild(s);setTimeout(function(){s.remove()},800);
});
function route(){
  var h=(location.hash||'#home').slice(1),uid=null;if(h.indexOf('unit-')===0){uid=h.slice(5);h='unit'}if(!$(h)||!$(h).classList.contains('pg'))h='home';
  document.querySelectorAll('.pg').forEach(function(p){p.classList.toggle('on',p.id==h)});
  document.querySelectorAll('.links a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+(h=='unit'?'apartment':h))});
  $('ln').classList.remove('open');$('mb').setAttribute('aria-expanded','false');window.scrollTo(0,0);document.body.classList.toggle('on-unit',h=='unit');if(window.showUnit)showUnit(h=='unit'?uid:null);
  if(h!=='home')document.querySelectorAll('.tours video').forEach(function(v){v.pause()});
  document.querySelectorAll('#'+h+' .rv').forEach(function(e){IO.observe(e)});
}
window.addEventListener('hashchange',route);route();
$('mb').onclick=function(){var o=$('ln').classList.toggle('open');this.setAttribute('aria-expanded',o)};
window.addEventListener('scroll',function(){document.querySelector('.nav').classList.toggle('sc',window.scrollY>12)},{passive:true});
/* ---------- rates, availability, booking ---------- */
var LOADED=false,AV={booked:{},units:DB.def.units},SEL={a:null,b:null},UID=null;
var CAL=Cal($('cal'),{bk:function(){return AV.booked},sel:function(){return SEL},pick:pick});
function sorted(){return AV.units.slice().sort(function(a,b){return (b.price||0)-(a.price||0)})}
function unit(id){return AV.units.filter(function(u){return u.id==id})[0]}
function rtext(u){var r=u.rooms||1;return r>=3?'All 3 bedrooms, the whole compound':r+' bedroom'+(r>1?'s':'')+'. The other '+(3-r)+' room'+(3-r>1?'s are':' is')+' locked for your privacy'}
var UIMG={studio:P(1),'1br':P(2),'2br':P(58),'3br':P(31)};
/* Photos attached to each apartment (existing images in /images; edit these lists to change a gallery).
   The 3 Bedroom apartment is the whole compound, so its gallery holds every compound photo. */
var UNIT_GALLERY={
  studio:[1,38,39],
  '1br':[2,40,5],
  '2br':[58,56,37,59,51,35,4,7],
  '3br':(function(){var a=[31];CATS.forEach(function(c){c[2].forEach(function(n){if(a.indexOf(n)<0)a.push(n)})});return a})()
};
var UDESC={studio:'A cosy, self-contained space, ideal for a solo getaway or a quick stay, with access to every City Nest facility.',
 '1br':'A beautifully furnished bedroom with ambient lighting, plus the lounge, modern kitchen and all our facilities.',
 '2br':'Two furnished bedrooms, ideal for friends or family, with the elegant lounge, kitchen and games to enjoy.',
 '3br':'The whole compound: three bedrooms, the lounge, kitchen and games lounge, with complete privacy for your group.'};
var IMGOV={},WATCH={};
function ugal(u){var base=(UNIT_GALLERY[u.id]||[]).map(P),o=IMGOV[u.id],L=o?[o].concat(base):base;return L.length?L:[P(29)]}
function watchImgs(){AV.units.forEach(function(u){if(WATCH[u.id])return;WATCH[u.id]=1;DB.watchImg(u.id,function(uri){if(uri)IMGOV[u.id]=uri;else delete IMGOV[u.id];units()})})}
function ico(n){var P={bed:'<path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7.5" cy="10.5" r="1.8"/>',bath:'<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 3.5-1.3M7 19l-1 2M17 19l1 2"/>',guest:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.2A6 6 0 0 1 21 20"/>'};return '<svg viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>'}
function starsvg(n){var o='';for(var i=0;i<n;i++)o+='<svg viewBox="0 0 24 24"><path d="M12 2l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 18l-6.4 3.6L7 14.5 1.7 9.5l7.2-.9z"/></svg>';return o}
function ufacts(u){
  var r=u.rooms||1,o='<li>'+ico('bed')+r+' Bedroom'+(r>1?'s':'')+'</li>';
  if(+u.baths>0)o+='<li>'+ico('bath')+u.baths+' Bathroom'+(u.baths>1?'s':'')+'</li>';
  if(+u.guests>0)o+='<li>'+ico('guest')+'Up to '+u.guests+' guests</li>';
  return o;
}
function ucaution(u){var c=+(u&&u.caution)||0;if(u&&u.id==='studio')return c>0&&c!==CAUTION?c:20000;return c>0?c:CAUTION}
function urating(u){var r=+u.rating;if(!(r>0&&r<=5))return '';return '<div class="uc-rt"><span class="s" aria-hidden="true">'+starsvg(Math.round(r))+'</span>'+r.toFixed(1)+(+u.reviews>0?' <small>('+u.reviews+' review'+(u.reviews>1?'s':'')+')</small>':'')+'</div>'}
function ucard(u,full){
  var href='#unit-'+esc(u.id),d=u.desc||UDESC[u.id]||'';
  return '<article class="uc'+(full==='cp'?' cp':'')+'"><a class="uc-img" href="'+href+'" aria-label="View '+esc(u.name)+'"><img src="'+ugal(u)[0]+'" alt="'+esc(u.name)+'" loading="lazy"><span class="bd '+(u.available?'y':'n')+'">'+(u.available?'Available':'Currently unavailable')+'</span></a><div class="uc-b">'+urating(u)+'<h3>'+esc(u.name)+'</h3>'+(full!=='cp'&&d?'<p class="uc-d">'+esc(d)+'</p>':'')+'<ul class="uc-f">'+ufacts(u)+'</ul><div class="uc-ft"><div class="uc-p">'+(u.price?'<b>'+money(u.price).replace('₦','<i>₦</i>')+'</b><small>per night</small>':'<b style="font-size:1.4rem">Ask for price</b>')+'</div><div class="uc-c"><small>Refundable caution fee</small><b>'+money(ucaution(u))+'</b></div></div><a class="btn" href="'+href+'">View Apartment</a></div></article>';
}
function units(){
  $('rg').innerHTML=sorted().map(function(u){return ucard(u,'cp')}).join('');
  $('hr').innerHTML=sorted().map(function(u){return ucard(u,false)}).join('');
  $('ag2').innerHTML=sorted().map(function(u){return ucard(u,true)}).join('');
  $('hr').innerHTML=sorted().map(function(u){return ucard(u,true)}).join('');
  var opts=sorted().filter(function(u){return u.available}).map(function(u){return '<option value="'+esc(u.id)+'">'+esc(u.name)+(u.price?' ('+money(u.price)+')':'')+'</option>'}).join('');
  ['au','u'].forEach(function(id){var s=$(id),v=UID||s.value;s.innerHTML=opts;if(v&&unit(v)&&unit(v).available)s.value=v});
  document.querySelectorAll('#rg .rv,#hr .rv,#ag2 .rv').forEach(function(e){e.classList.add('v')});
  total();
  if(window.onUnits)onUnits();
}
document.addEventListener('click',function(e){var id=e.target.dataset&&e.target.dataset.pick;if(!id)return;UID=id;$('au').value=id;$('u').value=id;location.hash='#availability'});
$('au').onchange=function(){UID=this.value;$('u').value=this.value;total()};
$('u').onchange=function(){UID=this.value;$('au').value=this.value;total()};
function nts(a,b){return Math.round((parse(b)-parse(a))/864e5)}
function total(){if(window.bfTotal)bfTotal()}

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
  bfSet(SEL.a,SEL.b,$('au').value);location.hash='#book';
};
function apply(d){
  AV.booked=expand(d);
  AV.units=(d.units&&d.units.length)?d.units:DB.def.units;
  LOADED=true;CAL.render();if(window.BCAL)BCAL.render();if(window.UCAL)UCAL.render();units();watchImgs();
}
DB.load().then(apply);units();

/* ---------- apartment photo gallery (opens from the apartment image) ---------- */
var GL={list:[],i:0,sx:0,sy:0};
function gset(i,instant){
  var n=GL.list.length;i=(i%n+n)%n;GL.i=i;
  var im=$('gimg'),src=GL.list[i];
  var put=function(){im.onload=function(){im.classList.remove('out')};im.src=src;if(im.complete)im.classList.remove('out')};
  if(instant){put()}else{im.classList.add('out');setTimeout(put,170)}
  $('gct').textContent=(i+1)+' / '+n;
  document.querySelectorAll('#gth img').forEach(function(t,k){var on=(k===i);t.classList.toggle('on',on);if(on&&t.scrollIntoView)t.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})});
  [i+1,i-1].forEach(function(k){var j=(k%n+n)%n;if(j!==i){var p=new Image();p.src=GL.list[j]}});
}
function gopen(id,k0){
  var u=unit(id);if(!u)return;
  GL.list=ugal(u);
  $('gtt').textContent=u.name;
  $('agal').classList.toggle('one',GL.list.length<2);
  $('gth').innerHTML=GL.list.length>1?GL.list.map(function(p,k){return '<img src="'+p+'" alt="Photo '+(k+1)+'" data-k="'+k+'" loading="lazy">'}).join(''):'';
  $('agal').classList.add('on');$('agal').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  gset(k0||0,true);$('gx').focus();
}
function gclose(){$('agal').classList.remove('on');$('agal').setAttribute('aria-hidden','true');document.body.style.overflow='';$('gimg').removeAttribute('src')}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-gal]');if(t)gopen(t.dataset.gal,+t.dataset.k||0)});
document.addEventListener('keydown',function(e){
  var t=e.target.closest&&e.target.closest('[data-gal]');
  if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();gopen(t.dataset.gal,+t.dataset.k||0);return}
  if(!$('agal').classList.contains('on'))return;
  if(e.key==='Escape')gclose();
  else if(GL.list.length>1&&e.key==='ArrowRight')gset(GL.i+1);
  else if(GL.list.length>1&&e.key==='ArrowLeft')gset(GL.i-1);
});
$('gx').onclick=gclose;
$('gprev').onclick=function(){gset(GL.i-1)};
$('gnext').onclick=function(){gset(GL.i+1)};
$('gth').onclick=function(e){var k=e.target.dataset.k;if(k!=null)gset(+k)};
$('agal').addEventListener('click',function(e){if(e.target===this||e.target.classList.contains('gmain')||e.target===$('gst'))gclose()});
$('gst').addEventListener('touchstart',function(e){GL.sx=e.touches[0].clientX;GL.sy=e.touches[0].clientY},{passive:true});
$('gst').addEventListener('touchend',function(e){
  if(GL.list.length<2)return;
  var dx=e.changedTouches[0].clientX-GL.sx,dy=e.changedTouches[0].clientY-GL.sy;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)gset(GL.i+(dx<0?1:-1));
},{passive:true});
/* ---------- "Explore Apartments" smooth scroll ---------- */
$('explore').addEventListener('click',function(e){e.preventDefault();var l=$('listings');if(l&&l.scrollIntoView)l.scrollIntoView({behavior:'smooth',block:'start'})});

/* home: one tour plays at a time, and "View more" opens the matching gallery tab */
document.querySelectorAll('.tours video').forEach(function(v){v.addEventListener('play',function(){document.querySelectorAll('.tours video').forEach(function(o){if(o!==v)o.pause()})})});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-gf]');if(!a)return;var b=document.querySelector('#fl [data-f="'+a.dataset.gf+'"]');if(b)b.click()});

/* big centred play button on each tour; native controls appear once it plays */
document.querySelectorAll('.tours video').forEach(function(v){v.controls=false;var b=document.createElement('button');b.type='button';b.className='pl';b.setAttribute('aria-label','Play '+v.getAttribute('aria-label'));v.parentNode.appendChild(b);
b.addEventListener('click',function(){v.play()});v.addEventListener('play',function(){v.controls=true;b.hidden=true})});
