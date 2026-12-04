/* ELORA compatibility and safety net. Loads before app.js.
   1) Network and image requests that hang forever give up after 8 seconds, so the page can fall
      back to products.csv and the built-in photos instead of staying blank.
   2) If the shop still has not drawn anything after 12 seconds, a small box shows the reason and
      the browser version, so a screenshot from the phone says what went wrong.
   Normal loads never see the box. */
(function(){
  var lastErr='';
  try{
    var wf=window.fetch;
    if(typeof wf==='function'){
      window.fetch=function(u,o){
        return new Promise(function(res,rej){
          var done=false;
          var t=setTimeout(function(){if(!done){done=true;rej(new Error('timeout '+u))}},8000);
          wf.call(window,u,o).then(function(r){if(!done){done=true;clearTimeout(t);res(r)}},function(e){if(!done){done=true;clearTimeout(t);rej(e)}});
        });
      };
    }
  }catch(e){lastErr='fetch shim: '+e}
  try{
    var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
    if(d&&d.set&&d.get){
      Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:d.enumerable,get:d.get,set:function(v){
        var im=this;d.set.call(im,v);
        setTimeout(function(){if(im.onerror&&!im.complete){try{im.onerror()}catch(e){}}},8000);
      }});
    }
  }catch(e){lastErr='image shim: '+e}
  function note(msg){
    try{
      var n=document.getElementById('elora-note');
      if(!n){n=document.createElement('div');n.id='elora-note';
        n.style.cssText='margin:70px 12px 12px;padding:10px;border:1px solid #ef9bbc;border-radius:8px;background:#fff7f9;color:#3f080d;font:12px/1.4 sans-serif;word-break:break-word';
        document.body.insertBefore(n,document.body.firstChild)}
      n.textContent=msg;
    }catch(e){}
  }
  window.addEventListener('error',function(e){lastErr=String(e&&e.message||'error')+' @'+String(e&&e.filename||'').split('/').pop()+':'+(e&&e.lineno||'');if(document.readyState!=='loading')note('ELORA error: '+lastErr)});
  window.addEventListener('unhandledrejection',function(e){lastErr='promise: '+String(e&&e.reason&&e.reason.message||e&&e.reason||'');});
  setTimeout(function(){
    try{
      var ap=document.getElementById('app');
      if(ap&&ap.innerHTML&&ap.innerHTML.length>200)return;
      note('ELORA '+(window.ELORA_BUILD||'')+' did not start on this phone. '+(lastErr?('Reason: '+lastErr):'No error reported.')+' Browser: '+navigator.userAgent);
    }catch(e){}
  },12000);
})();
