/* ===== Client Registration & Booking form ===== */
/* Answers are sent to the City Nest Google Form once every "entry.xxxxxxxxx" code below is filled in
   (see SETUP.md, step "Connect the booking form"). Until then the form falls back to WhatsApp. */
var GFORM={
  action:'https://docs.google.com/forms/d/e/1FAIpQLSeOWuhjsK1VTJSLRGnOXbQmNr0lpu3lsnki-cDJ0xmkJp4sKg/formResponse',
  pageHistory:'0,1',   // sections the guest passes through in the Google Form (intro page, questions page)
  e:{name:'',phone:'',email:'',address:'',guests:'',checkin:'',checkout:'',duration:'',idtype:'',idnum:'',payment:'',mode:'',deposit:'',confirm:'',date:'',purpose:''}  /* purpose is optional: add a 'Purpose of Stay' question to the Google Form and paste its entry code here */
};
function gReady(){return Object.keys(GFORM.e).every(function(k){return k==='purpose'||!!GFORM.e[k]})}
var CODES=[['Nigeria','+234'],['Ghana','+233'],['United Kingdom','+44'],['United States / Canada','+1'],['South Africa','+27'],['Kenya','+254'],['Cameroon','+237'],['Benin','+229'],['Togo','+228'],['Senegal','+221'],['Côte d’Ivoire','+225'],['Ethiopia','+251'],['Egypt','+20'],['United Arab Emirates','+971'],['Saudi Arabia','+966'],['Qatar','+974'],['Turkey','+90'],['India','+91'],['China','+86'],['Germany','+49'],['France','+33'],['Italy','+39'],['Spain','+34'],['Netherlands','+31'],['Ireland','+353'],['Brazil','+55'],['Australia','+61']];
$('cc').innerHTML=CODES.map(function(c){return '<option value="'+c[1]+'">'+c[0]+' ('+c[1]+')</option>'}).join('');
var BS={a:null,b:null};
var BCAL=Cal($('bcal'),{bk:function(){return AV.booked},sel:function(){return BS},pick:bpick});
function fmt(s){return s?parse(s).toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'}):''}
function bpick(s){
  if(AV.booked[s])return;
  if(!BS.a||BS.b||s<=BS.a){BS={a:s,b:null}}
  else if(free(AV.booked,BS.a,s)){BS.b=s}
  else{toast('Some of those nights are already booked. Please choose different dates.');BS={a:s,b:null}}
  bupdate();
}
function bupdate(){
  $('a').value=fmt(BS.a);$('b').value=fmt(BS.b);
  $('dur').value=BS.b?nts(BS.a,BS.b)+' night(s)':'';
  bfTotal();BCAL.render();if(BS.b)clr('dates');
}
function bfSet(a,b,uid){BS={a:a,b:b};if(uid&&unit(uid))$('u').value=uid;bupdate()}
function bfTotal(){
  if(!BS||!$('pay'))return;
  setDep();
  var u=unit($('u').value);
  if(u&&u.price&&BS.a&&BS.b){var n=nts(BS.a,BS.b);$('pay').value=money(n*u.price);$('paynote').textContent=u.name+' × '+n+' night(s) at '+money(u.price)+' per night'}
  else{$('pay').value='';$('paynote').textContent='Choose your dates to see the total.'}
}
$('dt').value=ds(new Date());
document.querySelectorAll('input[name=pur]').forEach(function(r){r.onchange=function(){$('puro').style.display=(this.value==='Others')?'block':'none';clr('pur')}});
$('puro').addEventListener('input',function(){clr('pur')});
document.querySelectorAll('input[name=idt]').forEach(function(r){r.onchange=function(){$('ido').style.display=(this.value==='Other')?'block':'none';clr('idt')}});
/* ---- validation ---- */
function rv(n){var r=document.querySelector('input[name='+n+']:checked');return r?r.value:''}
function V(i){return ($(i).value||'').trim()}
function clr(k){var f=$('fl_'+k);if(f){f.classList.remove('bad');$('er_'+k).textContent=''}}
function bad(E,k,m){E[k]=m}
function validate(){
  var E={},ph=V('p').replace(/\D/g,'');
  if(!V('n'))bad(E,'n','Please enter your full name.');
  if(!ph)bad(E,'p','Please enter your phone number.');
  else if((ph.charAt(0)==='0'?ph.length<11:ph.length<10))bad(E,'p','Phone number is too short. It must be at least 11 digits.');
  if(!V('bem'))bad(E,'em','Please enter your email address.');
  else if(!/^[^\s@]+@[^\s@]+\.com$/i.test(V('bem')))bad(E,'em','Email must be valid and end with .com');
  if(!V('addr'))bad(E,'addr','Please enter your residential address.');
  if(!(+V('g')>=1))bad(E,'g','Please enter the number of guests.');
  if(!BS.a||!BS.b)bad(E,'dates','Please choose your check-in and check-out dates on the calendar.');
  var t=rv('idt');
  if(!t)bad(E,'idt','Please select the type of ID provided.');
  else if(t==='Other'&&!V('ido'))bad(E,'idt','Please type the kind of ID you are providing.');
  if(!V('idn'))bad(E,'idn','Please enter your ID number.');
  var f=$('idf').files[0];
  if(!f)bad(E,'idf','Please upload a clear photo of your ID.');
  else if(!/^image\//.test(f.type))bad(E,'idf','Please upload a photo of your ID (JPG or PNG).');
  else if(f.size>15*1024*1024)bad(E,'idf','That photo is larger than 15 MB.');
  var pu=rv('pur');
  if(!pu)bad(E,'pur','Please select the purpose of your stay.');
  else if(pu==='Others'&&!V('puro'))bad(E,'pur','Please tell us the purpose of your stay.');
  if(!V('pay'))bad(E,'pay','Payment information (total amount) is required.');
  if(!rv('pm'))bad(E,'pm','Please select a mode of payment.');
  if(!V('dep'))bad(E,'dep','Please enter the security deposit.');
  if(!rv('cf'))bad(E,'cf','Please answer this question.');
  else if(rv('cf')==='No')bad(E,'cf','You must confirm and agree to the House Rules to submit.');
  if(!V('dt'))bad(E,'dt','Please select the date.');
  return E;
}
['n','p','bem','addr','g','idn','pay','dep','dt'].forEach(function(i){var k=i==='bem'?'em':i;$(i).addEventListener('input',function(){clr(k)})});
document.querySelectorAll('input[name=pm],input[name=cf]').forEach(function(r){r.onchange=function(){clr(r.name)}});
/* ---- submit ---- */
function show(t,p,btns){
  $('okt').textContent=t;$('okp').textContent=p;$('okb').innerHTML='';
  btns.forEach(function(b){var e=document.createElement(b.href?'a':'button');e.className='btn'+(b.d?' d':'');e.textContent=b.t;if(b.href){e.href=b.href;e.target='_blank'}else e.onclick=b.fn;$('okb').appendChild(e)});
  $('ok').classList.add('on');
}
function closeOk(){$('ok').classList.remove('on')}
$('ok').addEventListener('click',function(e){if(e.target===this)closeOk()});
$('idf').onchange=function(){clr('idf')};
function prep(f){
  /* shrink the ID photo to a small JPEG (under ~650 KB) so it fits in one database record */
  return new Promise(function(res){
    var r=new FileReader();
    r.onload=function(){var im=new Image();im.onload=function(){
      var m=1600,q=.8,u='';
      for(var t=0;t<8;t++){
        var k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');
        c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
        c.getContext('2d').drawImage(im,0,0,c.width,c.height);u=c.toDataURL('image/jpeg',q);
        if(u.length<650000)break;
        if(q>.5)q=Math.max(.5,q-.1);else m=Math.round(m*.8);
      }
      res(u.length<760000?u:null)};
      im.onerror=function(){res(null)};im.src=r.result};
    r.onerror=function(){res(null)};r.readAsDataURL(f);
  });
}
$('f').addEventListener('submit',function(e){
  e.preventDefault();
  setDep();
  var E=validate(),first=null;
  ['n','p','em','addr','g','dates','idt','idn','idf','pur','pay','pm','dep','cf','dt'].forEach(function(k){
    var f=$('fl_'+k);if(!f)return;
    if(E[k]){f.classList.add('bad');$('er_'+k).textContent=E[k];if(!first)first=f}else clr(k)
  });
  if(first){toast('Please complete the highlighted fields before submitting.');first.scrollIntoView({behavior:'smooth',block:'center'});return}
  go();
});
function go(){
  var btn=$('bsub');btn.disabled=true;btn.textContent='Submitting...';
  var ph=V('p').replace(/\D/g,'').replace(/^0/,''),u=unit($('u').value);
  var idt=rv('idt'),phone=$('cc').value+ph;
  prep($('idf').files[0]).then(function(uri){return (DB.uploadId&&uri?DB.uploadId(uri):Promise.resolve(null)).catch(function(err){console.warn('ID upload failed',err);return null})}).then(function(ref){
    var purTxt=(rv('pur')==='Others')?('Others: '+V('puro')):rv('pur');
    var D={name:V('n'),phone:phone,email:V('bem'),address:V('addr'),guests:V('g'),duration:V('dur'),
      idtype:idt,idnum:V('idn')+(ref?'  [ID photo ref: '+ref+']':''),
      payment:V('pay')+(u?' ('+u.name+', '+V('dur')+(GFORM.e.purpose?'':', Purpose: '+purTxt)+')':''),mode:rv('pm'),deposit:V('dep'),confirm:rv('cf'),purpose:purTxt};
    if(DB.addEnquiry)DB.addEnquiry({name:V('n').slice(0,80),phone:phone,email:V('bem').slice(0,100),address:V('addr').slice(0,200),unit:u?u.id:'',from:BS.a,to:BS.b,guests:V('g').slice(0,4),total:V('pay').slice(0,30),purpose:purTxt.slice(0,100),idRef:ref||''}).catch(function(err){console.warn('Enquiry not saved',err)});
    var done=function(sent){
      btn.disabled=false;btn.textContent='Submit Booking';
      if(sent){
        show('Submitted successfully','Thank you, '+D.name.split(' ')[0]+'! Your booking registration was received. We will confirm with you shortly on '+phone+'.',
          [{t:'Close',fn:closeOk}].concat(ref?[]:[{t:'Send my ID on WhatsApp',href:'https://wa.me/2349067870343?text='+encodeURIComponent('Hello City Nest, I have submitted my booking ('+D.name+'). Here is a clear photo of my ID.'),d:true}]));
        resetForm();
      }else{
        var m='Hello City Nest, I would like to book.\nName: '+D.name+'\nPhone: '+phone+'\nEmail: '+D.email+'\nApartment: '+(u?u.name:'-')+'\nCheck-in: '+fmt(BS.a)+'\nCheck-out: '+fmt(BS.b)+'\nGuests: '+D.guests+'\nPurpose of stay: '+D.purpose+'\nTotal: '+D.payment+'\nPayment: '+D.mode;
        show('Almost done!','Your details are ready. Tap the button below and press Send in WhatsApp to complete your booking. Please also send a clear photo of your ID there.',
          [{t:'Complete on WhatsApp',href:'https://wa.me/2349067870343?text='+encodeURIComponent(m)},{t:'Close',fn:closeOk,d:true}]);
      }
    };
    if(!gReady()){done(false);return}
    var P=new URLSearchParams(),e=GFORM.e;
    function put(k,v){P.append(e[k],v)}
    ['name','phone','email','address','guests','duration','idnum','payment','mode','deposit','confirm'].forEach(function(k){put(k,D[k])});
    if(e.purpose)put('purpose',D.purpose);
    if(idt==='Other'){put('idtype','__other_option__');P.append(e.idtype+'.other_option_response',V('ido'))}else put('idtype',idt);
    function pd(k,iso){var p=iso.split('-');P.append(e[k]+'_year',p[0]);P.append(e[k]+'_month',+p[1]);P.append(e[k]+'_day',+p[2])}
    pd('checkin',BS.a);pd('checkout',BS.b);pd('date',V('dt'));
    if(GFORM.pageHistory)P.append('pageHistory',GFORM.pageHistory);
    P.append('fvv','1');
    fetch(GFORM.action,{method:'POST',mode:'no-cors',body:P}).then(function(){done(true)}).catch(function(){
      btn.disabled=false;btn.textContent='Submit Booking';toast('Could not submit. Please check your connection and try again.')});
  });
}
/* the deposit always follows the chosen apartment; guests cannot edit it */
function setDep(x){var v=money(ucaution(x||unit($('u').value)));$('dep').value=v;var n=$('fl_dep').querySelector('small');n.textContent='Refundable caution fee: '+v+'. Set by City Nest.'}
function resetForm(){
  $('f').reset();BS={a:null,b:null};bupdate();$('dt').value=ds(new Date());setDep();$('ido').style.display='none';$('puro').style.display='none';
}
