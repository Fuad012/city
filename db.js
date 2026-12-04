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
  var st=(live&&firebase.storage)?firebase.storage():null;
  function uploadId(blob,ext){
    if(!st)return Promise.resolve(null);
    var name=Date.now()+'_'+Math.random().toString(36).slice(2,8)+'.'+(ext||'jpg');
    return st.ref('ids/'+name).put(blob).then(function(){return name});
  }
  return {live:live,load:load,save:save,auth:auth,def:def,watchImg:watchImg,setImg:setImg,storage:st,uploadId:uploadId};
})();
