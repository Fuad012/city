/* Owner panel (route #admin). Live mode: Firebase login. Demo mode: password "citynest", saves in this browser only. */
var AD=null,ACAL=null;
function ashow(on){document.body.classList.toggle('adm',on&&location.hash==='#admin');$('an').style.display=on?'none':'block';$('apn').style.display=on?'block':'none'}
function ucur(u){return AD.img[u.id]!==undefined?(AD.img[u.id]||UIMG[u.id]):(IMGOV[u.id]||UIMG[u.id])}
function arows(){
  $('arows').innerHTML=AD.units.map(function(u,i){
    var ov=AD.img[u.id]!==undefined?AD.img[u.id]:IMGOV[u.id],armed=(AD.arm===i);
    return '<div class="ar"><div class="th"><img src="'+esc(ucur(u))+'" alt=""></div><input data-i="'+i+'" data-k="name" value="'+esc(u.name)+'" placeholder="Apartment name" aria-label="Apartment name"><input type="number" min="0" step="1000" data-i="'+i+'" data-k="price" value="'+esc(u.price)+'" placeholder="Price per night" aria-label="Price per night"><select data-i="'+i+'" data-k="rooms" aria-label="Bedrooms"><option value="1"'+(u.rooms==1?' selected':'')+'>1 bedroom</option><option value="2"'+(u.rooms==2?' selected':'')+'>2 bedrooms</option><option value="3"'+(u.rooms>=3?' selected':'')+'>3 bedrooms</option></select><input type="number" min="0" step="1" data-i="'+i+'" data-k="baths" value="'+esc(u.baths||'')+'" placeholder="Bathrooms (optional)" aria-label="Bathrooms"><input type="number" min="0" step="1" data-i="'+i+'" data-k="guests" value="'+esc(u.guests||'')+'" placeholder="Max guests (optional)" aria-label="Maximum guests"><input class="full" data-i="'+i+'" data-k="desc" value="'+esc(u.desc||'')+'" placeholder="Short description (optional)" aria-label="Description"><label class="full" style="font-size:.85rem;position:relative"><input type="checkbox" data-i="'+i+'" data-k="available" style="width:auto"'+(u.available?' checked':'')+'> Available for booking</label><div class="up"><label class="btn d">Change photo<input type="file" accept="image/*" data-up="'+i+'" hidden></label>'+(ov?'<button type="button" class="btn d" data-rs="'+i+'">Use original photo</button>':'')+'<button type="button" class="btn d" data-rm="'+i+'">'+(armed?'Tap again to remove':'Remove')+'</button></div></div>';
  }).join('');
  $('bu').innerHTML=AD.units.map(function(u){return '<option value="'+esc(u.id)+'">'+esc(u.name)+'</option>'}).join('');
}
function shrink(f,cb){
  var r=new FileReader();
  r.onload=function(){var im=new Image();im.onload=function(){
    var w=Math.min(720,im.width),h=Math.round(im.height*w/im.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
    var q=.8,u=c.toDataURL('image/jpeg',q);while(u.length>150000&&q>.35){q-=.08;u=c.toDataURL('image/jpeg',q)}
    cb(u.length>230000?null:u)};im.onerror=function(){cb(null)};im.src=r.result};
  r.onerror=function(){cb(null)};r.readAsDataURL(f);
}
function bls(){
  AD.bookings.sort(function(a,b){return a.from<b.from?-1:1});
  $('bls').innerHTML=AD.bookings.length?AD.bookings.map(function(b,i){
    var u=AD.units.filter(function(x){return x.id==b.type})[0]||{name:b.type,rooms:1};
    var r=u.rooms||1;
    return '<div class="bl2 gl"><span style="position:relative">'+esc(u.name)+' · '+esc(b.from)+' → '+esc(b.to)+'<br><small style="color:var(--mu)">'+r+' room'+(r>1?'s':'')+' booked, '+(3-r)+' locked</small></span><button class="btn d" data-bx="'+i+'" style="padding:8px 14px">Remove</button></div>';
  }).join(''):'<p style="color:var(--mu);margin:0">No apartment dates blocked yet.</p>';
}
function aview(){ACAL.render();arows();bls()}
function astart(){
  ashow(true);
  DB.load().then(function(d){
    AD={img:{},blocked:(d.blocked||[]).slice(),bookings:JSON.parse(JSON.stringify(d.bookings||[])),units:JSON.parse(JSON.stringify((d.units&&d.units.length)?d.units:DB.def.units))};
    if(!ACAL)ACAL=Cal($('acal'),{admin:true,bk:function(){return expand(AD)},sel:function(){return {}},pick:function(s){
      var inb=AD.bookings.some(function(b){return s>=b.from&&s<b.to});
      if(inb){toast('This night belongs to a booking. Remove the booking below to free it.');return}
      var i=AD.blocked.indexOf(s);if(i>-1)AD.blocked.splice(i,1);else AD.blocked.push(s);ACAL.render();
    }});
    AD.units.sort(function(x,y){return (y.price||0)-(x.price||0)});AD.gone=[];AD.arm=-1;
    aview();
  });
}
if(DB.live){DB.auth.onAuthStateChanged(function(u){if(u)astart();else ashow(false)})}
else{
  $('em').style.display='none';
  $('demo').textContent='DEMO MODE: Firebase is not connected yet, so changes only save in this browser. Demo password: citynest';
  try{if(sessionStorage.getItem('cn_demo')==='1')astart()}catch(e){}
}
$('lf').addEventListener('submit',function(e){
  e.preventDefault();$('lm').textContent='';
  if(DB.live){DB.auth.signInWithEmailAndPassword($('em').value,$('pw').value).catch(function(){$('lm').textContent='Wrong email or password.'})}
  else if($('pw').value==='citynest'){try{sessionStorage.setItem('cn_demo','1')}catch(x){}astart()}
  else $('lm').textContent='Wrong password.';
});
$('aout').onclick=function(){if(DB.live)DB.auth.signOut();else{try{sessionStorage.removeItem('cn_demo')}catch(x){}ashow(false)}};
function arange(v){
  var a=$('f1').value,b=$('f2').value||a;if(!a||b<a)return;
  var d=parse(a),e=parse(b);
  while(d<=e){var s=ds(d),i=AD.blocked.indexOf(s);if(v&&i<0)AD.blocked.push(s);if(!v&&i>-1)AD.blocked.splice(i,1);d.setDate(d.getDate()+1)}
  ACAL.render();
}
$('ablk').onclick=function(){arange(true)};$('aunb').onclick=function(){arange(false)};
$('badd').onclick=function(){
  var f=$('bf').value,t=$('bt').value;
  if(!f||!t||t<=f){toast('Choose a check-in date and a later check-out date.');return}
  AD.bookings.push({id:'b'+Date.now(),type:$('bu').value,from:f,to:t});aview();
};
$('bls').addEventListener('click',function(e){var i=e.target.dataset.bx;if(i==null)return;AD.bookings.splice(+i,1);aview()});
$('arows').addEventListener('change',function(e){var t=e.target;if(t.dataset.up==null)return;var f=t.files[0];if(!f)return;
  shrink(f,function(uri){if(!uri){toast('Could not use that image. Please try a different photo.');return}AD.img[AD.units[+t.dataset.up].id]=uri;arows()})});
$('arows').addEventListener('click',function(e){var m=e.target.dataset.rm;if(m==null)return;m=+m;
  if(AD.arm===m){var u=AD.units.splice(m,1)[0];AD.gone.push(u.id);delete AD.img[u.id];AD.arm=-1;arows();toast('Removed. Press Save changes to apply.')}
  else{AD.arm=m;arows();setTimeout(function(){if(AD.arm===m){AD.arm=-1;arows()}},3500)}});
$('aadd').onclick=function(){AD.units.push({id:'u'+Date.now(),name:'New Apartment',price:0,available:true,rooms:1,desc:''});arows();toast('Apartment added. Set its name, price and photo, then Save changes.')};
$('arows').addEventListener('click',function(e){var r=e.target.dataset.rs;if(r==null)return;AD.img[AD.units[+r].id]=null;arows()});
$('arows').addEventListener('input',function(e){var t=e.target,i=t.dataset.i;if(i==null)return;var k=t.dataset.k;AD.units[i][k]=t.type==='checkbox'?t.checked:((k==='price'||k==='rooms'||k==='baths'||k==='guests')?(+t.value||0):t.value)});
$('asave').onclick=function(){
  var m=$('amsg');m.textContent='Saving...';
  AD.units.forEach(function(u){u.name=(u.name||'').trim()||'Apartment'});DB.save({blocked:AD.blocked.slice().sort(),bookings:AD.bookings,units:AD.units}).then(function(){return Promise.all(AD.gone.map(function(id){return DB.setImg(id,null).then(function(){delete IMGOV[id]})}))}).then(function(){return Promise.all(Object.keys(AD.img).map(function(id){return DB.setImg(id,AD.img[id]).then(function(){if(AD.img[id])IMGOV[id]=AD.img[id];else delete IMGOV[id]})}))}).then(function(){AD.img={};AD.gone=[];AD.units.sort(function(x,y){return (y.price||0)-(x.price||0)});AV.units=JSON.parse(JSON.stringify(AD.units));units();arows();m.textContent='Saved ✓ The website is updated.'}).catch(function(){m.textContent='Could not save. Check your connection and login.'});
};

var OKIMG=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
$('idload').onclick=function(){
  var L=$('idlist');
  if(!DB.listIds||!DB.live){L.textContent='ID uploads appear here once Firebase is connected (see SETUP.md).';return}
  L.textContent='Loading...';
  DB.listIds().then(function(a){
    a=a.filter(function(x){return OKIMG.test(x.img||'')});
    if(!a.length){L.textContent='No ID uploads yet.';return}
    L.innerHTML='<div class="idg">'+a.map(function(x){return '<div class="idc"><img src="'+x.img+'" data-big="1" alt="Guest ID"><small>'+(x.at?x.at.toLocaleString('en-GB'):'')+'</small><small>Ref: '+esc(x.id)+'</small><div style="display:flex;gap:6px;flex-wrap:wrap"><a class="btn d" download="id-'+esc(x.id)+'.jpg" href="'+x.img+'">Download</a><button class="btn d" type="button" data-del="'+esc(x.id)+'">Delete</button></div></div>'}).join('')+'</div>';
  }).catch(function(){L.textContent='Could not load ID uploads. Make sure you are logged in and the rules from SETUP.md are published.'});
};
$('idlist').addEventListener('click',function(e){
  var t=e.target;
  if(t.dataset.big){$('lb').firstChild.src=t.src;$('lb').classList.add('on');return}
  if(t.dataset.del){
    if(t.dataset.arm){DB.deleteId(t.dataset.del).then(function(){toast('ID photo deleted.');$('idload').click()}).catch(function(){toast('Could not delete it.')});return}
    t.dataset.arm='1';t.textContent='Tap again to delete';setTimeout(function(){t.dataset.arm='';t.textContent='Delete'},3500);
  }
});

/* ---- guest reviews: owner can delete ---- */
$('rvadm').addEventListener('click',function(e){
  var t=e.target,id=t.dataset.rdel;if(!id)return;
  if(t.dataset.arm){DB.deleteReview(id).then(function(){toast('Review deleted.')}).catch(function(){toast('Could not delete the review.')});return}
  t.dataset.arm='1';t.textContent='Tap again to delete';setTimeout(function(){if(t.isConnected){t.dataset.arm='';t.textContent='Delete'}},3500);
});

/* ===== v18: owner dashboard ===== */
var ENQ=[],CT={},ALLRV=[],OWN=false,TAB='dash';
function $$(s){return document.querySelectorAll(s)}
function otab(t){TAB=t;$('otitle').textContent=document.querySelector('#onav [data-t='+t+'] span').textContent;$('oside').classList.remove('open');window.scrollTo(0,0);document.querySelector('.osave').hidden=!(t==='apt'||t==='cal');$$('#apn .op').forEach(function(p){p.hidden=p.dataset.p!==t});$$('#onav button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)});
  if(t==='dash'||t==='stats'||t==='vis')ostats()}
$('onav').addEventListener('click',function(e){var t=e.target.closest('button');if(t)otab(t.dataset.t)});
function card(n,l,s,c){return '<div class="oc '+c+'"><small>'+l+'</small><b>'+n+'</b><span>'+s+'</span></div>'}
var PN={home:'Home',apartment:'Apartments',services:'Services',facilities:'Facilities',rates:'Rates',availability:'Availability',gallery:'Gallery',reviews:'Reviews',book:'Booking form',contact:'Contact',unit:'Apartment details'};
function bars(o){var k=Object.keys(o).sort(function(a,b){return o[b]-o[a]}),m=o[k[0]]||1;return k.length?k.map(function(x){return '<div class="ob"><span>'+esc(x)+'</span><i><u style="width:'+Math.round(o[x]/m*100)+'%"></u></i><b>'+o[x]+'</b></div>'}).join(''):'<p>Nothing recorded yet.</p>'}
function ostats(){
  if(!OWN)return;var days=[];for(var i=0;i<14;i++){var d=new Date();d.setDate(d.getDate()-i);days.push(ds(d))}
  Promise.all([DB.stats(['total'].concat(days.map(function(d){return 'day_'+d}))),DB.live_count()]).then(function(r){
    var t=r[0][0],avail=AD?AD.units.filter(function(u){return u.available}).length:0,nw=ENQ.filter(function(x){return x.status==='new'}).length;
    var val=ENQ.filter(function(x){return x.status==='confirmed'}).reduce(function(s,x){return s+(+String(x.total).split('(')[0].replace(/[^0-9]/g,'')||0)},0);
    $('ocards').innerHTML=card(r[1],'Website visitors','Live now','c1')+card(t.v||0,'Total visits','All-time','c2')+card(ENQ.length,'Booking enquiries',nw+' new','c3')+card(avail,'Available apartments','Current','c4')+card('₦'+val.toLocaleString('en-NG'),'Confirmed booking value','Quoted totals, not payments','c5');
    var cols=days.map(function(d,i){return [d,r[0][i+1].v||0]}).reverse(),mx=Math.max.apply(null,cols.map(function(c){return c[1]}).concat(1));
    $('ochart').innerHTML=cols.map(function(c){return '<div title="'+c[0]+': '+c[1]+'"><em>'+(c[1]||'')+'</em><i style="height:'+Math.round(c[1]/mx*100)+'%"></i><small>'+c[0].slice(8)+'</small></div>'}).join('');
    var by={};(AD?AD.units:[]).forEach(function(u){by[u.name]=0});ENQ.forEach(function(x){var n=uname(x.unit)||'Not chosen';by[n]=(by[n]||0)+1});$('oapt').innerHTML=bars(by);
    var pg={};Object.keys(PN).forEach(function(k){if(t[k])pg[PN[k]]=t[k]});
    var dv={},de={};days.forEach(function(d,i){var v=r[0][i+1].v||0;if(v)dv[d]=v;var n=ENQ.filter(function(x){return ds(x.at)===d}).length;if(n)de[d]=n});
    $('opages').innerHTML=bars(pg);$('oenqd').innerHTML=bars(de);
    var vd=Object.keys(dv).map(function(d){return '<div class="bl2 gl"><span>'+d+'</span><b>'+dv[d]+' visit(s)</b></div>'}).join('');
    $('ovis').innerHTML=vd||'<p>No visits recorded yet.</p>';
  }).catch(function(){$('ocards').innerHTML='<p>Could not load figures. Publish the new rules from SETUP.md.</p>'});
}
function uname(id){var u=AD&&AD.units.filter(function(x){return x.id==id})[0];return u?u.name:id}
function wa(p){return String(p).replace(/\D/g,'')}
function enqRow(x){return '<div class="oe gl"><div><b>'+esc(x.name)+'</b> <em class="s-'+esc(x.status)+'">'+esc(x.status)+'</em><br><small>'+esc(uname(x.unit))+' · '+esc(x.from)+' → '+esc(x.to)+' · '+esc(x.guests)+' guest(s)<br>'+esc(x.total)+' · '+esc(x.purpose)+'<br>'+esc(x.phone)+' · '+esc(x.email)+(x.idRef?'<br>ID ref: '+esc(x.idRef):'')+'</small></div><div class="ox">'+
  (x.status!=='confirmed'?'<button class="btn" data-en="confirmed" data-id="'+esc(x.id)+'">Confirm and block dates</button>':'')+(x.status==='new'?'<button class="btn d" data-en="declined" data-id="'+esc(x.id)+'">Decline</button>':'')+'<a class="btn d" target="_blank" rel="noopener" href="https://wa.me/'+wa(x.phone)+'">WhatsApp</a><button class="btn d" data-en="" data-id="'+esc(x.id)+'">Delete</button></div></div>'}
function penq(){
  $('oenq').innerHTML=ENQ.length?ENQ.map(enqRow).join(''):'<p>No booking enquiries yet.</p>';
  $('orecent').innerHTML=ENQ.length?'<table><tr><th>Guest</th><th>Apartment</th><th>Stay</th><th>Total</th><th>Status</th></tr>'+ENQ.slice(0,5).map(function(x){return '<tr><td>'+esc(x.name)+'<br><small>'+esc(x.phone)+'</small></td><td>'+esc(uname(x.unit))+'</td><td>'+esc(x.from)+' → '+esc(x.to)+'</td><td>'+esc(String(x.total).split('(')[0])+'</td><td><em class="s-'+esc(x.status)+'">'+esc(x.status)+'</em></td></tr>'}).join('')+'</table>':'<p>No enquiries yet. New booking requests will show here.</p>';
  var c={};ENQ.forEach(function(x){var k=wa(x.phone);c[k]=c[k]||{x:x,n:0};c[k].n++});
  $('ocust').innerHTML=Object.keys(c).map(function(k){var x=c[k].x;return '<div class="bl2 gl"><span><b>'+esc(x.name)+'</b><br><small>'+esc(x.phone)+' · '+esc(x.email)+'<br>'+esc(x.address||'')+'</small></span><b>'+c[k].n+' enquiry(s)</b></div>'}).join('')||'<p>No customers yet.</p>';
}
$('oenq').addEventListener('click',function(e){
  var t=e.target,id=t.dataset.id;if(!id||!AD)return;var st=t.dataset.en,x=ENQ.filter(function(q){return q.id===id})[0];
  if(!st){if(!t.dataset.arm){t.dataset.arm=1;t.textContent='Tap again to delete';return}DB.setEnquiry(id,null).catch(function(){toast('Could not delete.')});return}
  if(st!=='confirmed'){DB.setEnquiry(id,st);return}
  if(!x.from||!x.to||!free(expand(AD),x.from,x.to)){toast('Those dates are already booked or blocked. Check the Availability tab.');return}
  t.disabled=true;var b={id:'b'+id,type:x.unit,from:x.from,to:x.to};AD.bookings.push(b);
  DB.save({blocked:AD.blocked,bookings:AD.bookings,units:AD.units}).then(function(){aview();toast('Confirmed. The dates are now blocked on the website.');return DB.setEnquiry(id,'confirmed')}).catch(function(){AD.bookings.splice(AD.bookings.indexOf(b),1);t.disabled=false;toast('Could not confirm. Try again.')});
});
/* reviews: approve or hide */
function renderRvAdmin(){
  var L=$('rvadm');if(!L)return;
  L.innerHTML=ALLRV.map(function(r){var on=DB.shown(r,CT);return '<div class="bl2 gl"><span><b style="color:#ffb400">'+stars(r.rating)+'</b> '+esc(r.name)+' <em class="s-'+(on?'confirmed':'new')+'">'+(on?'on website':'hidden')+'</em><br><small>'+esc(r.text)+'</small></span><span class="ox"><button class="btn d" type="button" data-ap="'+esc(r.id)+'" data-v="'+(on?0:1)+'">'+(on?'Hide':'Approve')+'</button><button class="btn d" type="button" data-rdel="'+esc(r.id)+'">Delete</button></span></div>'}).join('')||'<p>No guest reviews yet.</p>';
}
$('rvadm').addEventListener('click',function(e){var id=e.target.dataset.ap;if(!id)return;var v=e.target.dataset.v==='1';
  var drop=function(a){return (a||[]).filter(function(x){return x!==id})},ok=drop(CT.ok),hide=drop(CT.hide);(v?ok:hide).push(id);
  DB.saveContent({ok:ok,hide:hide}).catch(function(){toast('Could not update the review.')})});
/* website content */
var SLOTS=['Compound (main)','Living room','Bedroom','Kitchen','Dining','Wall art','Bedroom 2'];
$('oimgs').innerHTML=SLOTS.map(function(s,i){return '<label class="btn d">'+s+'<input type="file" accept="image/*" data-h="'+i+'" hidden></label>'}).join('');
$('oimgs').addEventListener('change',function(e){var i=e.target.dataset.h,f=e.target.files[0];if(i==null||!f)return;shrink(f,function(u){if(!u){toast('Try a different photo.');return}DB.setImg('home_'+i,u).then(function(){toast('Homepage photo updated.')}).catch(function(){toast('Could not upload.')})})});
$('orst').onclick=function(){Promise.all(SLOTS.map(function(s,i){return DB.setImg('home_'+i,null)})).then(function(){toast('Original photos restored.')})};
$('ocsave').onclick=function(){DB.saveContent({title:$('oct').value.trim(),banner:$('ocb').value.trim(),amen:$('oca').value.split('\n').map(function(x){return x.trim()}).filter(Boolean)}).then(function(){toast('Saved. The website is updated.')}).catch(function(){toast('Could not save.')})};
/* settings */
$('opwb').onclick=function(){var m=$('opwm'),a=$('opw1').value,b=$('opw2').value;
  if(!DB.live){m.textContent='Password changes work once Firebase is connected.';return}
  if(b.length<8){m.textContent='Use at least 8 characters.';return}
  var u=DB.auth.currentUser;u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,a)).then(function(){return u.updatePassword(b)}).then(function(){m.textContent='Password changed.';$('opw1').value=$('opw2').value=''}).catch(function(){m.textContent='Could not change it. Check your current password.'})};
