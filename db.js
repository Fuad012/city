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
