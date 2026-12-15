/* ===== Services: car rental, train & airport pickup, catering, laundry. Requests go straight to WhatsApp. ===== */
var WA='2349067870343';
var CARS=[
 {t:'Economy sedan',m:['Toyota Corolla','Honda Civic','Hyundai Elantra']},
 {t:'Executive sedan',m:['Toyota Camry','Toyota Avalon','Honda Accord']},
 {t:'SUV',m:['Toyota Highlander','Toyota Prado','Lexus RX 350']},
 {t:'Luxury SUV',m:['Lexus GX 460','Cadillac Escalade','Toyota Land Cruiser']},
 {t:'Van / Mini-bus',m:['Toyota Sienna','Toyota Hiace']}];
function carFields(){return [
 {k:'ctype',l:'Which type of car would you like?',t:'chips',o:CARS.map(function(c){return c.t}),req:1},
 {k:'cmodel',l:'Preferred model',t:'model',h:'Models are possibilities only. We confirm the exact car for your date.'}]}
var LUG=['1 to 2 bags','3 to 4 bags','5 or more bags'];
var SV=[
 {id:'car',t:'Car rental',s:'Clean, comfortable cars for your days in Abeokuta and beyond.',
  d:'Rent a car for a few hours, a day or longer, with a driver or on your own terms. Tell us what you need and we will confirm the car and the price on WhatsApp.',
  bl:['Sedans, SUVs, luxury SUVs and vans','Hourly, daily or longer rentals','Pickup from City Nest or any address you give us'],
  img:'images/svc-gx-4.jpg',cars:1,
  f:[].concat(carFields(),[
   {k:'drive',l:'Driver or self-drive?',t:'chips',o:['With a driver','Self-drive'],req:1,h:'We confirm what is available for your dates.'},
   {k:'date',l:'Start date',t:'date',req:1},{k:'time',l:'Start time',t:'time'},
   {k:'dur',l:'How long do you need the car?',t:'text',ph:'e.g. 3 days, or 6 hours',req:1},
   {k:'pax',l:'Number of passengers',t:'number',ph:'e.g. 4'},
   {k:'from',l:'Pickup location',t:'text',ph:'City Nest Apartment, Laderin, or another address',req:1},
   {k:'note',l:'Anything else we should know?',t:'area'}])},
 {id:'train',t:'Train pickup',s:'We meet you at the station and take you straight to your stay.',
  d:'Arriving by train? Tell us the station and your arrival time and a driver will be waiting to take you to City Nest or wherever you are headed.',
  bl:['Pickup at the station you arrive at','Help with your luggage','Choose the car that fits your group'],
  img:'images/svc-gx-8.jpg',
  f:[{k:'st',l:'Which station are you arriving at?',t:'text',ph:'e.g. Abeokuta station',req:1},
   {k:'date',l:'Arrival date',t:'date',req:1},{k:'time',l:'Arrival time',t:'time',req:1},
   {k:'pax',l:'Number of passengers',t:'number',ph:'e.g. 2',req:1},
   {k:'lug',l:'How much luggage?',t:'select',o:LUG}].concat(carFields(),[
   {k:'to',l:'Where should we take you?',t:'text',ph:'City Nest Apartment, Laderin, Abeokuta',def:'City Nest Apartment, Laderin, Abeokuta'}])},
 {id:'airport',t:'Airport pickup',s:'A professional driver waiting for you at arrivals.',
  d:'Land and relax. A City Nest driver meets you at arrivals and takes you to your apartment in comfort. Share your flight details so we can track your arrival.',
  bl:['Driver waiting at arrivals','Flight tracking for delays','Door-to-door to your apartment'],
  img:'images/svc-airport.jpg',
  f:[{k:'ap',l:'Which airport are you arriving at?',t:'text',ph:'e.g. Lagos (Murtala Muhammed)',req:1},
   {k:'fl',l:'Flight number',t:'text',ph:'e.g. BA 075'},
   {k:'date',l:'Arrival date',t:'date',req:1},{k:'time',l:'Arrival time',t:'time',req:1},
   {k:'pax',l:'Number of passengers',t:'number',ph:'e.g. 2',req:1},
   {k:'lug',l:'How much luggage?',t:'select',o:LUG}].concat(carFields(),[
   {k:'to',l:'Where should we take you?',t:'text',ph:'City Nest Apartment, Laderin, Abeokuta',def:'City Nest Apartment, Laderin, Abeokuta'}])},
 {id:'catering',t:'Catering service',s:'Freshly prepared meals, served hot at your door or venue.',
  d:'From a quiet dinner to a full buffet for your event, we cook and serve it for you. Pick your dishes and tell us how many people to feed.',
  bl:['Jollof rice, fried plantain, peppered meat, stir-fry and salad','Delivered to your apartment or set up at your venue','Small meals or full event buffets'],
  img:'images/svc-catering.jpg',
  f:[{k:'date',l:'Date you need the food',t:'date',req:1},{k:'time',l:'Time',t:'time'},
   {k:'guests',l:'How many people are you feeding?',t:'number',ph:'e.g. 10',req:1},
   {k:'meal',l:'Which meal is it for?',t:'chips',o:['Breakfast','Lunch','Dinner','Event buffet'],req:1},
   {k:'menu',l:'What would you like on the menu?',t:'multi',o:['Jollof rice','Fried plantain','Peppered meat','Stir-fried chicken or beef','Salad'],req:1},
   {k:'serve',l:'Where should we serve it?',t:'chips',o:['At my City Nest apartment','At another venue'],req:1},
   {k:'addr',l:'Venue address (if elsewhere)',t:'text'},
   {k:'diet',l:'Allergies or special requests?',t:'area'}]},
 {id:'laundry',t:'Laundry service',s:'Pickup, wash, fold and return, so you travel light.',
  d:'We collect your laundry from your apartment, wash and fold it, and bring it back clean. Perfect for longer stays.',
  bl:['Collected from your apartment','Washed, dried and folded','Express turnaround on request'],
  img:'images/p25.jpg',
  f:[{k:'items',l:'What needs washing?',t:'multi',o:['Everyday clothes','Bedding and towels','Suits and native wear','Other'],req:1},
   {k:'amt',l:'Roughly how much?',t:'text',ph:'e.g. 2 bags, or 15 pieces',req:1},
   {k:'date',l:'Pickup date',t:'date',req:1},{k:'time',l:'Pickup time',t:'time'},
   {k:'speed',l:'How fast do you need it?',t:'chips',o:['Standard','Express'],req:1,h:'We confirm turnaround and price on WhatsApp.'},
   {k:'room',l:'Your apartment',t:'text',ph:'e.g. 2 Bedroom Apartment'},
   {k:'note',l:'Anything else we should know?',t:'area'}]}
];
function svGet(id){return SV.filter(function(x){return x.id===id})[0]}
/* ---- page + home section ---- */
var GXS=[4,2,3,5,6,7,8];
function carList(){return '<div class="sv-cars"><b>Car types and possible models</b><ul>'+CARS.map(function(c){return '<li><span>'+esc(c.t)+'</span>'+esc(c.m.join(' · '))+'</li>'}).join('')+'</ul><small>We confirm the exact car and availability on WhatsApp.</small></div>'}
function svRow(x,i){
  return '<article class="sv-row'+(i%2?' rev':'')+'" id="svc-'+x.id+'"><div class="sv-m"><img src="'+x.img+'" alt="'+esc(x.t)+'" loading="lazy"><span class="sv-tint"></span></div>'+
   '<div class="sv-p"><small>City Nest service</small><h2>'+esc(x.t)+'</h2><p>'+esc(x.d)+'</p><ul class="sv-li">'+x.bl.map(function(b){return '<li><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'+esc(b)+'</li>'}).join('')+'</ul>'+(x.cars?carList():'')+
   '<button class="btn" type="button" data-sv="'+x.id+'">Request on WhatsApp</button></div></article>';
}
$('services').innerHTML='<header class="sv-row sv-hero"><div class="sv-m"><video autoplay muted loop playsinline preload="metadata" poster="video/escalade-poster.jpg" aria-label="A black SUV arriving at a pickup point"><source src="video/escalade.mp4" type="video/mp4"></video><span class="sv-tint"></span></div>'+
 '<div class="sv-p"><small>Beyond the stay</small><h1>City Nest Services</h1><p>Car rental, train and airport pickup, catering and laundry. Choose a service, answer a few quick questions and your request goes straight to us on WhatsApp.</p><div class="sv-chips">'+SV.map(function(x){return '<button type="button" data-go="svc-'+x.id+'">'+esc(x.t)+'</button>'}).join('')+'</div></div></header>'+
 '<section class="sv-list">'+SV.map(svRow).join('')+
 '<div class="sv-gx"><div class="t"><small>Our cars</small><h2>A closer look at the Lexus GX 460</h2></div><div class="sv-th">'+GXS.map(function(n){return '<button type="button" data-lb="images/svc-gx-'+n+'.jpg" aria-label="Enlarge photo"><img src="images/svc-gx-'+n+'.jpg" alt="Lexus GX 460 photo" loading="lazy"></button>'}).join('')+'</div></div></section>';
