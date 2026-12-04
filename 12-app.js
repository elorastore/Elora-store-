(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var A=$('app'),D=window.STORE||{};
var GROWS=[],RVROWS=[];var S={},P=[],BN=[],OF=[],GV=[],GA=[],cart=[],slideT=null,AC=null,SOUND=true;
try{SOUND=localStorage.getItem('elora_snd')!=='0'}catch(e){}
try{cart=JSON.parse(localStorage.getItem('cart')||'[]')||[]}catch(e){cart=[]}
var DEF={name:'ELORA',tagline:'Made to Glow',whatsapp:'',instagram:'',currency:'EGP',accent:'#623434',
 shipNote:'Shipping fee is confirmed when your order is placed, paid on delivery',offersTitle:'Limited time offers',offersBadge:'Limited time',vfNumber:'',vfName:'',
 offersEnabled:true,gloss:'Lip gloss',blusher:'Blusher',highlighter:'Highlighter'};
var DEFB=[{type:'logo',title:'ELORA',sub:'Made to Glow'},{type:'dots',title:'New collection',sub:'Soft shades for every day'}];
var DEFG=['Cairo','Giza','Alexandria'];
function money(n){return Number(n).toLocaleString('en-US')+' '+S.currency}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function parseCSV(t){var r=[],row=[],c='',q=false,i,ch;for(i=0;i<t.length;i++){ch=t[i];
 if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
 else if(ch=='"')q=true;else if(ch==','){row.push(c);c=''}
 else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;row.push(c);c='';if(row.some(function(x){return x.trim()}))r.push(row);row=[]}else c+=ch}
 if(c||row.length){row.push(c);r.push(row)}
 var h=r.shift()||[];h=h.map(function(x){return x.trim().replace(/^\uFEFF/,'').toLowerCase()});
 return r.map(function(x){var o={};h.forEach(function(k,j){if(k)o[k]=(x[j]||'').trim()});o._row=x.map(function(v){return String(v||'').trim()});return o})}
