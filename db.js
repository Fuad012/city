var DB=(function(){
  var cfg=window.CN_FIREBASE,key='cn_avail_demo2',fs=null,auth=null;
  var live=!!(cfg&&cfg.apiKey&&typeof firebase!=='undefined');
  var def={blocked:[],bookings:[],units:[
    {id:'3br',name:'3 Bedroom Apartment',price:180000,available:true,rooms:3},
    {id:'2br',name:'2 Bedroom Apartment',price:140000,available:true,rooms:2},
    {id:'1br',name:'1 Bedroom Apartment',price:120000,available:true,rooms:1},
    {id:'studio',name:'Studio Apartment',price:60000,available:true,rooms:1}]};
  if(live){firebase.initializeApp(cfg);fs=firebase.firestore();auth=firebase.auth()}
  function load(){
    if(live)return fs.doc('site/availability').get().then(function(d){return d.exists?d.data():def}).catch(function(){return def});
    try{return Promise.resolve(JSON.parse(localStorage.getItem(key))||def)}catch(e){return Promise.resolve(def)}
  }
  function save(d){
    if(live)return fs.doc('site/availability').set(d);
    try{localStorage.setItem(key,JSON.stringify(d))}catch(e){}
    return Promise.resolve();
  }
  function watchImg(id,cb){
    if(live){fs.doc('site/img_'+id).onSnapshot(function(s){cb(s.exists?s.data().img:null)},function(){cb(null)});return}
    try{cb(localStorage.getItem('cn_img_'+id))}catch(e){cb(null)}
  }
  function setImg(id,uri){
    if(live)return uri?fs.doc('site/img_'+id).set({img:uri}):fs.doc('site/img_'+id).delete();
    try{if(uri)localStorage.setItem('cn_img_'+id,uri);else localStorage.removeItem('cn_img_'+id)}catch(e){return Promise.reject(e)}
    return Promise.resolve();
  }
  function uploadId(uri){
    if(!live||!uri)return Promise.resolve(null);
    return fs.collection('ids').add({img:uri,at:firebase.firestore.FieldValue.serverTimestamp()}).then(function(r){return r.id});
  }
  function listIds(){
    if(!live)return Promise.resolve(null);
    return fs.collection('ids').orderBy('at','desc').limit(60).get().then(function(s){return s.docs.map(function(x){var v=x.data();return {id:x.id,img:v.img,at:(v.at&&v.at.toDate)?v.at.toDate():null}})});
  }
  function deleteId(id){return live?fs.collection('ids').doc(id).delete():Promise.resolve()}
  /* ---- guest reviews (collection "reviews") ---- */
  var rvCbs=[];
  function rvLocal(){try{return JSON.parse(localStorage.getItem('cn_reviews')||'[]').map(function(r){r.at=new Date(r.at);return r})}catch(e){return []}}
  function rvNotify(){var a=rvLocal();rvCbs.forEach(function(f){f(a)})}
  function watchReviews(cb){
    if(live){fs.collection('reviews').orderBy('at','desc').limit(100).onSnapshot(function(s){cb(s.docs.map(function(x){var v=x.data();return {id:x.id,name:v.name,rating:v.rating,text:v.text,at:(v.at&&v.at.toDate)?v.at.toDate():new Date()}}))},function(){cb([])});return}
    rvCbs.push(cb);cb(rvLocal());
  }
  function addReview(r){
    if(live)return fs.collection('reviews').add({name:r.name,rating:r.rating,text:r.text,at:firebase.firestore.FieldValue.serverTimestamp()});
    try{var a=JSON.parse(localStorage.getItem('cn_reviews')||'[]');a.unshift({id:'l'+Date.now(),name:r.name,rating:r.rating,text:r.text,at:new Date().toISOString()});localStorage.setItem('cn_reviews',JSON.stringify(a))}catch(e){return Promise.reject(e)}
    rvNotify();return Promise.resolve();
  }
  function deleteReview(id){
    if(live)return fs.collection('reviews').doc(id).delete();
    try{var a=JSON.parse(localStorage.getItem('cn_reviews')||'[]').filter(function(x){return x.id!==id});localStorage.setItem('cn_reviews',JSON.stringify(a))}catch(e){return Promise.reject(e)}
    rvNotify();return Promise.resolve();
  }
  return {live:live,load:load,save:save,auth:auth,def:def,watchImg:watchImg,setImg:setImg,uploadId:uploadId,listIds:listIds,deleteId:deleteId,watchReviews:watchReviews,addReview:addReview,deleteReview:deleteReview};
})();