$('homesv').innerHTML='<div class="t"><small>More than a stay</small><h2>Our Services</h2><p style="color:var(--mu);margin:10px 0 0">Request any service and we reply on WhatsApp.</p></div><div class="svc-g">'+
 SV.map(function(x){return '<article class="svc"><a class="svc-i" href="#services"><img src="'+x.img+'" alt="'+esc(x.t)+'" loading="lazy"></a><div class="svc-b"><h3>'+esc(x.t)+'</h3><p>'+esc(x.s)+'</p><button class="btn" type="button" data-sv="'+x.id+'">Request on WhatsApp</button></div></article>'}).join('')+'</div><p style="text-align:center;margin-top:24px"><a class="btn d" href="#services">See all services</a></p>';
/* ---- request form ---- */
var SVS=null;
function svField(f){
  var id='sf_'+f.k,r=f.req?' <b>*</b>':'',h=f.h?'<small>'+esc(f.h)+'</small>':'',L='<label'+(/^(chips|multi)$/.test(f.t)?'':' for="'+id+'"')+'>'+esc(f.l)+r+'</label>';
  var c='';
  if(f.t==='chips'||f.t==='multi'){var ty=f.t==='chips'?'radio':'checkbox';c='<div class="opts" id="'+id+'">'+f.o.map(function(o){return '<label class="opt"><input type="'+ty+'" name="'+id+'" value="'+esc(o)+'"> '+esc(o)+'</label>'}).join('')+'</div>'}
  else if(f.t==='select')c='<select id="'+id+'"><option value="">Choose…</option>'+f.o.map(function(o){return '<option>'+esc(o)+'</option>'}).join('')+'</select>';
  else if(f.t==='model')c='<select id="'+id+'"><option value="">Choose a car type first</option></select>';
  else if(f.t==='area')c='<textarea id="'+id+'" rows="3"></textarea>';
  else c='<input id="'+id+'" type="'+f.t+'"'+(f.t==='number'?' min="1" inputmode="numeric"':'')+(f.ph?' placeholder="'+esc(f.ph)+'"':'')+(f.def?' value="'+esc(f.def)+'"':'')+'>';
  return '<div class="fld" data-k="'+f.k+'">'+L+c+h+'</div>';
}
function svVal(f){
  var id='sf_'+f.k;
  if(f.t==='chips'){var r=document.querySelector('input[name='+id+']:checked');return r?r.value:''}
  if(f.t==='multi'){return Array.prototype.map.call(document.querySelectorAll('input[name='+id+']:checked'),function(x){return x.value}).join(', ')}
  return ($(id).value||'').trim();
}
function svUpdate(){
  var x=SVS,miss=[],lines=['Hello City Nest, I would like to request: *'+x.t+'*'],nm=($('svname').value||'').trim();
  if(!nm)miss.push('Your name');else lines.push('Name: '+nm);
  x.f.forEach(function(f){var v=svVal(f);if(f.req&&!v)miss.push(f.l);if(v){var vv=v;if(f.t==='date'){var d=v.split('-');vv=d[2]+'/'+d[1]+'/'+d[0]}lines.push(f.l.replace(/\?$/,'')+': '+vv)}});
  var a=$('svsend');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
  a.classList.toggle('off',miss.length>0);a.setAttribute('aria-disabled',miss.length>0);a.dataset.miss=miss.join(', ');
  $('svhint').textContent=miss.length?'Still needed: '+miss.join(', ')+'.':'Ready. Tap the button to send your request on WhatsApp.';
}
function svModels(){
  var t=svVal({k:'ctype',t:'chips'}),sel=$('sf_cmodel');if(!sel)return;
  var c=CARS.filter(function(x){return x.t===t})[0];
  sel.innerHTML=c?'<option value="">Any available '+esc(c.t.toLowerCase())+'</option>'+c.m.map(function(m){return '<option>'+esc(m)+'</option>'}).join(''):'<option value="">Choose a car type first</option>';
}
function openSv(id){
  var x=svGet(id);if(!x)return;SVS=x;
  $('svt').textContent=x.t;$('svs').textContent=x.s;
  $('svf').innerHTML='<div class="fld"><label for="svname">Your name <b>*</b></label><input id="svname" autocomplete="name" placeholder="Your full name"></div>'+x.f.map(svField).join('');
  $('sv').classList.add('on');document.body.style.overflow='hidden';svUpdate();$('svname').focus();
}
function closeSv(){$('sv').classList.remove('on');document.body.style.overflow=''}
$('svf').addEventListener('input',function(e){if(e.target.id==='sf_ctype'||e.target.name==='sf_ctype')svModels();svUpdate()});
$('svf').addEventListener('change',function(e){if(e.target.name==='sf_ctype')svModels();svUpdate()});
$('svsend').addEventListener('click',function(e){if(this.classList.contains('off')){e.preventDefault();toast('Please complete: '+(this.dataset.miss||'the required fields'));return}setTimeout(closeSv,400)});
$('svx').onclick=closeSv;
$('sv').addEventListener('click',function(e){if(e.target===this)closeSv()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('sv').classList.contains('on'))closeSv()});
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-sv]');if(b){openSv(b.dataset.sv);return}
  b=e.target.closest&&e.target.closest('[data-go]');if(b){var t=$(b.dataset.go);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return}
  b=e.target.closest&&e.target.closest('[data-lb]');if(b){$('lb').firstChild.src=b.dataset.lb;$('lb').classList.add('on')}
});
