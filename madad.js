(function(){
if(window.MD)return;
const C=typeof CFG!=='undefined'?CFG:{},E=typeof esc==='function'?esc:(s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const DEL=C.DELIVERY||'3-5 din';
const WAL=q=>C.WA?'https://wa.me/'+C.WA+'?text='+encodeURIComponent(q):'info.html?p=contact';
const ST={New:'Order mil gaya hai',Confirmed:'Confirm ho gaya',Shipped:'Rawana ho gaya',Delivered:'Pahunch gaya',Cancelled:'Cancel ho gaya',Returned:'Wapas aa gaya'};
const CH=['⏱️ Delivery kitne din?','💵 Payment kaise?','🔁 Return policy','📦 Order track karein','🛍️ Order kaise karein','📞 Rabta'];
let mode='',last=0,busy=false;
document.head.insertAdjacentHTML('beforeend','<style>.mdp{position:fixed;right:12px;bottom:150px;width:min(94vw,370px);height:min(70vh,520px);background:#fff;border-radius:18px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:60;display:flex;flex-direction:column;overflow:hidden;font-size:15px;color:#1f2937}.mdp[hidden]{display:none}.mdh{background:#064e3b;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:8px}.mdh b{flex:1}.mdh small{display:block;font-weight:400;opacity:.8;font-size:12px}.mdh button{background:none;border:0;color:#fff;font-size:22px}.mdm{flex:1;overflow:auto;padding:12px;background:#f4f6f5}.mdm div{max-width:86%;padding:9px 12px;border-radius:14px;margin:6px 0;line-height:1.45;word-wrap:break-word}.mdm .b{background:#fff;border:1px solid #e5e7eb}.mdm .u{background:#047857;color:#fff;margin-left:auto}.mdm a{color:#047857;font-weight:700}.mdc{padding:6px 10px;display:flex;gap:6px;overflow-x:auto;background:#fff;border-top:1px solid #eee}.mdc button{white-space:nowrap;border:1px solid #d1d5db;background:#fff;border-radius:16px;padding:6px 10px;font-size:13px}.mdf{display:flex;gap:6px;padding:8px;border-top:1px solid #eee;background:#fff}.mdf input{flex:1;border:1px solid #d1d5db;border-radius:20px;padding:9px 12px;font-size:15px;min-width:0}.mdf button{border:0;background:#047857;color:#fff;border-radius:20px;padding:0 16px;font-weight:700}</style>');
document.body.insertAdjacentHTML('beforeend','<div class="mdp" id="mdp" hidden role="dialog" aria-label="Madadgar"><div class="mdh"><span style="font-size:24px">💡</span><b>Madadgar<small>Khud-kaar helper, insaan nahi</small></b><button type="button" id="mdx" aria-label="Band karein">✕</button></div><div class="mdm" id="mdm"></div><div class="mdc" id="mdc">'+CH.map(c=>'<button type="button">'+E(c)+'</button>').join('')+'</div><form class="mdf" id="mdf"><input id="mdi" placeholder="Apna sawal likhein..." autocomplete="off" maxlength="200"><button>Bhejein</button></form></div>');
const M=document.getElementById('mdm'),P=document.getElementById('mdp'),I=document.getElementById('mdi');
function add(c,h){M.insertAdjacentHTML('beforeend','<div class="'+c+'">'+h+'</div>');M.scrollTop=M.scrollHeight}
function wa(q){return '<br><a href="'+E(WAL(q))+'" target="_blank" rel="noopener">💬 WhatsApp par poochein</a>'}
async function reply(q){
 const t=q.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff\s]/g,' ').replace(/\s+/g,' ').trim(),h=a=>a.some(w=>t.includes(w));
 if(mode=='phone'&&(q.replace(/\D/g,'').length<5||/[a-z\u0600-\u06ff]{3,}/i.test(q)))mode='';
 if(mode=='phone'){let d=q.replace(/\D/g,'');if(d.startsWith('92'))d='0'+d.slice(2);if(!/^03\d{9}$/.test(d))return 'Number sahi nahi lagta. Aise likhein: 03XXXXXXXXX';
  if(Date.now()-last<3000)return 'Zara ruk kar dobara koshish karein.';last=Date.now();mode='';
  const r=await Promise.resolve(sb.rpc('track_orders',{p:d}));if(r.error)return 'Abhi order dekh nahi paya. Dobara koshish karein ya '+wa('Mera order track karna hai');
  const L=r.data||[];if(!L.length)return 'Is number par koi order nahi mila. Number dobara check karein, ya <a href="track.html">Order Track</a> page kholein.'+wa('Mera order nahi mil raha');
  return L.map(o=>'📦 <b>#'+E(o.id)+'</b>: '+E(ST[o.status]||o.status)+'<br>Rs '+E(o.total)+' — '+E(String(o.titles||'').slice(0,80))).join('<hr style="border:0;border-top:1px solid #eee">')}
 if(h(['track','mera order','order kahan','parcel kahan','status','ٹریک','آرڈر کہاں'])){mode='phone';return 'Apna order dekhne ke liye apna phone number likhein (03XXXXXXXXX). Ye number sirf aap ka order dhoondhne ke liye use hota hai.'}
 if(/\b(salam|assalam|aoa|hello|hey|hi)\b/.test(t)||h(['السلام','ہیلو']))return 'Assalam o Alaikum! 😊 Main Wasey Store ka khud-kaar madadgar hoon. Delivery, payment, return ya order ke baare mein poochein.';
 if(h(['shukriya','thanks','thank you','jazak','شکریہ']))return 'Khush raheiye! Aur kuch poochna ho to bata dein. 😊';
 if(h(['delivery','deliver','dilevery','kitne din','kab tak','kab milega','kab aye','kab ayega','pohnch','pahunch','shipping','charges','charge','ڈلیوری','کتنے دن']))return 'Delivery aam taur par <b>'+E(DEL)+'</b> mein hoti hai. '+((+C.SHIP||0)===0?'Abhi delivery charges nahi hain.':'Delivery charges Rs '+E(C.SHIP)+(C.FREE?', aur Rs '+E(C.FREE)+' se upar delivery free hai.':'.'))+' Poori tafseel: <a href="info.html?p=delivery">Delivery page</a>';
 if(h(['payment','cash','paise','advance','jazzcash','easypaisa','ادائیگی','پیسے'])||/\b(cod|pay)\b/.test(t))return '<b>Cash on Delivery</b>: parcel ghar par milne par paise dein. Abhi advance payment nahi leni.';
 if(h(['return','wapas','exchange','refund','badal','واپس','ریٹرن']))return 'Return aur exchange ki tafseel yahan hai: <a href="info.html?p=return">Return Policy</a>.'+(C.RETURN_DAYS?' Return ki muddat: '+E(C.RETURN_DAYS)+' din.':'')+' Koi khaas masla ho to WhatsApp par bata dein.'+wa('Mujhe return ke baare mein poochna hai');
 if(h(['order kaise','kaise order','order karna','order krna','how to order','kaise mangwa','kaise buy']))return 'Order ke 3 aasan steps:<br>1️⃣ Product chunein aur size/colour select karein<br>2️⃣ Cart mein jaa kar naam, number aur address likhein<br>3️⃣ Parcel ghar par milne par paise dein (COD)';
 if(h(['rabta','contact','number','whatsapp','call','baat karni','raabta','رابطہ']))return 'Hum se rabta karne ke liye: <a href="info.html?p=contact">Rabta page</a>'+wa('Assalam o Alaikum, mujhe aap se baat karni hai');
 if(h(['size','chart','fit','naap','سائز']))return 'Har product page par <b>Size guide</b> ka button hota hai (kapron aur jooton ke liye). Phir bhi shak ho to WhatsApp par product ka link bhej kar poochein.'+wa('Mujhe size ke baare mein poochna hai');
 if(h(['discount','sasta','offer','sale','coupon','bundle','kam kar','رعایت']))try{const r=await Promise.resolve(sb.from('settings').select('*')),S={};(r.data||[]).forEach(x=>S[x.k]=x.v);if(+S.bundle_n>0&&+S.bundle_off>0)return 'Abhi offer: <b>'+E(S.bundle_n)+' ya zyada</b> cheezein lene par <b>Rs '+E(S.bundle_off)+' off</b>. Cart mein khud lag jata hai.';}catch(e){}
 if(h(['discount','sasta','offer','sale','coupon','bundle','kam kar']))return 'Abhi koi khaas offer nahi hai. Naye offers ke liye hamara WhatsApp Channel dekhte rahein.';
 if(h(['original','asli','quality','fake','genuine','copy','اصلی']))return 'Product ki jo photo aur description hai wahi samjhein. Kisi brand ka "original" hone ka daawa tab hi maanein jab description mein saaf likha ho. Pasand na aaye to WhatsApp par bata dein.'+wa('Mujhe product ki quality ke baare mein poochna hai');
 const tk=[...new Set(t.split(' ').filter(w=>w.length>=3&&!['kya','hai','hain','mein','aur','kaise','kitne','mujhe','chahiye','dikhao','dikhayen','koi','ahi','the','and','for'].includes(w)&&/^[a-z0-9\u0600-\u06ff]+$/.test(w)))].slice(0,3);
 if(tk.length){try{const r=await Promise.resolve(sb.from('products').select('id,title,price,soldout').eq('active',true).or(tk.map(w=>'title.ilike.%'+w+'%').join(',')).limit(3));
  if((r.data||[]).length)return 'Ye products mil gaye:<br>'+r.data.map(p=>'🛍️ <a href="product.html?id='+E(p.id)+'">'+E(p.title)+'</a> — Rs '+E(p.price)+(p.soldout?' (Sold Out)':'')).join('<br>')}catch(e){}}
 return 'Is sawal ka pakka jawab mere paas nahi, aur main andaza nahi lagana chahta.'+wa(q)}
async function ask(q){q=String(q||'').trim().slice(0,200);if(!q||busy)return;busy=true;add('u',E(q));I.value='';try{add('b',await reply(q))}catch(e){add('b','Kuch gadbad ho gayi. Dobara koshish karein.'+wa(q))}busy=false}
document.getElementById('mdf').onsubmit=e=>{e.preventDefault();ask(I.value)};
document.getElementById('mdc').onclick=e=>{const b=e.target.closest('button');if(b)ask(b.textContent.replace(/^[^\w\u0600-\u06ff]+/,''))};
document.getElementById('mdx').onclick=()=>{P.hidden=true};
add('b','Assalam o Alaikum! 😊 Main khud-kaar madadgar hoon. Neeche se sawal chunein ya likh kar poochein.');
window.MD={toggle(){P.hidden=!P.hidden;if(!P.hidden)setTimeout(()=>I.focus(),50)}};
})();
