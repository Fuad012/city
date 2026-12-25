/* ===== Apartment detail page, booking card, map, social links, footer ===== */
var CURU=null,US={a:null,b:null},UG=1;
var UCAL=Cal($('ucal'),{bk:function(){return AV.booked},sel:function(){return US},pick:upick});
var SOCIAL=[
 ['instagram','Instagram','https://www.instagram.com/citynest_apartment_abk?bqrl=aWh4ZnFlaHMwZGJw'],
 ['facebook','Facebook','https://www.facebook.com/share/1F5DL3oaCb/?mibextid=wwXIfr'],
 ['youtube','YouTube','https://youtube.com/@citynestapartmentabeokuta?si=IExn9brgURpAeVOT'],
 ['x','X','https://x.com/citynestabk?s=11'],
 ['tiktok','TikTok','https://www.tiktok.com/@citynestapartment?_r=1&_t=ZS-9CAlDFWLhwa']];
function socHTML(){return SOCIAL.map(function(x){return '<a class="'+x[0]+'" href="'+x[2]+'" target="_blank" rel="noopener noreferrer" aria-label="City Nest on '+x[1]+'" title="'+x[1]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICONS[x[0]]+'"/></svg></a>'}).join('')}
$('fsoc').innerHTML=socHTML();
var HANDLES={instagram:'@citynest_apartment_abk',facebook:'City Nest on Facebook',youtube:'@citynestapartmentabeokuta',x:'@citynestabk',tiktok:'@citynestapartment'};
$('hsoc').innerHTML=SOCIAL.map(function(x){return '<a href="'+x[2]+'" target="_blank" rel="noopener noreferrer"><i class="'+x[0]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICONS[x[0]]+'"/></svg></i><span><b>'+x[1]+'</b><small>'+HANDLES[x[0]]+'</small></span></a>'}).join('');$('csoc').innerHTML=socHTML();$('yr').textContent=new Date().getFullYear();
/* ---- map ---- */
function mapHTML(){
  var M=window.CN_MAP||{},hasLL=M.lat!=null&&M.lng!=null,q=hasLL?M.lat+','+M.lng+(M.name?'('+M.name+')':''):(M.query||'City Nest Apartment, Laderin, Abeokuta'),
  src='https://www.google.com/maps?q='+encodeURIComponent(q)+'&z=16&output=embed',
  dir='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(hasLL?M.lat+','+M.lng:q),
  view=M.link||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q));
  return '<div class="mapb gl"><div class="mapi"><small>Our location</small><h3>City Nest Apartment</h3><p class="adr"><svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>'+esc(M.address||'Laderin, Abeokuta')+'</span></p><p>Check-in 2:00 PM · Check-out 12:00 PM</p><div class="row"><a class="btn" href="'+dir+'" target="_blank" rel="noopener">Get Directions</a><a class="btn d" href="'+esc(view)+'" target="_blank" rel="noopener">Open in Google Maps</a></div></div><div class="mapf"><iframe src="'+src+'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen title="Map showing the City Nest Apartment location"></iframe><div class="mapfb"><div><h3>Map preview unavailable here</h3><p>This preview cannot load Google Maps. The interactive map shows on your live website.</p><a class="btn" href="'+dir+'" target="_blank" rel="noopener">Get Directions</a></div></div></div></div>';
}
var LM=[
 ['El-Ollam Superstore',1,'Shopping'],['Train Station',5,'Transport'],['Governor\u2019s Office',5,'Government'],
 ['Olusegun Obasanjo Presidential Library (OOPL)',7,'Landmark'],['Justrite Supermarket',10,'Shopping'],
 ['Ibara GRA Housing Estate',10,'Neighbourhood'],['FoodCo Akin-Olugbade',14,'Dining'],['Olumo Rock',15,'Landmark']];