function ostart(){
  if(OWN)return;OWN=true;otab('dash');
  if(DB.live)$('owho').textContent='Signed in as '+DB.auth.currentUser.email;
  DB.watchEnquiries(function(a){ENQ=a;penq();ostats()},function(){$('oenq').innerHTML='<p>Publish the new rules from SETUP.md to see enquiries.</p>'});
  DB.allReviews(function(a){ALLRV=a;renderRvAdmin()});
  DB.watchContent(function(c){CT=c;renderRvAdmin();if(document.activeElement.id.indexOf('oc')!==0){$('oct').value=c.title||'';$('ocb').value=c.banner||'';$('oca').value=(c.amen||FAC.map(function(x){return x[1]})).join('\n')}});
  setInterval(function(){if(location.hash==='#admin'&&(TAB==='dash'||TAB==='vis'))ostats()},60000);
}
var _aview=aview;aview=function(){_aview();ostart();penq();ostats()};
if($('apn').style.display==='block'&&AD)aview();

/* ===== public side: apply content, count visits ===== */
var H1=document.querySelector('#home h1'),H1D=H1?H1.innerHTML:'',FACD=$('fg').innerHTML;
DB.watchContent(function(c){
  if(H1){if(c.title)H1.textContent=c.title;else H1.innerHTML=H1D}
  var b=$('obanner');b.textContent=c.banner||'';b.hidden=!c.banner;
  $('fg').innerHTML=c.amen&&c.amen.length?c.amen.map(function(a){var f=FAC.filter(function(x){return x[1]===a})[0];return '<div class="gl fc hov"><i>'+(f?f[0]:'✓')+'</i><h3>'+esc(a)+'</h3></div>'}).join(''):FACD;
});
[].forEach.call($$('.dsp img'),function(im,i){var d=im.getAttribute('src');DB.watchImg('home_'+i,function(u){im.src=u||d})});
(function(){
  var sid;try{sid=sessionStorage.getItem('cn_sid')}catch(e){}
  var first=!sid;sid=sid||'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{sessionStorage.setItem('cn_sid',sid)}catch(e){}
  function mine(){return location.hash==='#admin'||(DB.live&&DB.auth.currentUser)}
  function hit(){if(mine())return;var p=(location.hash.slice(1)||'home').split('-')[0];if(!PN[p])p='home';DB.hit(p,first);first=false;DB.ping(sid)}
  setTimeout(hit,1500);window.addEventListener('hashchange',hit);
  setInterval(function(){if(!mine()&&!document.hidden)DB.ping(sid)},60000);
})();

$('omenu').onclick=function(e){e.stopPropagation();$('oside').classList.toggle('open')};
document.addEventListener('click',function(e){if(!e.target.closest('#oside'))$('oside').classList.remove('open')});
$('onew').onclick=function(){otab('apt');$('aadd').click()};
window.addEventListener('hashchange',function(){document.body.classList.toggle('adm',location.hash==='#admin'&&$('apn').style.display==='block')});
