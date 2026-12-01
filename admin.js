/* Owner panel (route #admin). Live mode: Firebase login. Demo mode: password "citynest", saves in this browser only. */
var AD=null,ACAL=null;
function ashow(on){$('an').style.display=on?'none':'block';$('apn').style.display=on?'block':'none'}
function arows(){
  $('arows').innerHTML=AD.units.map(function(u,i){
    return '<div class="ar"><b style="position:relative">'+esc(u.name)+'</b><input type="number" min="0" step="1000" data-i="'+i+'" data-k="price" value="'+esc(u.price)+'" aria-label="Price per night"><label style="font-size:.85rem;position:relative"><input type="checkbox" data-i="'+i+'" data-k="available" style="width:auto"'+(u.available?' checked':'')+'> Available</label></div>';
  }).join('');
  $('bu').innerHTML=AD.units.map(function(u){return '<option value="'+esc(u.id)+'">'+esc(u.name)+'</option>'}).join('');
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
    AD={blocked:(d.blocked||[]).slice(),bookings:JSON.parse(JSON.stringify(d.bookings||[])),units:JSON.parse(JSON.stringify((d.units&&d.units.length)?d.units:DB.def.units))};
    if(!ACAL)ACAL=Cal($('acal'),{admin:true,bk:function(){return expand(AD)},sel:function(){return {}},pick:function(s){
      var inb=AD.bookings.some(function(b){return s>=b.from&&s<b.to});
      if(inb){alert('This night belongs to a booking. Remove the booking below to free it.');return}
      var i=AD.blocked.indexOf(s);if(i>-1)AD.blocked.splice(i,1);else AD.blocked.push(s);ACAL.render();
    }});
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
  if(!f||!t||t<=f){alert('Choose a check-in date and a later check-out date.');return}
  AD.bookings.push({id:'b'+Date.now(),type:$('bu').value,from:f,to:t});aview();
};
$('bls').addEventListener('click',function(e){var i=e.target.dataset.bx;if(i==null)return;AD.bookings.splice(+i,1);aview()});
$('arows').addEventListener('input',function(e){var t=e.target,i=t.dataset.i;if(i==null)return;AD.units[i][t.dataset.k]=t.type==='checkbox'?t.checked:(+t.value||0)});
$('asave').onclick=function(){
  var m=$('amsg');m.textContent='Saving...';
  DB.save({blocked:AD.blocked.slice().sort(),bookings:AD.bookings,units:AD.units}).then(function(){m.textContent='Saved ✓ The website is updated.'}).catch(function(){m.textContent='Could not save. Check your connection and login.'});
};
