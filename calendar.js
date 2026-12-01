var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function p2(n){return n<10?'0'+n:''+n}
function ds(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function parse(s){return new Date(s+'T12:00:00')}
function free(bk,a,b){var d=parse(a),e=parse(b);while(d<e){if(bk[ds(d)])return false;d.setDate(d.getDate()+1)}return true}
function Cal(el,o){
  var n=new Date(),S={y:n.getFullYear(),m:n.getMonth()},self={};
  self.render=function(){
    var bk=o.bk(),sl=o.sel(),t=ds(n),first=new Date(S.y,S.m,1).getDay(),days=new Date(S.y,S.m+1,0).getDate();
    var h='<div class="ch"><button type="button" data-d="-1" aria-label="Previous month">‹</button><b>'+MN[S.m]+' '+S.y+'</b><button type="button" data-d="1" aria-label="Next month">›</button></div><div class="cg">';
    'SMTWTFS'.split('').forEach(function(x){h+='<span class="dw">'+x+'</span>'});
    for(var i=0;i<first;i++)h+='<span></span>';
    for(var k=1;k<=days;k++){
      var s=S.y+'-'+p2(S.m+1)+'-'+p2(k),c='cd',past=!o.admin&&s<t;
      if(bk[s])c+=' bk';
      if(past)c+=' ps';
      if(sl.a&&s>=sl.a&&s<=(sl.b||sl.a))c+=' sel';
      h+='<button type="button" class="'+c+'" data-s="'+s+'"'+(past?' disabled':'')+'>'+k+'</button>';
    }
    el.innerHTML=h+'</div>';
  };
  el.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.d){S.m+=+b.dataset.d;if(S.m<0){S.m=11;S.y--}if(S.m>11){S.m=0;S.y++}self.render()}
    else if(b.dataset.s&&!b.disabled)o.pick(b.dataset.s);
  });
  self.render();return self;
}
function expand(d){
  var m={};
  (d.blocked||[]).forEach(function(x){m[x]=1});
  (d.bookings||[]).forEach(function(b){var x=parse(b.from),e=parse(b.to);while(x<e){m[ds(x)]=1;x.setDate(x.getDate()+1)}});
  return m;
}
function money(n){return '₦'+Number(n||0).toLocaleString('en-NG')}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
