/* Owner panel (route #admin). Live mode: Firebase login. Demo mode: password "citynest", saves in this browser only. */
var AD=null,ACAL=null;
function ashow(on){$('an').style.display=on?'none':'block';$('apn').style.display=on?'block':'none'}
function ucur(u){return AD.img[u.id]!==undefined?(AD.img[u.id]||UIMG[u.id]):(IMGOV[u.id]||UIMG[u.id])}
function arows(){
  $('arows').innerHTML=AD.units.map(function(u,i){
    var ov=AD.img[u.id]!==undefined?AD.img[u.id]:IMGOV[u.id],armed=(AD.arm===i);
    return '<div class="ar"><div class="th"><img src="'+esc(ucur(u))+'" alt=""></div><input data-i="'+i+'" data-k="name" value="'+esc(u.name)+'" placeholder="Apartment name" aria-label="Apartment name"><input type="number" min="0" step="1000" data-i="'+i+'" data-k="price" value="'+esc(u.price)+'" placeholder="Price per night" aria-label="Price per night"><select data-i="'+i+'" data-k="rooms" aria-label="Bedrooms"><option value="1"'+(u.rooms==1?' selected':'')+'>1 bedroom</option><option value="2"'+(u.rooms==2?' selected':'')+'>2 bedrooms</option><option value="3"'+(u.rooms>=3?' selected':'')+'>3 bedrooms</option></select><input class="full" data-i="'+i+'" data-k="desc" value="'+esc(u.desc||'')+'" placeholder="Short description (optional)" aria-label="Description"><label class="full" style="font-size:.85rem;position:relative"><input type="checkbox" data-i="'+i+'" data-k="available" style="width:auto"'+(u.available?' checked':'')+'> Available for booking</label><div class="up"><label class="btn d">Change photo<input type="file" accept="image/*" data-up="'+i+'" hidden></label>'+(ov?'<button type="button" class="btn d" data-rs="'+i+'">Use original photo</button>':'')+'<button type="button" class="btn d" data-rm="'+i+'">'+(armed?'Tap again to remove':'Remove')+'</button></div></div>';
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
  }).join(''):'<p style="color:var(--mu);margin:0">No bookings added yet.</p>';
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
$('arows').addEventListener('input',function(e){var t=e.target,i=t.dataset.i;if(i==null)return;var k=t.dataset.k;AD.units[i][k]=t.type==='checkbox'?t.checked:((k==='price'||k==='rooms')?(+t.value||0):t.value)});
$('asave').onclick=function(){
  var m=$('amsg');m.textContent='Saving...';
  AD.units.forEach(function(u){u.name=(u.name||'').trim()||'Apartment'});DB.save({blocked:AD.blocked.slice().sort(),bookings:AD.bookings,units:AD.units}).then(function(){return Promise.all(AD.gone.map(function(id){return DB.setImg(id,null).then(function(){delete IMGOV[id]})}))}).then(function(){return Promise.all(Object.keys(AD.img).map(function(id){return DB.setImg(id,AD.img[id]).then(function(){if(AD.img[id])IMGOV[id]=AD.img[id];else delete IMGOV[id]})}))}).then(function(){AD.img={};AD.gone=[];AD.units.sort(function(x,y){return (y.price||0)-(x.price||0)});AV.units=JSON.parse(JSON.stringify(AD.units));units();arows();m.textContent='Saved ✓ The website is updated.'}).catch(function(){m.textContent='Could not save. Check your connection and login.'});
};

$('idload').onclick=function(){
  var L=$('idlist');
  if(!DB.storage){L.textContent='ID uploads appear here once Firebase Storage is connected (see SETUP.md).';return}
  L.textContent='Loading...';
  DB.storage.ref('ids').listAll().then(function(r){
    if(!r.items.length){L.textContent='No ID uploads yet.';return}
    return Promise.all(r.items.map(function(it){return it.getDownloadURL().then(function(u){return {n:it.name,u:u}})})).then(function(arr){
      arr.sort(function(x,y){return x.n<y.n?1:-1});
      L.innerHTML=arr.map(function(x){var t=new Date(+x.n.split('_')[0]);return '<a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.n)+' <small style="color:var(--mu)">('+t.toLocaleString('en-GB')+')</small></a>'}).join('');
    });
  }).catch(function(){L.textContent='Could not load ID uploads. Make sure you are logged in and the Storage rules from SETUP.md are published.'});
};