var IDEAL=[['Business travelers','M3 8h18v11H3zM8 8V5h8v3M3 13h18'],['Couples and solo guests','M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'],['Long-term stays','M4 11l8-7 8 7v9H4zM10 20v-5h4v5']];
function lmHTML(){
  var mx=LM[LM.length-1][1];
  return '<div class="lm gl"><div class="lm-i"><small>Prime location</small><h3>Everything you need is close by</h3><p>City Nest sits within minutes of shops, the train station, government offices and Abeokuta\u2019s best-known sights. Travel times below are from the apartment.</p><h4>Ideal for</h4><ul class="lm-id">'+IDEAL.map(function(x){return '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+x[1]+'"/></svg>'+x[0]+'</li>'}).join('')+'</ul><p class="lm-n">A true home away from home.</p></div>'+
  '<ol class="lm-l">'+LM.map(function(x){return '<li><div class="lm-r"><span class="lm-nm">'+esc(x[0])+'<em>'+x[2]+'</em></span><b>'+x[1]+' min</b></div><span class="lm-b" aria-hidden="true"><i style="width:'+Math.max(6,Math.round(x[1]/mx*100))+'%"></i></span></li>'}).join('')+'</ol></div>';
}
['mapHome','mapContact'].forEach(function(id){$(id).innerHTML=mapHTML()+lmHTML()});
document.addEventListener('securitypolicyviolation',function(e){if(/frame|child/.test(e.violatedDirective||'')){document.querySelectorAll('.mapf').forEach(function(m){m.classList.add('nf')})}});
/* ---- detail page ---- */
function ucheck(){return '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'}
function showUnit(id){
  if(id===null){CURU=null;document.title='City Nest Apartment';return}
  if(CURU!==id){CURU=id;US={a:null,b:null};UG=1}
  paintUnit();
}
function onUnits(){if(CURU)paintUnit();
  $('fu').innerHTML=sorted().map(function(u){return '<li><a href="#unit-'+esc(u.id)+'">'+esc(u.name)+'</a></li>'}).join('');
}
function paintUnit(){
  var u=unit(CURU),T=$('ud-top'),M=$('ud-main'),bk=$('ud-book');
  if(!u){
    $('ud-bar').style.display='none';bk.style.display='none';
    T.innerHTML='';M.innerHTML='<div class="ud-s"><h2>'+(LOADED?'Apartment not found':'Loading apartment…')+'</h2>'+(LOADED?'<p>We could not find that apartment. <a href="#apartment" style="color:var(--blue)">See all apartments</a>.</p>':'')+'</div>';return}
  $('ud-bar').style.display='';bk.style.display='';
  document.title=u.name+' | City Nest Apartment';
  var L=ugal(u),n=L.length,th=Math.min(4,n-1),r=u.rooms||1,d=u.desc||UDESC[u.id]||'A City Nest apartment with access to every facility on the compound.';
  var g='<div class="ugal n'+(th+1)+'" style="--tn:'+Math.max(th,1)+'">'+
    '<button type="button" class="m" data-gal="'+esc(u.id)+'" data-k="0" aria-label="Open photo 1"><img src="'+L[0]+'" alt="'+esc(u.name)+'"></button>';
  for(var i=1;i<=th;i++){
    g+='<button type="button" class="t'+i+(i===th?' tl':'')+'" data-gal="'+esc(u.id)+'" data-k="'+i+'" aria-label="Open photo '+(i+1)+'"><img src="'+L[i]+'" alt="'+esc(u.name)+' photo '+(i+1)+'" loading="lazy">'+((i===th&&n>th+1)?'<span class="more">+'+(n-th-1)+'</span>':'')+'</button>';
  }
  g+=(n>1?'<button type="button" class="gall" data-gal="'+esc(u.id)+'" data-k="0"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>View all '+n+' photos</button>':'')+'</div>';
  T.innerHTML=g;
  var hl=[rtext(u),FAC[0][1],FAC[1][1],FAC[6][1]];
  M.innerHTML='<div class="ud-h"><div><h1>'+esc(u.name)+'</h1></div><span class="bd '+(u.available?'y':'n')+'">'+(u.available?'Available':'Currently unavailable')+'</span></div>'+
   (urating(u)?'<div style="margin-top:8px">'+urating(u)+'</div>':'')+
   '<ul class="ud-facts">'+ufacts(u)+'</ul>'+
   '<div class="ud-s"><h2>About this apartment</h2><p>'+esc(d)+'</p><p style="margin-top:10px">'+esc(rtext(u))+'.</p></div>'+
   '<div class="ud-s"><h2>Highlights</h2><ul class="ud-hl">'+hl.map(function(x){return '<li>'+ucheck()+'<span>'+esc(x)+'</span></li>'}).join('')+'</ul></div>'+
   '<div class="ud-s"><h2>Amenities</h2><div class="ud-am">'+FAC.map(function(x){return '<div><i>'+x[0]+'</i><span>'+esc(x[1])+'</span></div>'}).join('')+'</div></div>'+
   '<div class="ud-s"><h2>House rules</h2><ul class="ud-rules"><li>A valid means of identification must be provided at check-in.</li><li>Payment details, including security deposits, must be confirmed before occupancy.</li><li>Guests agree to abide by the City Nest House Rules throughout their stay.</li><li>The refundable caution fee is returned after check-out.</li></ul></div>'+
   '<div class="ud-s"><h2>Check-in &amp; check-out</h2><div class="ud-ci"><div><small>Check-in</small><b>2:00 PM</b></div><div><small>Check-out</small><b>12:00 PM</b></div><div><small>Location</small><b>Laderin, Abeokuta</b></div></div></div>';
  var pr=u.price?money(u.price).replace('₦','<i>₦</i>'):'Ask';
  $('bk-pr').innerHTML=pr;$('bar-pr').innerHTML=pr;
  $('bk-ca').innerHTML='Refundable caution fee: <b>'+money(ucaution(u))+'</b>';
  $('bk-gm').textContent=+u.guests>0?'Maximum '+u.guests:'';
  if(+u.guests>0&&UG>u.guests)UG=+u.guests;
  UCAL.render();bkUpdate();
}
function upick(s){
  if(AV.booked[s])return;
  if(!US.a||US.b||s<=US.a){US={a:s,b:null}}
  else if(free(AV.booked,US.a,s)){US.b=s}
  else{toast('Some of those nights are already booked. Please choose different dates.');US={a:s,b:null}}
  bkUpdate();UCAL.render();
}
function bkUpdate(){
  var u=unit(CURU);if(!u)return;
  $('bk-a').textContent=US.a?fmt(US.a):'Add date';$('bk-b').textContent=US.b?fmt(US.b):'Add date';
  $('gv').textContent=UG;$('gm').disabled=UG<=1;$('gp').disabled=+u.guests>0&&UG>=u.guests;
  var h='',n=US.b?nts(US.a,US.b):0,ok=u.available&&u.price&&US.b;
  if(US.b&&u.price)h='<div><span>'+money(u.price)+' × '+n+' night'+(n>1?'s':'')+'</span><b>'+money(n*u.price)+'</b></div><div class="tt"><span>Total for your stay</span><b>'+money(n*u.price)+'</b></div>';
  else h='<div><span>Choose your check-in and check-out dates to see the total.</span></div>';
  h+='<div class="cf"><span>Refundable caution fee (separate)</span><b>'+money(ucaution(u))+'</b></div>';
  $('bk-t').innerHTML=h;
  var go=$('bk-go');go.disabled=!u.available;go.textContent=!u.available?'Currently unavailable':(US.b?'Reserve these dates':'Select your dates');
}
$('gm').onclick=function(){if(UG>1){UG--;bkUpdate()}};
$('gp').onclick=function(){UG++;bkUpdate()};
function reserve(){
  var u=unit(CURU);if(!u||!u.available)return;
  if(!US.b){toast('Please choose a check-in and a check-out date first.');$('ucal').scrollIntoView({behavior:'smooth',block:'center'});return}
  UID=u.id;$('au').value=u.id;bfSet(US.a,US.b,u.id);$('g').value=UG;clr('g');location.hash='#book';
}
$('bk-go').onclick=reserve;
$('bar-go').onclick=function(){if(US.b)reserve();else $('ud-book').scrollIntoView({behavior:'smooth',block:'start'})};
onUnits();
if((location.hash||'').indexOf('#unit-')===0)showUnit(location.hash.slice(6));