/* ---- v18: enquiries, visits, live count, website content, review approval ---- */
(function(){
  var fs=DB.live?firebase.firestore():null,now=function(){return firebase.firestore.FieldValue.serverTimestamp()},subs={};
  function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
  function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}(subs[k]||[]).forEach(function(f){f()});return Promise.resolve()}
  function local(k,f){(subs[k]=subs[k]||[]).push(f);f()}
  function rows(s){return s.docs.map(function(x){var v=x.data();v.id=x.id;v.at=v.at&&v.at.toDate?v.at.toDate():new Date();return v})}
  DB.addEnquiry=function(e){if(fs){e.at=now();e.status='new';return fs.collection('enquiries').add(e)}var a=get('cn_enq',[]);e.id='e'+Date.now();e.at=new Date().toISOString();e.status='new';a.unshift(e);return put('cn_enq',a)};
  DB.watchEnquiries=function(cb,err){if(fs)return fs.collection('enquiries').orderBy('at','desc').limit(500).onSnapshot(function(s){cb(rows(s))},err);local('cn_enq',function(){cb(get('cn_enq',[]).map(function(x){x.at=new Date(x.at);return x}))})};
  DB.setEnquiry=function(id,st){if(fs){var r=fs.collection('enquiries').doc(id);return st?r.update({status:st}):r.delete()}var a=get('cn_enq',[]);a=st?a.map(function(x){if(x.id===id)x.status=st;return x}):a.filter(function(x){return x.id!==id});return put('cn_enq',a)};
  DB.today=function(){return ds(new Date())};
  DB.hit=function(page,visit){var ids=['total','day_'+DB.today()];
    if(fs){var u={};u[page]=firebase.firestore.FieldValue.increment(1);if(visit)u.v=firebase.firestore.FieldValue.increment(1);ids.forEach(function(i){fs.doc('stats/'+i).set(u,{merge:true}).catch(function(){})});return}
    var s=get('cn_stats',{});ids.forEach(function(i){var d=s[i]=s[i]||{};d[page]=(d[page]||0)+1;if(visit)d.v=(d.v||0)+1});put('cn_stats',s)};
  DB.stats=function(ids){if(fs)return Promise.all(ids.map(function(i){return fs.doc('stats/'+i).get().then(function(d){return d.data()||{}})}));var s=get('cn_stats',{});return Promise.resolve(ids.map(function(i){return s[i]||{}}))};
  DB.ping=function(sid){if(fs)fs.doc('presence/'+sid).set({at:now()}).catch(function(){})};
  DB.live_count=function(){if(!fs)return Promise.resolve(1);return fs.collection('presence').where('at','>',new Date(Date.now()-150000)).get().then(function(s){return s.size})};
  DB.watchContent=function(cb){if(fs)return fs.doc('site/content').onSnapshot(function(d){cb(d.data()||{})},function(){cb({})});local('cn_content',function(){cb(get('cn_content',{}))})};
  DB.saveContent=function(o){if(fs)return fs.doc('site/content').set(o,{merge:true});var c=get('cn_content',{});for(var k in o)c[k]=o[k];return put('cn_content',c)};
  /* reviews posted from 27 Dec 2026 wait for the owner's approval */
  var CUT=new Date('2026-12-27T00:00:00+01:00');
  DB.shown=function(r,c){return (c.hide||[]).indexOf(r.id)<0&&((c.ok||[]).indexOf(r.id)>-1||r.at<CUT)};
  DB.allReviews=DB.watchReviews;
  DB.watchReviews=function(cb){var a=[],c={};function out(){cb(a.filter(function(r){return DB.shown(r,c)}))}DB.allReviews(function(x){a=x;out()});DB.watchContent(function(x){c=x;out()})};
})();
