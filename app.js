const sb=supabase.createClient(CFG.URL,CFG.KEY);
const $=s=>document.querySelector(s);
const rs=n=>'Rs '+Number(n).toLocaleString();
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cart=()=>JSON.parse(localStorage.cart||'[]');
const save=c=>{localStorage.cart=JSON.stringify(c);badge()};
const wish=()=>JSON.parse(localStorage.wish||'[]');
const tw=id=>{let w=wish();w=w.includes(id)?w.filter(x=>x!=id):[...w,id];localStorage.wish=JSON.stringify(w);return w.includes(id)};
const logoSvg=()=>'<svg viewBox="0 0 100 100" width="28" height="28" aria-hidden="true" style="vertical-align:-7px;margin-right:7px"><rect width="100" height="100" rx="24" fill="#fff"/><path d="M26 38h48l4 40a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" fill="#f85606"/><path d="M38 40v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#f85606" stroke-width="6" stroke-linecap="round"/><path d="M34 52l7 22 9-16 9 16 7-22" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const thmb=u=>/-v2\.jpg$/.test(u||'')?u.replace(/\.jpg$/,'.t.jpg'):u;
const imgT=u=>'<img src="'+esc(thmb(u))+'" data-f="'+esc(u)+'" loading="lazy" decoding="async" alt="" onerror="this.onerror=null;this.src=this.dataset.f">';
const oldp=p=>+p.old_price>+p.price?' <s style="color:#9ca3af;font-size:12px;font-weight:400;margin-left:4px">'+rs(p.old_price)+'</s>':'';
function badge(){const b=$('#cb');if(b)b.textContent=cart().reduce((a,i)=>a+i.q,0)}
function ev(n,d){try{window.fbq&&fbq('track',n,d);window.gtag&&gtag('event',n,d)}catch(e){}}
function soc(){const L=[['FB','Facebook','📘'],['INSTA','Instagram','📸'],['TIKTOK','TikTok','🎵']].filter(x=>CFG[x[0]]).map(x=>'<a href="'+esc(CFG[x[0]])+'" target="_blank" rel="noopener">'+x[2]+' '+x[1]+'</a>');return L.length?'<p class="soc">'+L.join(' ')+'</p>':''}
function head(){
 document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="theme.css?v=4">');
 if(CFG.GA){const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+CFG.GA;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CFG.GA)}
 if(CFG.PIXEL){(function(f,b,e,v){if(f.fbq)return;var n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];var t=b.createElement(e);t.async=!0;t.src=v;var s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)})(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',CFG.PIXEL);fbq('track','PageView')}
 document.body.insertAdjacentHTML('afterbegin','<header class="top"><a href="index.html" class="brand">'+logoSvg()+esc(CFG.STORE)+'</a><a href="cart.html" class="cartl">🛒<b id="cb">0</b></a></header>');
 document.body.insertAdjacentHTML('beforeend','<footer class="ft"><b id="fb">'+esc(CFG.STORE)+'</b><p><a href="info.html?p=about">Hamare baare mein</a> · <a href="info.html?p=delivery">Delivery</a> · <a href="info.html?p=return">Return Policy</a> · <a href="info.html?p=faq">FAQ</a> · <a href="info.html?p=contact">Rabta</a> · <a href="track.html">📍 Order Track</a></p><p>Cash on Delivery · Pakistan bhar mein delivery</p>'+soc()+'</footer><button class="up" id="up" aria-label="Upar" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">↑</button>'+(CFG.WA?'<a class="wafab" href="https://wa.me/'+esc(CFG.WA)+'" target="_blank" aria-label="WhatsApp">💬</a>':''));
 badge();
 addEventListener('scroll',()=>{const u=$('#up');if(u)u.classList.toggle('show',scrollY>500)},{passive:true});
 let tc=0;$('#fb').onclick=()=>{tc++;setTimeout(()=>tc=0,2500);if(tc>=5)location='panel.html'};
 Promise.resolve(sb.from('settings').select('*')).then(r=>{const S={};(r.data||[]).forEach(x=>S[x.k]=x.v);if(S.announce)document.body.insertAdjacentHTML('afterbegin','<div class="ann">'+esc(S.announce)+'</div>');if(window.onS)window.onS(S)}).catch(()=>{})}
if(!document.querySelector('link[rel=manifest]'))document.head.insertAdjacentHTML('beforeend','<link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="icon-192.png"><link rel="icon" type="image/png" href="icon-192.png">');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
let dip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;if($('#ib'))return;const adm=/panel/.test(location.pathname),h=document.querySelector('header.top')||$('#app');if(h)h.insertAdjacentHTML(adm?'beforebegin':'afterend','<div class="instb" id="ib"><span>'+(adm?'📲 Admin panel ko app ki tarah rakhein':'📲 Store ko phone mein app ki tarah rakhein')+'</span><button onclick="dip.prompt();$(\'#ib\').remove()">Install</button><i onclick="$(\'#ib\').remove()">✕</i></div>')});
addEventListener('appinstalled',()=>{const b=$('#ib');if(b)b.remove()});