var IMG='',imgCache={};
function imgUrl(n){if(!n)return '';if(/^(https?:)?\/\//i.test(n)||/^data:/i.test(n))return n;return 'images/'+encodeURIComponent(n)}
function resolveImg(n){if(!n)return Promise.resolve('');
 if(imgCache[n]!==undefined)return Promise.resolve(imgCache[n]);
 var fb=(window.PHOTOS&&window.PHOTOS[n])||'';
 function trySrc(u){return new Promise(function(res){var im=new Image();im.onload=function(){res(u)};im.onerror=function(){res(null)};im.src=u})}
 return trySrc(imgUrl(n)).then(function(u){
   if(u)return u;
   if(/^(https?:)?\/\//i.test(n)||/^data:/i.test(n))return fb;
   return trySrc(imgUrl(n.replace(/\.[a-z0-9]+$/i,'')+'.svg'))}).then(function(u){
   var r=u||fb;imgCache[n]=r;return r})}
var UB={};
function userImg(v){v=String(v||'').trim();if(!v)return '';
 if(/^data:image\//i.test(v))return v;
 if(/^(https?:)?\/\//i.test(v)){
  var m=v.match(/drive\.google\.com\/file\/d\/([^\/?#]+)/)||v.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([^&#]+)/);
  if(m)return 'https://drive.google.com/uc?export=view&id='+m[1];
  m=v.match(/^https?:\/\/github\.com\/([^\/]+)\/([^\/]+)\/blob\/(.+?)(?:\?.*)?$/);
  if(m)return 'https://raw.githubusercontent.com/'+m[1]+'/'+m[2]+'/'+m[3];
  if(/\.svg(\?|#|$)/i.test(v))return '';
  return v}
 if(/\.(jpe?g|png|webp|gif|avif)$/i.test(v))return 'images/'+v.split('/').map(encodeURIComponent).join('/');
 return ''}
function probe(v){var u=userImg(v);if(!u)return Promise.resolve('');
 return new Promise(function(res){var im=new Image(),done=false;function fin(x){if(!done){done=true;res(x)}}
  im.onload=function(){fin(u)};im.onerror=function(){fin('')};setTimeout(function(){fin('')},7000);im.src=u})}
function beep(f1,f2){if(!SOUND)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
 var o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f1;
 o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.06,AC.currentTime);
 g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.18);
 if(f2){o.frequency.setValueAtTime(f2,AC.currentTime+.07)}
 o.start();o.stop(AC.currentTime+.2)}catch(e){}}
function toast(msg){var t=$('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}
 t.textContent=msg;t.className='on';clearTimeout(t._t);t._t=setTimeout(function(){t.className=''},2200)}
function copyLink(u){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(function(){toast('Link copied')},function(){fbCopy(u)})}else fbCopy(u)}
function fbCopy(u){var ta=document.createElement('textarea');ta.value=u;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Link copied')}catch(e){toast(u)}document.body.removeChild(ta)}
function share(title,text,url){if(navigator.share){navigator.share({title:title,text:text,url:url}).catch(function(){})}else{copyLink(url)}}
function storeUrl(){return location.href.split('#')[0]}
function prodUrl(id){return storeUrl()+'#/p/'+encodeURIComponent(id)}
function reveal(){var els=A.querySelectorAll('.rv');if(!('IntersectionObserver' in window)){for(var i=0;i<els.length;i++)els[i].classList.add('in');return}
 var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
 els.forEach(function(e,i){e.style.transitionDelay=(Math.min(i,6)*45)+'ms';io.observe(e)})}
function cellAfter(r,i){return (r._row&&r._row[i]?r._row[i]:'')}
function ruleText(r){var out=(r.value||'').trim();
 if(r._row){for(var i=11;i<r._row.length;i++){var c=(r._row[i]||'').trim();if(!c)continue;
  out+=(/^(buy|gift|ship|total|min|off|discount)\s*:/i.test(c)?' ':',')+c}}
 return out.trim()}
function emo(v,dflt){v=String(v||'').trim();if(!v)return dflt;if(/^https?:|\.(jpe?g|png|webp|gif|svg|avif)\b/i.test(v))return dflt;
 if(/[\u3000-\u9fff\uff00-\uffef]/.test(v)||v.length>8)return dflt;return v}
function parseRule(v){
 v=String(v||'').trim(); if(!v)return null;
 if(v==='gift_highlighter')return {legacy:'gift',buy:[],gift:'',ship:false,total:0,off:0};
 if(v==='free_shipping')return {legacy:'ship',buy:[],gift:'',ship:false,total:0,off:0};
 var r={buy:[],gift:'',ship:false,total:0,off:0};
 v.split(/\s+(?=(?:buy|gift|ship|total|min|off|discount)\s*:)/i).forEach(function(tok){var m=tok.split(':'),k=(m[0]||'').toLowerCase(),val=m.slice(1).join(':').trim();
  if(k==='buy')r.buy=val.split(/[+,]/).map(function(x){return x.trim()}).filter(Boolean);
  else if(k==='gift')r.gift=val;
  else if(k==='ship')r.ship=/^(free|yes|1|on|مجان)/i.test(val)||val==='';
  else if(k==='total'||k==='min')r.total=+val||0;
  else if(k==='off'||k==='discount')r.off=+val||0});
 return r}
function ruleOk(r){
 if(!r)return false;
 if(!r.buy.length&&!r.total&&!r.ship&&!r.gift&&!r.off)return false;
 return r.buy.every(function(b){return cart.some(function(i){
   if(/^\d+$/.test(b))return String(i.k).split('|')[0]===b;
   var c=catOf(i);return !!c&&c.toLowerCase()===b.toLowerCase()})})}
function shipHint(){if(!offersOn())return '';
 var o=OF.filter(function(x){return x.rule&&x.rule.ship&&!ruleOk(x.rule)})[0];if(!o)return '';
 var names=o.rule.buy.map(function(b){if(/^\d+$/.test(b)){var p=P.filter(function(x){return String(x.id)===b})[0];return p?p.name:b}return b});
 return names.length?'<div class="perk hint">Add '+esc(names.join(' + '))+' to get free shipping 🚚</div>':''}
function applyRows(rows){
function availOff(v){v=String(v==null?'':v).trim().toLowerCase();return /^(no|off|false|0|none|out|sold|soldout|sold out|out of stock|unavailable|not available|disabled|لا|مش متاح|غير متاح|خلص|مباع|مفيش)$/.test(v)}
 var has=rows.length&&('type' in rows[0])&&rows.some(function(r){return r.type});
 var settings={},banners=[],offers=[],govs=[],prods=[],gallery=[],reviews=[];
 if(has){rows.forEach(function(r){var t=(r.type||'').toLowerCase();
  if(t==='setting'){settings[(r.id||'').toLowerCase()]=r.value}
  else if(t==='banner'){banners.push({type:(r.value||'dots').toLowerCase(),title:r.title||r.name,sub:r.description,image:r.image,ok:!availOff(r.available||'yes'),id:r.id})}
  else if(t==='offer'){var rt=ruleText(r).toLowerCase();offers.push({photo:(r.options||(userImg(r.image)?r.image:'')),icon:emo(r.image,/ship/.test(rt)?'🚚':'🎁'),ar:r.title||r.name,en:r.description,rule:rt,ok:!availOff(r.available||'yes'),id:r.id})}
  else if(t==='review'){reviews.push({image:r.image,ok:!availOff(r.available||'yes')})}
  else if(t==='gallery'){gallery.push({title:r.title||'',image:r.image,ok:!availOff(r.available||'yes')})}
  else if(t==='governorate'||t==='gov'){if(!availOff(r.available||'yes'))govs.push(r.title||r.name)}
  else if(t==='product'||t===''){if(r.title||r.name)prods.push(r)}
 })} else {
  rows.forEach(function(r){if(String(r.id||'').toUpperCase()==='OFFERS'){settings.offers_enabled=availOff(r.available||'yes')?'no':'yes'}else prods.push(r)});
 }
 S=Object.assign({},DEF,D);
 var map={name:'name',tagline:'tagline',whatsapp:'whatsapp',instagram:'instagram',currency:'currency',accent:'accent',ship_note:'shipNote',offers_title:'offersTitle',offers_badge:'offersBadge',gloss:'gloss',blusher:'blusher',highlighter:'highlighter',vodafone_number:'vfNumber',vodafone_name:'vfName'};
 Object.keys(settings).forEach(function(k){var t=map[k];if(t&&settings[k]!=='')S[t]=settings[k]});
 if(/^1\d{9}$/.test(String(S.vfNumber||'').trim()))S.vfNumber='0'+String(S.vfNumber).trim();
 if(/^1\d{9}$/.test(String(S.whatsapp||'').trim()))S.whatsapp='20'+String(S.whatsapp).trim();
 if(settings.offers_enabled!==undefined)S.offersEnabled=!availOff(settings.offers_enabled);
 else if(D.offers&&D.offers.enabled!==undefined)S.offersEnabled=!!D.offers.enabled;
 BN=banners.length?banners.filter(function(b){return b.ok}):DEFB;
 GA=gallery.filter(function(g){return g.ok&&g.image});
 OF=offers.filter(function(o){return o.ok});
 GV=govs.length?govs:(D.governorates||DEFG);
 P=prods.map(function(p){return {id:p.id,name:p.title||p.name||'',category:p.category||'',price:+p.price||0,
  old:+p.old_price||0,image:p.image||'',desc:p.description||'',
  opts:(p.options||'').split('|').map(function(s){return s.trim()}).filter(Boolean),
  ok:!availOff(p.available||'yes')}}).filter(function(p){return p.name&&p.price>0});
 OF.forEach(function(o){o.rule=parseRule(o.rule);var r=o.rule;if(!r)return;
  if(r.legacy){var byCat=function(c){return P.filter(function(p){return p.category.toLowerCase()===String(c).toLowerCase()}).map(function(p){return String(p.id)})};
   var hi=byCat(S.highlighter);
   if(r.legacy==='gift'){r.buy=[S.gloss,S.blusher];r.gift=hi[0]||''}
   else{r.buy=[S.gloss,S.blusher,S.highlighter];r.ship=true}}});
 GROWS=gallery.filter(function(g){return g.ok});RVROWS=reviews.filter(function(r){return r.ok});
 UB={banner:settings.img_banner||'',shBlush:settings.img_shades_blush||'',shGloss:settings.img_shades_gloss||''};
 return Promise.all([].concat(
  P.map(function(p){return resolveImg(p.image).then(function(u){p.img=u})}),
  P.map(function(p){return probe(p.image).then(function(u){p.uimg=u})}),
  BN.map(function(b){return probe(b.image).then(function(u){b.uimg=u})}),
  GROWS.map(function(g){return probe(g.image).then(function(u){g.uimg=u})}),
  RVROWS.map(function(g){return probe(g.image).then(function(u){g.uimg=u})}),
  OF.map(function(o){return probe(o.photo).then(function(u){o.uphoto=u})}),
  Object.keys(UB).map(function(k){return probe(UB[k]).then(function(u){UB[k]=u})}),
  BN.map(function(b){return resolveImg(b.image).then(function(u){b.img=u})}),
  GA.map(function(g){return resolveImg(g.image).then(function(u){g.img=u})})
 ))}
function boot(){
 document.documentElement.style.setProperty('--a',S.accent);
 document.title=S.name;$('name').textContent=S.name;$('dn').textContent=S.name;
 $('foot').textContent='© '+S.name+' · '+S.tagline+' · '+(window.ELORA_BUILD||'');
 if($('dtag'))$('dtag').textContent=S.tagline;
 if($('dclose'))$('dclose').onclick=function(){$('drawer').hidden=true};
 if(S.instagram){$('ig').hidden=false;$('ig').href=S.instagram}
 $('wa').href='https://wa.me/'+S.whatsapp;
 $('dnav').innerHTML='<a href="#/">Home</a>'+cats().map(function(c){return '<a href="#/c/'+encodeURIComponent(c)+'">'+esc(c)+'</a>'}).join('')+'<a href="#/cart">Cart</a>'+cats().map(function(c){return ''}).join('')+'<a href="#" id="shr">Share store</a>';
 var sh=$('shr');if(sh)sh.onclick=function(e){e.preventDefault();share(S.name,S.tagline+' — '+S.name,storeUrl())};
 route()}
function ICON(p){return p.category==='Lip gloss'?'💋':p.category==='Highlighter'?'✨':p.category==='Blusher'?'🌸':'💄'}
function cats(){var out=[],seen={};P.forEach(function(p){if(p.category&&!seen[p.category]){seen[p.category]=1;out.push(p.category)}});return out}
function card(p,ix){var d=p.old>p.price?Math.round((1-p.price/p.old)*100):0;
 return '<a class="card rv" href="#/p/'+encodeURIComponent(p.id)+'">'+
  '<div class="im" style="animation-delay:'+(ix*40)+'ms">'+(p.img?'<img src="'+p.img+'" alt="'+esc(p.name)+'">':'<span class="ph">ELORA</span>')+'</div>'+
  (!p.ok?'<span class="tag">Sold out</span>':(d?'<span class="tag d">-'+d+'%</span>':''))+
  '<h4>'+esc(p.name)+'</h4>'+
  (p.opts.length?'<div class="opt">'+p.opts.length+' options</div>':'')+
  '<div class="price">'+money(p.price)+(d?'<s>'+money(p.old)+'</s>':'')+'</div></a>'}
function rimg(n){return (window.REAL&&window.REAL[n])||imgUrl(n)}
function bannerHTML(){return '<section class="bigbanner rv"><img src="'+(UB.banner||rimg('banner-glosses.jpg'))+'" alt="ELORA lip gloss collection"></section>'}
function shadesHTML(){return '<section class="shades"><h3>Shades</h3><div class="shgrid">'+
 '<figure class="rv"><img src="'+(UB.shBlush||rimg('shades-blush.jpg'))+'" alt="ELORA blusher shade"><figcaption>Blusher shade</figcaption></figure>'+
 '<figure class="rv"><img src="'+(UB.shGloss||rimg('shades-gloss.jpg'))+'" alt="ELORA lip gloss shades"><figcaption>Lip gloss shades</figcaption></figure>'+
 '</div></section>'}
function realPatch(){
 P.forEach(function(p){var c=(p.category||'').toLowerCase(),n=(p.name||'').toLowerCase(),f='';
  if(/gloss/.test(c))f='banner-glosses.jpg';
  else if(/highlighter/.test(c))f='highlighter-jar.jpg';
  else if(/blush/.test(c))f='shades-blush.jpg';
  if(f)p.img=rimg(f);if(p.uimg)p.img=p.uimg});
 BN.forEach(function(b){if(b.type!=='logo')b.img=b.uimg||rimg('gallery-blush-boxes.jpg')});
 var DG=[{title:'Blush boxes',img:rimg('gallery-blush-boxes.jpg')},{title:'Lip gloss collection',img:rimg('banner-glosses.jpg')},
  {title:'ELORA packaging',img:rimg('offers-packaging.jpg')},{title:'Highlighter',img:rimg('highlighter-jar.jpg')},
  {title:'Blusher shade',img:rimg('shades-blush.jpg')}];
 GROWS.forEach(function(g,i){if(!g.uimg)return;var it={title:g.title||(DG[i]?DG[i].title:''),img:g.uimg};if(i<DG.length)DG[i]=it;else DG.push(it)});
 GA=DG;
}
var OFFIMG=['highlighter-jar.jpg','offers-packaging.jpg'];
function offersHTML(){if(!offersOn()||!OF.length)return '';
 return '<div class="offers rv"><h3>'+esc(S.offersTitle)+'<span>'+esc(S.offersBadge)+'</span></h3>'+
  OF.map(function(o,i){return '<div class="offer"><div class="oimg"><img src="'+(o.uphoto||rimg(OFFIMG[i%OFFIMG.length]))+'" alt=""></div>'+
   '<div class="otx"><span class="ic">'+esc(o.icon)+'</span><div><b>'+esc(o.ar)+'</b><small>'+esc(o.en)+'</small></div></div></div>'}).join('')+
  '</div>'}
function offersOn(){return !!S.offersEnabled}
var REVIEWS=['review-01.jpg','review-02.jpg','review-03.jpg','review-04.jpg','review-05.jpg','review-06.jpg','review-07.jpg','review-08.jpg','review-09.jpg','review-10.jpg','review-11.jpg','review-12.jpg','review-13.jpg','review-14.jpg','review-15.jpg','review-16.jpg'];
function reviewsHTML(){
 return '<section class="reviews"><h3>What customers say</h3><div class="rvgrid">'+
  (function(){var U=RVROWS.filter(function(r){return r.uimg}).map(function(r){return r.uimg});return U.length?U:REVIEWS.map(rimg)})().map(function(src){return '<figure class="rvshot rv"><img src="'+src+'" alt="ELORA customer review" loading="lazy"></figure>'}).join('')+
  '</div></section>'}
function galleryHTML(){var L=GA.filter(function(g){return g.img});if(!L.length)return '';
 return '<section class="look"><h3>Our look</h3><div class="gal">'+L.map(function(g){return '<figure class="rv"><img src="'+g.img+'" alt="'+esc(g.title||S.name)+'">'+(g.title?'<figcaption>'+esc(g.title)+'</figcaption>':'')+'</figure>'}).join('')+'</div></section>'}
function catOf(it){if(it.c)return it.c;var id=String(it.k).split('|')[0];var p=P.filter(function(x){return String(x.id)===id})[0];return p?p.category:''}
function calc(){var sub=0;cart.forEach(function(i){sub+=i.p*i.q});
 var res={sub:sub,gift:0,off:0,ship:false,lines:[],total:sub};
 if(!offersOn())return res;
 OF.forEach(function(o){var r=o.rule;if(!ruleOk(r))return;if(r.total&&sub<r.total)return;
  if(r.gift){var g=cart.filter(function(i){return String(i.k).split('|')[0]===String(r.gift)}).sort(function(a,b){return a.p-b.p})[0];
   if(!g)return;res.gift+=g.p;res.lines.push({k:'gift',t:'🎁 '+((o.en||o.ar||'Gift')+': -'+money(g.p))})}
  if(r.ship&&!res.ship){res.ship=true;res.lines.push({k:'ship',t:'🚚 Free shipping'})}
  if(r.off){res.off+=r.off;res.lines.push({k:'off',t:'Discount: -'+money(r.off)})}});
 res.total=Math.max(0,sub-res.gift-res.off);
 return res}
var tm;
function home(){
 var q=$('q').value.trim().toLowerCase();
 if(q){var L=P.filter(function(p){return (p.name+' '+p.desc+' '+p.category).toLowerCase().indexOf(q)>=0});
  A.innerHTML='<section><h3>Search results</h3>'+(L.length?'<div class="grid">'+L.map(card).join('')+'</div>':'<p class="empty">No matching products</p>')+'</section>';reveal();return}
 var shop='<a class="btn" href="#/c/'+encodeURIComponent(cats()[0]||'')+'">Shop now</a>';
 A.innerHTML=(BN.length?'<div class="hero">'+BN.map(function(b,i){
   if(b.type==='logo')return '<div class="slide lg'+(i?'':' on')+'"><div class="logo"><b>'+esc(S.name)+'</b><i>'+esc(S.tagline)+'</i></div>'+shop+'</div>';
   return '<div class="slide d'+(i?'':' on')+'"'+(b.img?' style="background-image:url('+b.img+')"':'')+'><div class="box"><h2>'+esc(b.title||'')+'</h2><p>'+esc(b.sub||'')+'</p>'+shop+'</div></div>'}).join('')+
   '<div class="dots">'+BN.map(function(b,i){return '<i class="'+(i?'':'on')+'"></i>'}).join('')+'</div></div>':'')+bannerHTML()+
  offersHTML()+shadesHTML()+galleryHTML()+'<div class="trust rv"><div><b>Vodafone Cash</b>Pay the order amount on '+esc(S.vfNumber)+'</div><div><b>Delivery</b>Across all Egypt</div><div><b>Made to Glow</b>ELORA cosmetics</div></div>'+cats().map(function(c){var L=P.filter(function(p){return p.category===c});
   return '<section><h3>'+esc(c)+'<a href="#/c/'+encodeURIComponent(c)+'">View all</a></h3><div class="grid">'+L.slice(0,4).map(card).join('')+'</div></section>'}).join('')+reviewsHTML();
 clearInterval(tm);var n=0,s=A.querySelectorAll('.slide'),d=A.querySelectorAll('.dots i');
 if(s.length>1)tm=setInterval(function(){s[n].classList.remove('on');d[n].classList.remove('on');n=(n+1)%s.length;s[n].classList.add('on');d[n].classList.add('on')},4000);
 reveal()}
function catPage(c){var L=P.filter(function(p){return p.category===c});
 A.innerHTML='<section><div class="crumb"><a href="#/">Home</a> / '+esc(c)+'</div><h3>'+esc(c)+'</h3>'+(L.length?'<div class="grid">'+L.map(card).join('')+'</div>':'<p class="empty">No products yet</p>')+'</section>';reveal()}
function prodPage(id){var p=P.filter(function(x){return String(x.id)===String(id)})[0];
 if(!p){A.innerHTML='<p class="empty">Product not found</p>';return}
 var sel=p.opts[0]||'',qty=1,d=p.old>p.price?Math.round((1-p.price/p.old)*100):0;
 var cat=(p.category||'').toLowerCase();
 var own=[];
 var shots=[p.img].concat(own.map(rimg)).filter(function(u,i,a){return u&&a.indexOf(u)===i}).filter(Boolean).slice(0,5);
 A.innerHTML='<div class="pg"><div class="crumb"><a href="#/">Home</a> / <a href="#/c/'+encodeURIComponent(p.category)+'">'+esc(p.category)+'</a></div>'+
  '<div class="pgwrap"><div class="pgmain">'+(p.img?'<img src="'+p.img+'" alt="'+esc(p.name)+'">':'<span class="ph">ELORA</span>')+'</div>'+
  (shots.length>1?'<div class="thumbs">'+shots.map(function(u,i){return '<button data-src="'+u+'" class="'+(i?'':'on')+'"><img src="'+u+'" alt=""></button>'}).join('')+'</div>':'')+'</div>'+
  '<h1>'+esc(p.name)+'</h1><div class="price">'+money(p.price)+(d?'<s>'+money(p.old)+'</s><span class="d">-'+d+'%</span>':'')+'</div>'+
  '<p>'+esc(p.desc)+'</p><div class="chips" id="ch"></div>'+
  '<div class="qty"><button id="mi">−</button><b id="qn">1</b><button id="pl">+</button></div>'+
  '<button class="main" id="add"'+(p.ok?'':' disabled')+'>'+(p.ok?'Add to cart':'Sold out')+'</button>'+
  '<button class="sharebtn" id="shr2">Share product</button></div>'+
  '<div class="sticky"><div><b>'+esc(p.name)+'</b><span>'+money(p.price)+'</span></div><button id="add2"'+(p.ok?'':' disabled')+'>'+(p.ok?'Add to cart':'Sold out')+'</button></div>'+
  '<section class="rel"><h3>You may also like</h3><div class="grid">'+P.filter(function(x){return String(x.id)!==String(p.id)}).slice(0,3).map(card).join('')+'</div></section>';
 var ch=$('ch');p.opts.forEach(function(o){var b=document.createElement('button');b.textContent=o;if(o===sel)b.className='on';
  b.onclick=function(){sel=o;Array.prototype.forEach.call(ch.children,function(x){x.className=x===b?'on':''});beep(520,0)};ch.appendChild(b)});
 Array.prototype.forEach.call(A.querySelectorAll('.thumbs button'),function(t){t.onclick=function(){
   Array.prototype.forEach.call(A.querySelectorAll('.thumbs button'),function(x){x.className=''});
   t.className='on';A.querySelector('.pgmain img').src=t.dataset.src}});
 $('mi').onclick=function(){qty=Math.max(1,qty-1);$('qn').textContent=qty};
 $('pl').onclick=function(){qty++;$('qn').textContent=qty};
 function add(){var k=p.id+'|'+sel,e=cart.filter(function(i){return i.k===k})[0];
  if(e)e.q+=qty;else cart.push({k:k,n:p.name,o:sel,p:p.price,q:qty,c:p.category});
  save();beep(660,880);toast('Added to cart');setTimeout(function(){location.hash='#/cart'},180)}
 $('add').onclick=add; if($('add2'))$('add2').onclick=add;
 $('shr2').onclick=function(){share(p.name,p.name+' — '+S.name,prodUrl(p.id))};
 reveal()}
function save(){try{localStorage.setItem('cart',JSON.stringify(cart))}catch(e){}
 var c=$('cnt');c.textContent=cart.reduce(function(s,i){return s+i.q},0);c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}
function cartPage(){
 function draw(){
  var cc=calc();
  var items=cart.map(function(i,ix){return '<div class="row"><span>'+esc(i.n)+(i.o?' ('+esc(i.o)+')':'')+'<br><small>'+money(i.p)+'</small></span><span><button data-i="'+ix+'" data-d="-1">−</button> <b>'+i.q+'</b> <button data-i="'+ix+'" data-d="1">+</button></span></div>'}).join('');
  A.innerHTML='<section><h3>Your cart</h3>'+(cart.length?
   items+
   cc.lines.map(function(l){return '<div class="perk">'+esc(l.t)+'</div>'}).join('')+
   shipHint()+
   '<div class="total"><span>Total</span><span>'+money(cc.total)+'</span></div>'+
   '<div class="shipnote">'+esc(S.shipNote)+'</div>'+
   '<div class="paybox"><b>Payment: Vodafone Cash</b><span>Pay the order amount by Vodafone Cash to <b dir="ltr">'+esc(S.vfNumber)+'</b>'+(S.vfName?' — '+esc(S.vfName):'')+'. Shipping is paid on delivery.</span></div>'+
   '<div class="f"><input id="cn" placeholder="Full name"><input id="cph" type="tel" placeholder="Mobile number">'+
   '<select id="cg"><option value="">Select governorate</option>'+GV.map(function(g){return '<option>'+esc(g)+'</option>'}).join('')+'</select>'+
   '<input id="ca" placeholder="Full address"><input id="cno" placeholder="Notes (optional)"></div>'+
   '<button class="main" id="send">Send order on WhatsApp</button>'
   :'<p class="empty">Your cart is empty</p><a class="btn" href="#/">Continue shopping</a>')+'</section>';
  Array.prototype.forEach.call(A.querySelectorAll('[data-i]'),function(b){b.onclick=function(){
   var i=cart[+b.dataset.i];i.q+=+b.dataset.d;if(i.q<1)cart.splice(+b.dataset.i,1);save();beep(480,0);draw()}});
  var s=$('send');if(s)s.onclick=function(){
   if(!$('cn').value.trim()||!$('cph').value.trim()||!$('cg').value||!$('ca').value.trim()){toast('Please enter name, mobile, governorate and address');return}
   var cc2=calc(),m='New order from '+S.name+'\n\n';
   cart.forEach(function(i){m+='- '+i.n+(i.o?' ('+i.o+')':'')+' x '+i.q+' = '+money(i.p*i.q)+'\n'});
   cc2.lines.forEach(function(l){m+=l.t+'\n'});
   if(!cc2.ship)m+='Shipping: '+S.shipNote+'\n';
   m+='\nTotal: '+money(cc2.total)+'\nName: '+$('cn').value+'\nMobile: '+$('cph').value+'\nGovernorate: '+$('cg').value+'\nAddress: '+$('ca').value;
   if($('cno').value)m+='\nNotes: '+$('cno').value;
   if(S.vfNumber)m+='\nPayment: Vodafone Cash to '+S.vfNumber+(S.vfName?' ('+S.vfName+')':'');
   beep(700,900);window.open('https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(m),'_blank')}
  reveal()}
 draw()}
function route(){clearInterval(tm);$('drawer').hidden=true;document.body.classList.toggle('onprod',/^#\/p\//.test(location.hash));
 var h=location.hash.slice(2).split('/'),a=h[0],v=decodeURIComponent(h.slice(1).join('/')||'');
 A.classList.remove('pagein');void A.offsetWidth;A.classList.add('pagein');
 if(a==='c')catPage(v);else if(a==='p')prodPage(v);else if(a==='cart')cartPage();else home();
 if(a!=='')window.scrollTo(0,0)}
function csvSig(t){var h=0;for(var i=0;i<t.length;i++){h=(h*31+t.charCodeAt(i))|0}return t.length+':'+h}
var lastSig='',pollT=null;
function fetchCsv(url,retry){return fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).catch(function(e){
 if(!retry)throw e;
 return new Promise(function(res){setTimeout(res,1500)}).then(function(){return fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()})})})}
function canRefresh(){return (!location.hash||location.hash==='#'||location.hash==='#/')&&cart.length===0}
function startPoll(url){clearInterval(pollT);if(!url)return;
 pollT=setInterval(function(){
  if(!canRefresh())return;
  fetchCsv(url,false).then(function(t){
   if(t.indexOf('type')<0)return;
   if(csvSig(t)===lastSig)return;
   if(!canRefresh())return;
   var y=window.pageYOffset;lastSig=csvSig(t);
   applyRows(parseCSV(t)).then(realPatch).then(function(){boot();save();window.scrollTo(0,y)})
  }).catch(function(){})
 },60000)}
function paint(txt){if(!txt||txt.indexOf('type')<0)return Promise.reject(0);
 lastSig=csvSig(txt);
 return applyRows(parseCSV(txt)).then(realPatch).then(function(){boot();save()})}
function load(){var url=S.sheetCsvUrl||(D.sheetCsvUrl||'');
 fetch('products.csv',{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).catch(function(){return ''})
 .then(function(txt){return paint(txt).catch(function(){return applyRows([]).then(realPatch).then(function(){boot();save()})})})
 .catch(function(){})
 .then(function(){
  if(!url){startPoll('');return}
  return fetchCsv(url,false).then(function(txt){
   if(!txt||txt.indexOf('type')<0)return;
   if(csvSig(txt)===lastSig)return;
   var y=window.pageYOffset;
   return paint(txt).then(function(){window.scrollTo(0,y)});
  }).catch(function(){}).then(function(){startPoll(url)})})
 .catch(function(){if(!A.innerHTML)A.innerHTML='<p class="empty">Could not load products. Please refresh the page.</p>'})}
$('menuBtn').onclick=function(){$('drawer').hidden=false};
$('drawer').onclick=function(e){if(e.target.id==='drawer')$('drawer').hidden=true};
$('searchBtn').onclick=function(){var b=$('sbar');b.hidden=!b.hidden;if(!b.hidden)$('q').focus()};
$('q').oninput=function(){clearTimeout(tm);tm=setTimeout(function(){if(location.hash&&location.hash!=='#/')location.hash='#/';home()},180)};
A.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.card'):null;if(!a)return;var h=a.getAttribute('href');if(!h||h.charAt(0)!=='#')return;e.preventDefault();if(location.hash===h)route();else location.hash=h});
window.addEventListener('hashchange',route);window.addEventListener('popstate',route);
window.STORE=S;window.__elora={loadCsv:function(t){return applyRows(parseCSV(t)).then(realPatch).then(function(){boot()})},P:function(){return P},S:function(){return S},cart:function(){return cart}};
S=Object.assign({},DEF,D);
try{load()}catch(e){A.innerHTML='<p class="empty">Could not load products. Please refresh the page.</p>'}
})();
