/* =========================================================
   FUNKUY.COM — app.js (inti aplikasi)
   1. Utilitas, ikon, gambar produk
   2. State + simpan otomatis (localStorage)
   3. Router (#/, #/katalog, #/p/1, #/promo, #/pesanan, #/akun, ...)
   4. Komponen: kartu produk, filter, keranjang, notifikasi, bandingkan
   5. Halaman: beranda, katalog, detail produk, wishlist
   6. Aksi tombol (objek A) + event global
   ========================================================= */
'use strict';

/* ---------- 1. utilitas ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rp=n=>'Rp'+Math.round(n||0).toLocaleString('id-ID');
const rpk=n=>n>=1e6?String(+(n/1e6).toFixed(1)).replace('.',',')+'jt':Math.round(n/1e3)+'rb';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const has=(a,x)=>a.includes(x);
const tog=(a,x)=>{const i=a.indexOf(x);if(i<0)a.push(x);else a.splice(i,1);return i<0};
const now=()=>Date.now(),DAY=864e5,HR=36e5;
const tgl=t=>new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const jam=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const ago=t=>{const m=Math.floor((now()-t)/6e4);return m<1?'baru saja':m<60?m+' menit lalu':m<1440?Math.floor(m/60)+' jam lalu':Math.floor(m/1440)+' hari lalu'};
const fr=n=>(+n||0).toFixed(1).replace('.',',');
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const COLS=['pink','yel','grn','blu','pur','org'];
const ST=['Menunggu bayar','Dibayar','Dikemas','Dikirim','Tiba'],STC=['yel','blu','blu','pur','grn'];
const WA='https://wa.me/6281234567890',KEY='funkuy-v2',FREE=1e6;
const copy=t=>{try{navigator.clipboard.writeText(t)}catch(e){}};

const IC={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6"/>',
heart:'<path d="M12 20s-7-4.4-9-9.2C1.7 7.4 4 4 7.3 4c2 0 3.6 1.1 4.7 2.7C13.1 5.1 14.7 4 16.7 4 20 4 22.3 7.4 21 10.8 19 15.6 12 20 12 20z"/>',bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',truck:'<path d="M1 4h14v12H1zM15 9h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
shield:'<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',chev:'<path d="m9 6 6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',filter:'<path d="M3 5h18M6 12h12M10 19h4"/>',
grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
swap:'<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',home:'<path d="m3 11 9-8 9 8v10h-6v-6H9v6H3z"/>',tag:'<path d="M20 12 12 20 3 11V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
receipt:'<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',zap:'<path d="M13 2 3 14h8l-1 8 10-12h-8z"/>',refresh:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/>',
check:'<path d="m5 12 5 5L20 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',pin:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
wallet:'<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7V6a2 2 0 0 1 2-2h11v3M16 13h2"/>',print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/>',
link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
gift:'<rect x="3" y="8" width="18" height="5"/><path d="M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4 9 8 12 8zM12 8s2-5 4.5-4S15 8 12 8z"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
game:'<path d="M6 8h12a4 4 0 0 1 4 4l.5 4a2.5 2.5 0 0 1-4.3 2L16 16H8l-2.2 2A2.5 2.5 0 0 1 1.5 16L2 12a4 4 0 0 1 4-4z"/><path d="M7 11v4M5 13h4"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
up:'<path d="M12 19V5M5 12l7-7 7 7"/>'};
const ico=(n,c='')=>`<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;

/* gambar produk (SVG, tanpa file gambar) */
const ART={
tower:'<path d="M17 9c5-3 10-4 15-4v54c-6 0-11-1-15-4z"/><path d="M47 9c-5-3-10-4-15-4v54c6 0 11-1 15-4z"/><rect class="k" x="28" y="9" width="8" height="46" rx="2"/><circle class="a2" cx="32" cy="16" r="2"/>',
hand:'<path class="a2" d="M15 18h-4a8 8 0 0 0-8 8v14a8 8 0 0 0 8 8h4z"/><path class="a1" d="M49 18h4a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-4z"/><rect x="15" y="18" width="34" height="30" rx="2"/><rect class="k" x="19" y="22" width="26" height="22" rx="2"/><circle class="k" cx="9" cy="28" r="2.4"/><circle class="k" cx="55" cy="38" r="2.4"/>',
box:'<rect x="12" y="8" width="40" height="48" rx="6"/><circle class="k" cx="38" cy="24" r="9"/><rect class="k" x="18" y="46" width="12" height="3.5" rx="1.75"/><circle class="a4" cx="19" cy="15" r="2.2"/>',
disc:'<rect x="13" y="4" width="38" height="56" rx="5"/><path class="k" d="M18 4h28a5 5 0 0 1 5 5v8H13V9a5 5 0 0 1 5-5z"/><circle class="a3" cx="32" cy="38" r="12"/><circle cx="32" cy="38" r="3.5"/>',
cart:'<path d="M15 5h34v47l-6 7H21l-6-7z"/><rect class="a1" x="20" y="11" width="24" height="24" rx="3"/><path class="nf" d="M22 44h20M22 50h20"/>',
pad:'<path d="M17 19h30c8 0 12 6 13 14l2 12c1 6-6 10-11 5l-6-7H19l-6 7c-5 5-12 1-11-5l2-12c1-8 5-14 13-14z"/><path class="nf" d="M18 28v8M14 32h8" stroke-width="3.5"/><circle class="a1" cx="45" cy="28" r="2.6"/><circle class="a2" cx="51" cy="33" r="2.6"/><circle class="k" cx="25" cy="40" r="3.4"/><circle class="k" cx="39" cy="40" r="3.4"/>',
head:'<path class="nf" d="M13 38v-6a19 19 0 0 1 38 0v6" stroke-width="5"/><rect class="a1" x="6" y="33" width="15" height="23" rx="6"/><rect class="a1" x="43" y="33" width="15" height="23" rx="6"/><path class="nf" d="M21 52c4 6 10 7 13 7"/>',
mouse:'<rect x="17" y="5" width="30" height="54" rx="15"/><path class="nf" d="M32 5v19M17 24h30"/><rect class="a2" x="29.5" y="10" width="5" height="9" rx="2.5"/>',
kb:'<rect x="3" y="17" width="58" height="31" rx="5"/><path class="nf" d="M10 25h3M17 25h3M24 25h3M31 25h3M38 25h3M45 25h3M52 25h3M10 32h3M17 32h3M24 32h3M31 32h3M38 32h3M45 32h3M52 32h3M18 40h28" stroke-width="3.5"/><circle class="a1" cx="54" cy="40" r="2"/>'};
const DEFIC={Konsol:'tower',Kaset:'disc',Aksesori:'pad'};
const ARTIMG={tower:'img/produk/1.svg',hand:'img/produk/2.svg',box:'img/produk/3.svg',disc:'img/produk/4.svg',cart:'img/produk/5.svg',pad:'img/produk/6.svg',head:'img/produk/8.svg',mouse:'img/produk/10.svg',kb:'img/produk/16.svg'};
const svgK=(k,c='')=>`<svg class="art ${c}" viewBox="0 0 64 64" aria-hidden="true">${ART[k]||ART.pad}</svg>`;
const artK=(k,c='')=>ARTIMG[k]?`<img class="art pim ${c}" src="${ARTIMG[k]}" alt="" aria-hidden="true" draggable="false">`:svgK(k,c);
const pimg=p=>{if(!p)return'';if(p.img)return p.img;const o=typeof P0!='undefined'&&P0.find(x=>x.id==p.id);return o&&o.img||''};
const art=(p,c='')=>{const s=pimg(p);return s?`<img class="art pim ${c}" src="${esc(s)}" alt="" aria-hidden="true" draggable="false">`:artK(p.ic||DEFIC[p.cat],c)};
const bgi=p=>{const s=pimg(p);return s?` style="background-image:url('${s}')"`:''};
const th=(p,s='')=>`<div class="th c-${p.c} ${pimg(p)?'img':''} ${s}"${bgi(p)}>${pimg(p)?'':art(p)}</div>`;

/* ---------- 2. state + simpan otomatis ---------- */
const VCH=[
 {c:'FUNKUY10',d:150000,t:'Diskon Rp150.000',s:'Min. belanja Rp1.000.000',col:'pink',ok:(i,s)=>s>=1e6},
 {c:'BUNDLING',d:200000,t:'Diskon Rp200.000',s:'Paket konsol + kaset game',col:'blu',ok:i=>i.some(x=>x.p.cat=='Konsol')&&i.some(x=>x.p.cat=='Kaset')},
 {c:'HEMAT50',d:50000,t:'Diskon Rp50.000',s:'Min. belanja Rp500.000',col:'grn',ok:(i,s)=>s>=5e5},
 {c:'GAMER25',d:25000,t:'Diskon Rp25.000',s:'Ada kaset game di keranjang',col:'pur',ok:i=>i.some(x=>x.p.cat=='Kaset')}];
const K=[['JNE Reguler','Tiba 2–3 hari',18000,1],['J&T Express','Tiba 2–3 hari',17000,1],['SiCepat BEST','Tiba 1–2 hari',26000,0],['Kurir instan','Tiba hari ini · Jabodetabek',45000,0]];
const M=[['QRIS','Semua e-wallet dan m-banking','QR','yel'],['Virtual Account','BCA, Mandiri, BNI, BRI','VA','blu'],['E-wallet','GoPay, OVO, DANA, ShopeePay','EW','grn'],['PayLater / cicilan 0%','Mulai Rp450.000 per bulan','PL','pur'],['COD','Bayar di tempat, biaya Rp5.000','COD','org']];
const SHIP=[['Jakarta Selatan',17000,'2–3 hari'],['Bandung',22000,'2–3 hari'],['Surabaya',28000,'3–4 hari'],['Medan',39000,'4–6 hari'],['Luar Jawa lainnya',45000,'4–7 hari']];

function seed(){const t=now();return{v:2,cart:{},wish:[],notify:[],notifyP:[],cmp:[],recent:[],srch:[],pts:0,done:{},nid:240019,nidN:3,promo:'',trade:0,vch:0,user:null,theme:'',spin:'',view:'grid',pref:{wa:true,mail:false},
 orders:[],
 rev:[{p:1,s:5,t:'Original, segel rapi, packing kayu aman banget.',by:'Dimas',at:t-3*DAY,tags:['Original','Packing aman']},{p:1,s:5,t:'Pengiriman cepat, sehari sampai Bekasi.',by:'Sari',at:t-5*DAY,tags:['Pengiriman cepat']},{p:1,s:4,t:'Sesuai deskripsi, cuma dus luar agak penyok.',by:'Bayu',at:t-9*DAY,tags:[]},
  {p:4,s:5,t:'Kaset segel, region Asia. Mantap.',by:'Rani',at:t-4*DAY,tags:['Original']},{p:2,s:5,t:'Layar OLED-nya cakep, admin fast response.',by:'Nadia',at:t-2*DAY,tags:['Admin ramah']},{p:5,s:5,t:'Original, langsung main sama adik. Packing bubble tebal.',by:'Fikri',at:t-6*DAY,tags:['Packing aman']},
  {p:6,s:4,t:'Controller enak, warna sesuai foto.',by:'Ilham',at:t-8*DAY,tags:['Sesuai deskripsi']},{p:7,s:5,t:'Game wajib buat main bareng keluarga.',by:'Tasya',at:t-3*DAY,tags:[]},{p:13,s:5,t:'Packing bubble wrap tebal, aman sampai Makassar.',by:'Kevin',at:t-DAY,tags:['Packing aman','Original']}],
 addr:[],addrMain:0,
 notif:[],
 reqs:[]}}
let S,P;
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&d.S&&d.S.v==2){S=Object.assign(seed(),d.S);P=d.P}}catch(e){}
if(!S||!S.user){const th=S&&S.theme||'';S=seed();S.theme=th}
if(!Array.isArray(P)||!P.length)P=JSON.parse(JSON.stringify(P0));
if(typeof P0!='undefined')P.forEach(p=>{if(!p.img){const o=P0.find(x=>x.id==p.id);if(o&&o.img)p.img=o.img}});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({S,P}))}catch(e){}};
const syncFromP0=()=>{P=JSON.parse(JSON.stringify(P0));save();if(typeof render==='function')render()};
if(window.__sbLoaded)syncFromP0();else window.addEventListener('supabase:products-loaded',syncFromP0);

/* state sementara (tidak disimpan) */
const R={page:'home',arg:null,q:'',slide:0,gal:0,vr:{},qty:1,tab:'desk',rf:0,otab:'Semua',oq:'',rng:'7 hari',lt:'masuk',lim:12,hp:'Semua',fq:'',ship:'Jakarta Selatan',co:null,rv:null,rt:null,img:'',mod:'',dr:'',b:[],tr:{m:0,c:0,box:true},cek:''};
const F={pl:'Semua',cat:'Semua',genre:'Semua',min:0,max:1e7,sort:'terlaris',stok:false,disc:false};
const resetF=()=>Object.assign(F,{pl:'Semua',cat:'Semua',genre:'Semua',min:0,max:1e7,sort:'terlaris',stok:false,disc:false});

/* ---------- produk & keranjang ---------- */
const pid=i=>P.find(x=>x.id==i);
const vis=p=>p&&p.show!==false;
const pct=p=>p.o?Math.round((1-p.p/p.o)*100):0;
const ck=(id,v)=>id+'|'+(v||'');
const lk=k=>{const[i,v='']=String(k).split('|'),p=pid(i);return{p,v,price:p?p.p+((p.vp||{})[v]||0):0}};
const inCart=id=>Object.entries(S.cart).reduce((a,[k,q])=>a+(String(k).split('|')[0]==id?q:0),0);
const revOf=id=>S.rev.filter(r=>r.p==id);
const rating=p=>{const r=revOf(p.id);return r.length?(p.r*20+r.reduce((a,x)=>a+x.s,0))/(20+r.length):p.r||0};
const curV=p=>R.vr[p.id]??((p.v||[])[0]||'');
const pts=total=>Math.floor(total/50000);
function tot(){let sub=0,save=0;const items=Object.entries(S.cart).map(([k,q])=>{const l=lk(k);if(!l.p)return null;sub+=l.price*q;if(l.p.o)save+=(l.p.o-l.p.p)*q;return{...l,k,q}}).filter(Boolean);
 let d=0;const V=VCH.find(v=>v.c==S.promo);if(V&&V.ok(items,sub))d=V.d;
 return{items,sub,d,save,n:items.reduce((a,i)=>a+i.q,0),net:Math.max(0,sub-d-S.trade-S.vch)}}
function addCart(id,v,q=1,silent,src){const p=pid(id);if(!p)return false;if(v==null)v=(p.v||[])[0]||'';
 if(inCart(id)+q>p.s){toast(p.s?`Stok tersisa ${p.s}, di keranjang sudah ${inCart(id)}`:'Stok habis');return false}
 const k=ck(id,v);fly(src);S.cart[k]=(S.cart[k]||0)+q;if(!silent)toast(`${p.n} masuk keranjang`,['Lihat keranjang','cart']);bump('#cc');render();return true}
function applyPromo(c){c=(c||'').trim().toUpperCase();if(!c)return;const V=VCH.find(v=>v.c==c);if(!V)return toast('Kode promo tidak dikenal');S.promo=c;const t=tot();toast(t.d?`${c} dipakai, hemat ${rp(t.d)}`:`${c} disimpan. Syarat: ${V.s}`);render()}
function notify(ic,t,s,go,c){S.notif.unshift({id:++S.nidN,ic,t,s,go,c,at:now(),read:0});S.notif=S.notif.slice(0,30);bump('#nb')}
function list(){const ws=R.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const r=P.filter(p=>vis(p)&&(F.pl=='Semua'||p.pl==F.pl)&&(F.cat=='Semua'||p.cat==F.cat)&&(F.genre=='Semua'||p.g==F.genre)&&p.p>=F.min&&p.p<=F.max&&(!F.stok||p.s>0)&&(!F.disc||p.o)&&match(p,ws));
 const so={terlaris:(a,b)=>b.sold-a.sold,murah:(a,b)=>a.p-b.p,mahal:(a,b)=>b.p-a.p,baru:(a,b)=>b.id-a.id,rating:(a,b)=>rating(b)-rating(a),diskon:(a,b)=>pct(b)-pct(a)}[F.sort];return so?r.sort(so):r}
const match=(p,ws)=>{const h=[p.n,p.pl,p.cat,p.g,p.k].join(' ').toLowerCase();return ws.every(w=>h.includes(w))};

/* ---------- 3. router ---------- */
const ROUTES={'':'home',katalog:'katalog',p:'p',promo:'promo',pesanan:'pesanan',akun:'akun',wishlist:'wish',lab:'lab',bantuan:'bantuan',login:'login'};
const pages={};
function go(h){h=h=='home'?'':h;const t='#/'+h;if(location.hash==t||(t=='#/'&&!location.hash))route();else location.hash=t}
function route(){const h=location.hash.replace(/^#\/?/,'').split('/');R.page=ROUTES[h[0]||'']||'home';R.arg=h[1]?decodeURIComponent(h[1]):null;
 if(R.page=='p'){const id=+R.arg;S.recent=[id,...S.recent.filter(x=>x!=id)].slice(0,10);R.gal=0;R.qty=1;R.tab='desk';R.rf=0}
 closeAll();render();const mn=$('#main');mn.classList.remove('pgin');void mn.offsetWidth;mn.classList.add('pgin');const de=document.documentElement;de.style.scrollBehavior='auto';window.scrollTo(0,0);de.style.scrollBehavior=''}
function render(){const f=pages[R.page]||pages.home;$('#main').innerHTML=f(R.arg);document.title=(R.page=='home'?'':(TITLES[R.page]||'')+' · ')+'FUNKUY.COM – Toko Game Original';chrome();hooks();save()}
const TITLES={katalog:'Katalog',promo:'Promo',pesanan:'Pesanan saya',akun:'Akun',wish:'Wishlist',lab:'Funkuy Lab',bantuan:'Bantuan',login:'Masuk'};
const isDark=()=>S.theme?S.theme=='dark':matchMedia('(prefers-color-scheme: dark)').matches;
function applyTheme(){const d=document.documentElement;if(S.theme)d.dataset.theme=S.theme;else delete d.dataset.theme}
function chrome(){const t=tot(),un=S.notif.filter(n=>!n.read).length,ao=S.orders.filter(o=>!o.batal&&!o.retur&&o.st<4).length;
 $('#cc').textContent=t.n||'';$('#nb').textContent=un||'';$('#wb').textContent=S.wish.length||'';$('#ob').textContent=ao||'';
 const key=R.page=='katalog'&&F.cat!='Semua'&&F.pl=='Semua'&&!R.q?'cat:'+F.cat:({p:'katalog',wish:'akun',login:'akun'}[R.page]||R.page);
 $$('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav==key));
 $('#thb').innerHTML=ico(isDark()?'sun':'moon');
 $('#av').innerHTML=S.user?`<b>${esc(S.user.nama[0].toUpperCase())}</b>`:ico('user');
 cmpbar();document.body.classList.toggle('has-mbar',R.page=='p');
 if($('#drawer').classList.contains('on'))$('#dm').innerHTML=R.dr=='notif'?notifH():cartH()}
function hooks(){tick();const hs=$('#hs');if(hs){hs.onmouseenter=()=>R.hov=1;hs.onmouseleave=()=>R.hov=0;let x0=null;hs.ontouchstart=e=>x0=e.touches[0].clientX;hs.ontouchend=e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){R.slide=(R.slide+(dx<0?1:-1)+SLIDES.length)%SLIDES.length;setSlide()}x0=null}}
 juice();if(typeof hooksX=='function')hooksX()}

/* ---------- UI umum ---------- */
function toast(t,act){const e=$('#toast');e.innerHTML=`<span>${esc(t)}</span>${act?`<button data-a="${act[1]}" data-p="${act[2]||''}">${act[0]}</button>`:''}`;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800)}
function bump(s){const e=$(s);if(!e)return;e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function modal(h,cls='',name=''){const m=$('#mm');m.className='md '+cls;m.innerHTML=h;R.mod=name;$('#modal').classList.add('on');document.body.classList.add('lock')}
function closeModal(){$('#modal').classList.remove('on');R.mod='';R.fm=0;if(!$('#drawer').classList.contains('on'))document.body.classList.remove('lock')}
function drawer(k){R.dr=k;$('#dm').innerHTML=k=='notif'?notifH():cartH();$('#drawer').classList.add('on');document.body.classList.add('lock');hideSug()}
function closeDrawer(){$('#drawer').classList.remove('on');if(!$('#modal').classList.contains('on'))document.body.classList.remove('lock')}
function closeAll(){closeModal();closeDrawer();hideSug()}
const mh=t=>`<div class="mh"><h2>${t}</h2><button class="x" data-a="mclose" aria-label="Tutup">${ico('x')}</button></div>`;
const mhd=t=>`<div class="mh"><h2>${t}</h2><button class="x" data-a="close" aria-label="Tutup">${ico('x')}</button></div>`;
const crumb=(...a)=>`<nav class="crumb" aria-label="Breadcrumb"><a href="#/">${ico('home','sm')} Beranda</a>${a.map((x,i)=>`${ico('chev','sm')}${i<a.length-1&&Array.isArray(x)?`<a data-a="${x[1]}" data-v="${x[2]||''}" data-p="${x[2]||''}">${esc(x[0])}</a>`:`<span>${esc(Array.isArray(x)?x[0]:x)}</span>`}`).join('')}</nav>`;
const steps=n=>`<div class="steps">${['Keranjang','Alamat & kurir','Bayar'].map((t,i)=>`${i?`<span class="ln ${i<=n?'done':''}"></span>`:''}<span class="s ${i<n?'done':i==n?'on':''}"><i>${i<n?'✓':i+1}</i><span class="hide-s">${t}</span></span>`).join('')}</div>`;
const ro=(on,a,i,t,s,r='')=>`<button class="opt ${on?'on':''}" data-a="${a}" data-i="${i}"><span class="rad"></span><span style="flex:1;line-height:1.3"><b class="f">${t}</b>${s?`<br><small class="note">${s}</small>`:''}</span>${r}</button>`;
const chk=(on,a,k,t)=>`<button class="chk ${on?'on':''}" data-a="${a}" data-k="${k}"><span class="bx">${on?'✓':''}</span>${t}</button>`;
const midnight=()=>{const d=new Date();d.setHours(24,0,0,0);return+d};
function tick(){$$('[data-cd]').forEach(e=>{const k=e.dataset.cd,end=k=='flash'?midnight():+k,s=Math.max(0,Math.floor((end-now())/1e3)),v=[s/3600|0,s/60%60|0,s%60].map(x=>String(x).padStart(2,'0'));e.innerHTML=v.map(x=>`<i>${x}</i>`).join('<b>:</b>')})}

/* ---------- 4. komponen ---------- */
function card(p,flash){const off=pct(p),on=has(S.wish,p.id),cm=has(S.cmp,p.id),r=rating(p),sp=clamp(Math.round(p.sold/(p.sold+p.s*6)*100),12,96);
 return`<article class="card ${p.s?'':'out'}">
 <div class="tile c-${p.c} ${pimg(p)?'img':''}"${bgi(p)} data-a="open" data-id="${p.id}" role="link" aria-label="${esc(p.n)}">${pimg(p)?'':`<span class="lt-w">${esc(p.n[0])}</span>${art(p)}`}
  <div class="tags">${off?`<em class="tg pink">−${off}%</em>`:''}${p.tag&&p.tag!='Hemat'?`<em class="tg ${p.tag=='Baru'?'grn':''}">${p.tag}</em>`:''}${p.s==0?'<em class="tg ink">Stok habis</em>':''}</div>
  <button class="fav ${on?'on':''}" data-a="wish" data-id="${p.id}" aria-label="${on?'Hapus dari':'Simpan ke'} wishlist" aria-pressed="${on}">${ico('heart')}</button></div>
 <div class="ci"><small class="meta">${esc(p.pl)} · ${esc(p.cat)}${p.g?' · '+esc(p.g):''}</small>
  <b class="nm" data-a="open" data-id="${p.id}">${esc(p.n)}</b>
  <div class="rt"><span class="st">★</span><b>${fr(r)}</b><span>· ${p.sold} terjual</span></div>
  <div class="pr">${rp(p.p)}${p.o?`<span class="old">${rp(p.o)}</span>`:''}</div>
  ${flash&&p.s?`<div class="sold"><div class="pb"><i style="width:${sp}%"></i></div><span>${sp}% terjual · sisa ${p.s}</span></div>`:`<small class="stk-l ${p.s&&p.s<=4?'low':''}">${p.s?(p.s<=4?'Sisa '+p.s+' · segera habis':'Stok '+p.s+' · siap kirim hari ini'):'Kabari saat restock'}</small>`}
  <div class="ca"><button class="b y s" data-a="${p.s?'add':'open'}" data-id="${p.id}">${p.s?ico('plus','sm')+' Keranjang':ico('bell','sm')+' Ingatkan saya'}</button><button class="b s ic ${cm?'on':''}" data-a="cmp" data-id="${p.id}" title="Bandingkan" aria-label="Bandingkan" aria-pressed="${cm}">${ico('swap','sm')}</button></div></div></article>`}
const miniRow=p=>`<div class="line">${th(p,'sm')}<div style="flex:1;min-width:0"><b class="f ell" data-a="open" data-id="${p.id}" style="cursor:pointer">${esc(p.n)}</b><small class="pr s">${rp(p.p)}</small></div>${p.s?`<button class="b xs y" data-a="add" data-id="${p.id}">${ico('plus','sm')}</button>`:''}</div>`;
const sumRows=(t,x=[])=>{const r=[['Subtotal ('+t.n+' barang)',rp(t.sub)]];if(t.d)r.push(['Diskon '+S.promo,'−'+rp(t.d)]);if(S.trade)r.push([`Tukar tambah <button class="lnk xs" data-a="tradex">lepas</button>`,'−'+rp(S.trade)]);if(S.vch)r.push(['Voucher poin','−'+rp(S.vch)]);return`<div class="sums">${[...r,...x].map(([a,b])=>`<div class="sum"><span>${a}</span><span>${b}</span></div>`).join('')}</div>`};

function cartH(){const t=tot(),need=FREE-t.sub;
 if(!t.items.length)return mhd('Keranjang')+`<div class="empty"><div class="big">${ico('cart')}</div><h3>Keranjang masih kosong</h3><p class="note">Yuk isi dengan game dan gear favoritmu.</p><button class="b y" data-a="shop">Mulai belanja</button></div>`+(S.wish.length?`<b class="f">Dari wishlist kamu</b>`+S.wish.slice(0,3).map(pid).filter(Boolean).map(miniRow).join(''):'');
 const V=VCH.find(v=>v.c==S.promo),recs=P.filter(p=>vis(p)&&p.s>0&&!inCart(p.id)&&p.cat=='Aksesori'&&t.items.some(i=>i.p.pl==p.pl)).sort((a,b)=>b.sold-a.sold).slice(0,2);
 return mhd(`Keranjang <small class="note">(${t.n})</small>`)+steps(0)+
 `<div class="ship-p lt ${need<=0?'ok':''}">${ico('truck')}<div style="flex:1;display:flex;flex-direction:column;gap:6px"><b class="f">${need>0?`Tambah ${rp(need)} lagi, gratis ongkir!`:'Yeay, gratis ongkir reguler!'}</b><div class="pb"><i style="width:${Math.min(100,t.sub/FREE*100)}%"></i></div></div></div><div>`+
 t.items.map(({p,v,k,q,price})=>`<div class="cl">${th(p)}<div class="cl-i"><b class="f ell2" data-a="open" data-id="${p.id}">${esc(p.n)}</b>${v?`<small class="note">Varian: ${esc(v)}</small>`:''}<div class="row"><span class="pr s">${rp(price*q)}</span><div class="qty s"><button data-a="dec" data-k="${k}" aria-label="Kurangi">−</button><b>${q}</b><button data-a="inc" data-k="${k}" aria-label="Tambah">+</button></div></div><div class="bar"><button class="lnk xs" data-a="later" data-k="${k}">Simpan ke wishlist</button><button class="lnk xs" data-a="rmv" data-k="${k}">Hapus</button></div></div></div>`).join('')+
 `</div><div class="box"><b class="f">${ico('tag','sm')} Kode promo</b>${S.promo?`<div class="pc-on ${t.d?'':'warn'}"><div style="flex:1"><b class="f">${esc(S.promo)}</b><small>${t.d?'Hemat '+rp(t.d):'Belum memenuhi syarat: '+(V?V.s:'')}</small></div><button class="b xs" data-a="promox">Lepas</button></div>`:`<form class="row" data-sub="promo"><input class="in s" name="pc" placeholder="Masukkan kode" autocomplete="off" aria-label="Kode promo"><button class="b y s">Pakai</button></form>`}<div class="bar">${VCH.map(v=>`<button class="chip sm ${S.promo==v.c?'on':''}" data-a="pcode" data-v="${v.c}">${v.c}</button>`).join('')}</div></div>`+
 sumRows(t)+`<div class="tot"><span>Total</span><span>${rp(t.net)}</span></div>${t.save||t.d?`<span class="save">Kamu hemat ${rp(t.save+t.d)} 🎉</span>`:''}<button class="b y full" data-a="co">Checkout ${ico('chev')}</button><p class="note center" style="display:flex;gap:6px;align-items:center">${ico('lock','sm')} Pembayaran aman · ongkir dihitung saat checkout</p>`+
 (recs.length?`<b class="f">Lengkapi setupmu</b>`+recs.map(miniRow).join(''):'')}

function notifH(){const un=S.notif.filter(n=>!n.read).length;return mhd('Notifikasi')+(S.notif.length?`<div class="row"><small class="note">${un} belum dibaca</small>${un?`<button class="lnk xs" data-a="nread">Tandai semua dibaca</button>`:''}</div>`+S.notif.map(n=>`<div class="nt ${n.read?'':'unread'}" data-a="nopen" data-i="${n.id}"><span class="tic c-${n.c||'yel'}">${ico(n.ic)}</span><div style="flex:1;min-width:0"><b class="f">${esc(n.t)}</b><small class="note">${esc(n.s)}</small><small class="note">${ago(n.at)}</small></div></div>`).join('')+`<button class="b s ghost" data-a="nclr">Hapus semua notifikasi</button>`:`<div class="empty"><div class="big">${ico('bell')}</div><h3>Belum ada notifikasi</h3><p class="note">Update pesanan dan promo akan muncul di sini.</p></div>`)}

function cmpbar(){const b=$('#cmpbar'),ps=S.cmp.map(pid).filter(Boolean);b.classList.toggle('on',ps.length>0);b.innerHTML=ps.length?`<div class="bar" style="flex-wrap:nowrap">${ps.map(p=>th(p,'sm')).join('')}${'<div class="th sm ph">+</div>'.repeat(3-ps.length)}</div><button class="b y s" data-a="cmpopen" ${ps.length<2?'disabled':''}>Bandingkan (${ps.length})</button><button class="b s ic" data-a="cmpclr" aria-label="Kosongkan perbandingan">${ico('x','sm')}</button>`:''}
function cmpM(){const ps=S.cmp.map(pid).filter(Boolean);if(ps.length<2){closeModal();return toast('Pilih minimal 2 produk untuk dibandingkan')}
 const keys=[...new Set(ps.flatMap(p=>Object.keys(p.spec||{})))],best=Math.min(...ps.map(p=>p.p)),br=Math.max(...ps.map(rating));
 const rows=[['Harga',p=>`<b class="pr s">${rp(p.p)}</b>${p.p==best?' <span class="tg grn">Termurah</span>':''}`],['Rating',p=>`<span class="st">★</span> ${fr(rating(p))}${rating(p)==br?' <span class="tg">Terbaik</span>':''}`],['Terjual',p=>p.sold+'+'],['Stok',p=>p.s?p.s+' unit':'<span class="low">Habis</span>'],['Platform',p=>esc(p.pl)],['Kategori',p=>esc(p.cat)],...keys.map(k=>[esc(k),p=>esc((p.spec||{})[k]||'—')])];
 modal(mh(ico('swap')+' Bandingkan produk')+`<div class="cmpt" style="--n:${ps.length}"><div></div>${ps.map(p=>`<div class="cmph">${th(p,'lg')}<b class="f" data-a="open" data-id="${p.id}" style="cursor:pointer">${esc(p.n)}</b><button class="lnk xs" data-a="cmp" data-id="${p.id}">Hapus</button></div>`).join('')}${rows.map(([l,f])=>`<div class="lb">${l}</div>${ps.map(p=>`<div>${f(p)}</div>`).join('')}`).join('')}<div></div>${ps.map(p=>`<div><button class="b y s" data-a="${p.s?'add':'open'}" data-id="${p.id}">${p.s?'+ Keranjang':'Lihat'}</button></div>`).join('')}</div>`,'wide','cmp')}

/* filter panel (dipakai di sidebar katalog & modal filter HP) */
const fchip=(k,x)=>`<button class="chip sm ${F[k]==x?'on':''}" data-a="fc" data-k="${k}" data-v="${esc(x)}">${esc(x)}</button>`;
const PRS=[['Semua harga',0,1e7],['< Rp500rb',0,5e5],['Rp500rb–1jt',5e5,1e6],['Rp1–5jt',1e6,5e6],['> Rp5jt',5e6,1e7]];
function fpanel(){const gen=['Semua',...new Set(P.filter(p=>vis(p)&&p.g).map(p=>p.g))];
 return`<div class="fgp"><h4>Platform</h4><div class="bar">${['Semua','PlayStation','Nintendo','Xbox','PC'].map(x=>fchip('pl',x)).join('')}</div></div>
 <div class="fgp"><h4>Kategori</h4><div class="bar">${['Semua','Konsol','Kaset','Aksesori'].map(x=>fchip('cat',x)).join('')}</div></div>
 <div class="fgp"><h4>Genre</h4><div class="bar">${gen.map(x=>fchip('genre',x)).join('')}</div></div>
 <div class="fgp"><h4>Rentang harga</h4><div class="bar">${PRS.map(([t,a,b])=>`<button class="chip sm ${F.min==a&&F.max==b?'on':''}" data-a="fpr" data-min="${a}" data-max="${b}">${t}</button>`).join('')}</div>
  <div class="two" style="margin-top:10px"><input class="in s" type="number" min="0" placeholder="Min" value="${F.min||''}" data-ch="fmin" aria-label="Harga minimum"><input class="in s" type="number" min="0" placeholder="Maks" value="${F.max<1e7?F.max:''}" data-ch="fmax" aria-label="Harga maksimum"></div></div>
 <div class="col" style="gap:10px">${chk(F.stok,'ftog','stok','Hanya stok tersedia')}${chk(F.disc,'ftog','disc','Sedang diskon')}</div>
 <button class="b s ghost" data-a="freset">${ico('refresh','sm')} Reset filter</button>`}
function activeF(){const a=[];if(R.q)a.push(['q','“'+R.q+'”']);['pl','cat','genre'].forEach(k=>F[k]!='Semua'&&a.push([k,F[k]]));if(F.min||F.max<1e7)a.push(['harga',rpk(F.min)+' – '+(F.max<1e7?rpk(F.max):'∞')]);if(F.stok)a.push(['stok','Stok tersedia']);if(F.disc)a.push(['disc','Diskon']);return a}
const SORTS=[['terlaris','Terlaris'],['rating','Rating tertinggi'],['diskon','Diskon terbesar'],['murah','Harga terendah'],['mahal','Harga tertinggi'],['baru','Terbaru']];
const sortSel=()=>`<select data-ch="sort" aria-label="Urutkan">${SORTS.map(([v,t])=>`<option value="${v}" ${F.sort==v?'selected':''}>Urutkan: ${t}</option>`).join('')}</select>`;

/* pencarian dengan saran */
const hl=(n,q)=>{const i=n.toLowerCase().indexOf(q);return i<0||!q?esc(n):esc(n.slice(0,i))+'<mark>'+esc(n.slice(i,i+q.length))+'</mark>'+esc(n.slice(i+q.length))};
function sug(){const q=$('#q').value.trim().toLowerCase(),b=$('#sug');let h='';
 if(!q)h=(S.srch.length?`<h6>Terakhir dicari <button type="button" class="lnk xs" data-a="srchclr">Hapus</button></h6>`+S.srch.map(s=>`<div class="si" data-a="srch" data-v="${esc(s)}">${ico('clock','sm')} ${esc(s)}</div>`).join(''):'')+`<h6>Pencarian populer</h6><div class="bar" style="padding:4px 8px 8px">${['PS5','Switch OLED','Elden Ring','Mario Kart','DualSense','Keyboard'].map(s=>`<button type="button" class="chip sm" data-a="srch" data-v="${s}">${s}</button>`).join('')}</div>`;
 else{const ws=q.split(/\s+/),r=P.filter(p=>vis(p)&&match(p,ws)).sort((a,b)=>b.sold-a.sold).slice(0,6);
  h=r.length?`<h6>Produk</h6>`+r.map(p=>`<div class="si" data-a="open" data-id="${p.id}">${th(p,'sm')}<div style="flex:1;min-width:0"><b class="f ell">${hl(p.n,q)}</b><small class="note">${esc(p.pl)} · ${esc(p.cat)}${p.s?'':' · habis'}</small></div><b class="pr s">${rp(p.p)}</b></div>`).join('')+`<div class="si all" data-a="srch" data-v="${esc(q)}">${ico('search','sm')} Lihat semua hasil “${esc(q)}”</div>`:`<p class="note" style="padding:12px">Tidak ada produk untuk “${esc(q)}”. Coba kata kunci lain.</p>`}
 b.innerHTML=h;b.classList.add('on')}
const hideSug=()=>{const b=$('#sug');if(b)b.classList.remove('on')};
function doSearch(v){R.q=(v||'').trim();$('#q').value=R.q;$('#srch').classList.toggle('has',!!R.q);if(R.q)S.srch=[R.q,...S.srch.filter(x=>x!=R.q)].slice(0,5);R.lim=12;hideSug();$('#q').blur();go('katalog')}

/* ---------- 5. halaman ---------- */
const SLIDES=[
 {c:'pink',eb:'✦ 100% original · garansi resmi',h:'Game original,<br><span class="mk">stok pasti.</span>',p:'Konsol, kaset, dan gear bergaransi resmi. Kirim ke seluruh Indonesia dengan packing ekstra aman.',b:[['Belanja sekarang','shop','','y'],['Lihat promo','go','promo','']],a:['tower','pad','disc'],st:'100%<br>ORI'},
 {c:'blu',eb:'↻ Tukar tambah',h:'Konsol lama?<br><span class="mk">Tukar, upgrade!</span>',p:'Hitung estimasi nilai konsol lamamu dalam 10 detik, potongannya langsung masuk keranjang.',b:[['Hitung tukar tambah','go','lab','y']],a:['box','hand','pad'],st:'Hemat<br>s.d. 2,4jt'},
 {c:'pur',eb:'▣ Rakit paket',h:'Konsol + game + gear,<br><span class="mk">lebih hemat.</span>',p:'Pilih konsol + game + gear sekaligus, voucher BUNDLING Rp200.000 langsung terpasang.',b:[['Rakit paket','go','lab','y'],['Pakai BUNDLING','pcode','BUNDLING','']],a:['hand','cart','head'],st:'−Rp<br>200rb'}];
function setSlide(){const t=$('.hs-track');if(!t)return;t.style.transform=`translateX(-${R.slide*100}%)`;$$('.dots button').forEach((b,i)=>b.classList.toggle('on',i==R.slide));$$('.slide').forEach((s,i)=>{s.setAttribute('aria-hidden',i!=R.slide);s.classList.toggle('act',i==R.slide)})}
const CATS=[['Konsol','tower','blu'],['Kaset','disc','pink'],['Aksesori','pad','pur'],['PlayStation','tower','blu'],['Nintendo','hand','org'],['Xbox','box','grn'],['PC','kb','yel']];
const TRUST=[['shield','100% original','Garansi uang kembali','grn'],['truck','Gratis ongkir','Min. belanja Rp1jt','blu'],['box','Packing ekstra','Kayu + bubble + asuransi','yel'],['wallet','Cicilan 0%','PayLater s.d. 12 bulan','pur']];
const sec=(t,sub,right='')=>`<div class="sec-h"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>${right}</div>`;

/* ---------- efek eye-catching ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DECO=`<svg class="dc d1" viewBox="0 0 24 24"><path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></svg><svg class="dc d2" viewBox="0 0 24 24"><path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></svg><i class="dc d3"></i><i class="dc d4"></i><svg class="dc d5" viewBox="0 0 60 16"><path d="M2 12 10 4l8 8 8-8 8 8 8-8 8 8 8-8"/></svg>`;
const ring=(t,id)=>`<svg class="ringt" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${id}" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text textLength="488" lengthAdjust="spacing"><textPath href="#${id}">${t}${t}</textPath></text></svg>`;
const xband=()=>{const w=['100% ORIGINAL','GARANSI RESMI','PACKING KAYU','CICILAN 0%','GRATIS ONGKIR','TUKAR TAMBAH'],row=c=>`<div class="mq2 ${c}">${[...w,...w,...w].map(x=>`<span>${x}</span>`).join('')}</div>`;return`<div class="xband" aria-hidden="true"><div class="xb b">${row('rev')}</div><div class="xb a">${row('')}</div></div>`};
function spot(V){const sp=V.filter(p=>p.s>0&&p.cat=='Kaset').sort((a,b)=>rating(b)-rating(a)||b.sold-a.sold)[0];if(!sp)return'';
 return`<section class="spot"><div class="rays"></div><div class="spot-art"><div class="sa-c c-${sp.c}">${art(sp)}</div>${ring('GAME OF THE WEEK ✦ GAME OF THE WEEK ✦ ','rgs')}</div><div class="spot-i"><span class="eb">★ Game of the week</span><h2>${esc(sp.n)}</h2><p>${esc(sp.d)}</p><div class="bar"><span class="chip sm on">${esc(sp.pl)}</span>${sp.g?`<span class="chip sm">${esc(sp.g)}</span>`:''}<span class="chip sm"><span class="st">★</span> ${fr(rating(sp))} · ${sp.sold} terjual</span></div><div class="pr xl">${rp(sp.p)}${sp.o?`<span class="old">${rp(sp.o)}</span>`:''}</div><div class="bar"><button class="b y" data-a="add" data-id="${sp.id}">${ico('plus','sm')} Keranjang</button><button class="b" data-a="open" data-id="${sp.id}">Lihat detail ${ico('chev','sm')}</button></div></div></section>`}
const statb=()=>`<section class="statb">${[[50000,0,'+','gamer sudah belanja','pink','user'],[4.9,1,' ★','rating rata-rata','yel','star'],[34,0,' kota','jangkauan kirim','grn','truck'],[100,0,'%','produk original','blu','shield']].map(([n,d,s,t,c,i])=>`<div class="c-${c} lt">${ico(i)}<b data-count="${n}" data-dec="${d}" data-suf="${s}">${d?fr(n):n.toLocaleString('id-ID')}${s}</b><small>${t}</small></div>`).join('')}</section>`;
function fly(src){if(RM||!src||!src.closest)return;const host=src.closest('.card,.pd,.fbt,.line,.cl,.mini,.spot,.cmph')||src,a=host.querySelector('.art,.th'),tg=$('.hbt.cart');if(!a||!tg)return;
 const r=a.getBoundingClientRect(),t=tg.getBoundingClientRect();if(!r.width)return;const c=a.cloneNode(true);Object.assign(c.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',zIndex:120,pointerEvents:'none',margin:0,rotate:'0deg'});document.body.appendChild(c);
 const dx=t.left+t.width/2-r.left-r.width/2,dy=t.top+t.height/2-r.top-r.height/2;
 c.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:`translate(${dx*.45}px,${dy*.45-140}px) scale(.75) rotate(-25deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.12) rotate(-60deg)`,opacity:.5}],{duration:800,easing:'cubic-bezier(.45,0,.55,1)'}).onfinish=()=>{c.remove();bump('.hbt.cart')}}
let IO=null;
function juice(){if(RM)return;
 if('IntersectionObserver' in window){IO&&IO.disconnect();IO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('in');IO.unobserve(el);setTimeout(()=>el.classList.remove('rvl','in'),900)}),{rootMargin:'0px 0px -6% 0px'});
  let i=0;$$('#main .sec-h,#main .card,#main .cat,#main .pban,#main .tq,#main .spot,#main .statb>div,#main .news,#main .tik,#main .oc,#main .lab>.sec,#main .mi,#main .stat,#main .fbt,#main .xband').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add('rvl');el.style.setProperty('--d',(i++%5)*70+'ms');IO.observe(el)});
  $$('#main [data-count]').forEach(el=>{const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const to=+el.dataset.count,d=+el.dataset.dec,s=el.dataset.suf,t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/1500),v=to*(1-Math.pow(1-k,3));el.textContent=(d?v.toFixed(d).replace('.',','):Math.round(v).toLocaleString('id-ID'))+s;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)});io.observe(el)})}
 if(matchMedia('(hover: hover)').matches)$$('#main .card,#main .spot-art').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--mx',x.toFixed(3));c.style.setProperty('--my',y.toFixed(3));c.classList.add('tlt')};c.onmouseleave=()=>{c.classList.remove('tlt');c.style.removeProperty('--mx');c.style.removeProperty('--my')}})}
window.addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);document.body.style.setProperty('--sp',(p*100).toFixed(1)+'%')},{passive:true});

pages.home=()=>{const V=P.filter(vis),fl=V.filter(p=>p.o).sort((a,b)=>pct(b)-pct(a)),top=V.filter(p=>R.hp=='Semua'||p.pl==R.hp).sort((a,b)=>b.sold-a.sold).slice(0,10),nw=[...V].sort((a,b)=>b.id-a.id).slice(0,8),rc=S.recent.map(pid).filter(vis).slice(0,8),tq=S.rev.filter(r=>r.t.length>25).slice(0,3);
 return`<section class="hero">
 <div class="hs" id="hs" aria-roledescription="carousel"><div class="hs-track" style="transform:translateX(-${R.slide*100}%)">${SLIDES.map((s,i)=>`<div class="slide c-${s.c} lt ${i==R.slide?'act':''}" aria-hidden="${i!=R.slide}">${DECO}<div class="sl-t"><span class="eb">${s.eb}</span><h1>${s.h}</h1><p>${s.p}</p><div class="bar">${s.b.map(([t,a,v,c])=>`<button class="b ${c}" data-a="${a}" data-p="${v}" data-v="${v}">${t}</button>`).join('')}</div></div><div class="hart">${s.a.map((k,j)=>artK(k,'a'+(j+1))).join('')}<span class="stk">${ring('ORIGINAL ✦ GARANSI RESMI ✦ ','rh'+i)}<b>${s.st}</b></span></div></div>`).join('')}</div>
  <div class="hs-nav"><div class="dots">${SLIDES.map((_,i)=>`<button class="${i==R.slide?'on':''}" data-a="dot" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('')}</div><button class="ar l" data-a="slide" data-n="-1" aria-label="Sebelumnya">${ico('chev')}</button><button class="ar" data-a="slide" data-n="1" aria-label="Berikutnya">${ico('chev')}</button></div></div>
 <aside class="flash c-blu lt"><h3>${ico('zap')} Flash sale</h3><div><small class="f">Berakhir dalam</small><div class="cdb" data-cd="flash"></div></div>${fl.slice(0,2).map(p=>`<div class="mini" data-a="open" data-id="${p.id}">${th(p,'sm')}<div style="flex:1;min-width:0"><b class="f ell">${esc(p.n)}</b><span class="pr">${rp(p.p)} <em class="tg pink">−${pct(p)}%</em></span></div></div>`).join('')}<button class="b" data-a="go" data-p="promo">Lihat semua promo ${ico('chev','sm')}</button></aside>
 </section>
 <div class="trust4">${TRUST.map(([i,t,s,c])=>`<div><span class="tic c-${c}">${ico(i)}</span><div><b>${t}</b><small>${s}</small></div></div>`).join('')}</div>
 ${xband()}
 ${sec('Belanja per <span class="hl">kategori</span>','')}
 <div class="cats">${CATS.map(([n,i,c])=>`<div class="cat" data-a="cat" data-v="${n}" role="link" tabindex="0"><span class="ct c-${c}">${artK(i)}</span><b>${n}</b><small>${P.filter(p=>vis(p)&&(p.cat==n||p.pl==n)).length} produk</small></div>`).join('')}</div>
 ${sec(ico('zap')+' Flash sale','Harga balik normal tengah malam.',`<div class="bar"><div class="cdb sm" data-cd="flash"></div><button class="b s" data-a="go" data-p="promo">Lihat semua</button></div>`)}
 <div class="rowx">${fl.map(p=>card(p,1)).join('')}</div>
 ${spot(V)}
 <div class="pro3">
  <div class="pban c-org lt" data-a="go" data-p="lab"><span class="eb">↻ Tukar tambah</span><h3>Konsol lama jadi potongan harga</h3><span class="go">Hitung sekarang ${ico('chev','sm')}</span>${artK('box')}</div>
  <div class="pban c-grn lt" data-a="go" data-p="lab"><span class="eb">▣ Bundling</span><h3>Rakit paket, potong Rp200rb</h3><span class="go">Rakit paket ${ico('chev','sm')}</span>${artK('hand')}</div>
  <div class="pban c-pur lt" data-a="go" data-p="lab"><span class="eb">✦ Harian</span><h3>Spin roda, menangkan poin & voucher</h3><span class="go">Putar roda ${ico('chev','sm')}</span>${artK('cart')}</div>
 </div>
 ${sec('<span class="hl">Terlaris</span> minggu ini','Paling banyak dibeli gamer Indonesia.',`<div class="bar scrollx">${['Semua','PlayStation','Nintendo','Xbox','PC'].map(x=>`<button class="chip sm ${R.hp==x?'on':''}" data-a="hp" data-v="${x}">${x}</button>`).join('')}</div>`)}
 <div class="g">${top.map(p=>card(p)).join('')}</div>
 <div class="more"><button class="b" data-a="shop">Lihat semua ${V.length} produk ${ico('chev','sm')}</button></div>
 ${statb()}
 ${sec('Baru masuk','Rilisan dan stok terbaru.')}
 <div class="rowx">${nw.map(p=>card(p)).join('')}</div>
 ${rc.length>1?sec('Terakhir kamu lihat','',`<button class="lnk xs" data-a="rclr">Hapus riwayat</button>`)+`<div class="rowx">${rc.map(p=>card(p)).join('')}</div>`:''}
 ${sec('Kata mereka','★ 4,9 dari 2.300+ ulasan pembeli')}
 <div class="tst">${tq.map((r,i)=>{const p=pid(r.p);return`<div class="tq"><span class="st">${'★'.repeat(r.s)}</span><p>${esc(r.t)}</p><div class="who"><span class="av c-${COLS[i+2]}">${esc(r.by[0])}</span><div><b class="f">${esc(r.by)}</b><small class="note" style="display:block">Beli ${p?esc(p.n):'produk'}</small></div></div></div>`}).join('')}</div>
 <section class="news c-yel lt"><div><span class="eb">${ico('bell','sm')} Info restock & promo</span><h2 style="margin:10px 0 6px">Jangan sampai kehabisan rilisan baru.</h2><p>Kabari lewat WhatsApp saat ada restock, pre-order, atau flash sale. Bisa berhenti kapan saja.</p></div><form data-sub="news"><input class="in" name="wa" inputmode="tel" placeholder="Nomor WhatsApp (08…)" aria-label="Nomor WhatsApp"><button class="b k">Langganan</button></form></section>`};

pages.katalog=()=>{const r=list(),shown=r.slice(0,R.lim),af=activeF(),ttl=R.q?`Hasil “${esc(R.q)}”`:F.cat!='Semua'?esc(F.cat):F.pl!='Semua'?esc(F.pl):'Semua produk';
 return crumb('Katalog')+`<div class="ph"><div><h1 class="ttl">${ttl}</h1><p class="note">${r.length} produk ditemukan</p></div></div>
 <div class="shop"><aside class="side-f desk">${fpanel()}</aside><div>
  <div class="ktop"><div class="bar"><button class="b s mob-only" data-a="filter">${ico('filter','sm')} Filter${af.length?` (${af.length})`:''}</button><div class="bar scrollx">${['Semua','Konsol','Kaset','Aksesori'].map(x=>fchip('cat',x)).join('')}</div></div><div class="bar">${sortSel()}<div class="seg" role="group" aria-label="Tampilan"><button class="${S.view!='list'?'on':''}" data-a="view" data-v="grid" aria-label="Grid">${ico('grid','sm')}</button><button class="${S.view=='list'?'on':''}" data-a="view" data-v="list" aria-label="List">${ico('list','sm')}</button></div></div></div>
  ${af.length?`<div class="active-f">${af.map(([k,t])=>`<button class="chip sm" data-a="fx" data-k="${k}">${esc(t)} ${ico('x','sm')}</button>`).join('')}<button class="lnk xs" data-a="freset">Hapus semua</button></div>`:''}
  ${r.length?`<div class="g ${S.view=='list'?'list':''}">${shown.map(p=>card(p)).join('')}</div>${r.length>R.lim?`<div class="more"><p class="note">Menampilkan ${shown.length} dari ${r.length} produk</p><div class="pb"><i style="width:${shown.length/r.length*100}%"></i></div><button class="b" data-a="more">Muat lebih banyak</button></div>`:''}`:
  `<div class="empty"><div class="big">?</div><h2>Produk tidak ditemukan</h2><p class="note">Cek ejaan, kurangi filter, atau coba kata kunci lain.</p><div class="bar center">${['PlayStation','Nintendo','Kaset','Aksesori'].map(x=>`<button class="chip" data-a="cat" data-v="${x}">${x}</button>`).join('')}</div><button class="b y" data-a="req">Request produk ke admin</button></div>`}
 </div></div>`};

pages.p=id=>{const p=pid(id);if(!p||!vis(p))return`<div class="empty"><div class="big">?</div><h2>Produk tidak ditemukan</h2><p class="note">Mungkin sudah dihapus atau disembunyikan.</p><button class="b y" data-a="shop">Kembali ke katalog</button></div>`;
 const v=curV(p),price=p.p+((p.vp||{})[v]||0),rv=revOf(p.id),rr=rating(p),left=Math.max(0,p.s-inCart(p.id)),sh=SHIP.find(x=>x[0]==R.ship)||SHIP[0],gc=[p.c,...COLS.filter(c=>c!=p.c)].slice(0,4),
  rel=P.filter(x=>x.id!=p.id&&vis(x)&&(x.pl==p.pl||x.cat==p.cat)).sort((a,b)=>(b.pl==p.pl)-(a.pl==p.pl)||b.sold-a.sold).slice(0,8),
  fbt=p.s?P.filter(x=>x.id!=p.id&&vis(x)&&x.s>0&&x.pl==p.pl&&x.cat!=p.cat).sort((a,b)=>b.sold-a.sold).slice(0,2):[],fsum=[p,...fbt].reduce((a,x)=>a+x.p,0),
  dist=[5,4,3,2,1].map(n=>rv.filter(r=>r.s==n).length),rvs=R.rf?rv.filter(r=>r.s==R.rf):rv,eta=new Date(now()+(parseInt(sh[2])||2)*DAY).toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'});
 const tabs=[['desk','Deskripsi'],['spec','Spesifikasi'],['ulas',`Ulasan (${rv.length})`],['kirim','Pengiriman & garansi']];
 let tb='';
 if(R.tab=='desk')tb=`<p style="font-size:16px;max-width:70ch">${esc(p.d)}</p><ul class="hlist">${['Barang 100% original, bukan rekondisi','Segel pabrik utuh, dicek sebelum dikirim','Dikemas bubble wrap + kardus tebal','Garansi resmi, klaim dibantu CS','Gratis ongkir reguler min. Rp1jt','Retur 7 hari kalau barang bermasalah'].map(t=>`<li>${ico('check','sm')}${t}</li>`).join('')}</ul>`;
 if(R.tab=='spec')tb=`<table class="spec"><tbody>${Object.entries({...(p.spec||{}),Platform:p.pl,Kategori:p.cat,...(p.g?{Genre:p.g}:{}),...(p.v?{Varian:p.v.join(', ')}:{}),SKU:'FK-'+String(p.id).padStart(4,'0')}).map(([k,x])=>`<tr><td>${esc(k)}</td><td>${esc(x)}</td></tr>`).join('')}</tbody></table>`;
 if(R.tab=='ulas')tb=`<div class="rsum"><div class="rbig"><b>${fr(rr)}</b><span class="st">${'★'.repeat(Math.round(rr))}</span><small class="note">${p.sold} terjual · ${rv.length} ulasan</small></div><div class="col" style="gap:6px">${dist.map((n,i)=>`<div class="rbar"><span>${5-i} ★</span><div class="pb"><i style="width:${rv.length?n/rv.length*100:0}%"></i></div><span class="note">${n}</span></div>`).join('')}</div></div>
  <div class="bar">${[0,5,4,3].map(n=>`<button class="chip sm ${R.rf==n?'on':''}" data-a="rf" data-v="${n}">${n?n+' ★':'Semua'}</button>`).join('')}</div>
  ${rvs.length?rvs.map((r,i)=>`<div class="rv"><span class="av c-${COLS[i%6]}">${esc(r.by[0])}</span><div style="flex:1"><div class="row"><b class="f">${esc(r.by)}</b><small class="note">${r.at?ago(r.at):''}</small></div><span class="st">${'★'.repeat(r.s)}${'☆'.repeat(5-r.s)}</span><p style="margin-top:4px">${esc(r.t)}</p>${r.img?`<div class="th lg img" style="background-image:url('${r.img}');margin-top:8px"></div>`:''}${(r.tags||[]).length?`<div class="rtag">${r.tags.map(t=>`<span class="tg w">${esc(t)}</span>`).join('')}</div>`:''}</div></div>`).join(''):`<p class="note">Belum ada ulasan${R.rf?' dengan bintang ini':''}.</p>`}
  <p class="note">Ulasan bisa ditulis dari menu Pesanan setelah barang tiba. Dapat +50 Funkuy Points.</p>`;
 if(R.tab=='kirim')tb=`<table class="spec"><tbody>${SHIP.map(x=>`<tr><td>${x[0]}</td><td>Mulai ${rp(x[1])} · tiba ${x[2]}</td></tr>`).join('')}<tr><td>Gratis ongkir</td><td>JNE / J&amp;T reguler untuk belanja min. ${rp(FREE)}</td></tr></tbody></table><div class="box"><b class="f">${ico('shield','sm')} Garansi & retur</b><small>Garansi resmi sesuai kartu garansi produk. Retur maks. 7 hari setelah tiba dengan segel dan dus lengkap, wajib video unboxing.</small></div>`;
 return crumb(['Katalog','shop'],[p.cat,'cat',p.cat],p.n)+`<section class="pd">
 <div class="gal"><div class="gmain c-${gc[R.gal]} ${pimg(p)?'img':''}"${bgi(p)}>${pimg(p)?'':`<span class="lt-w">${esc(p.n[0])}</span>${art(p,'r'+R.gal)}`}<div class="tags" style="top:16px;left:16px">${pct(p)?`<em class="tg pink">−${pct(p)}%</em>`:''}<em class="tg grn">${ico('shield','sm')} Original</em>${p.tag&&p.tag!='Hemat'?`<em class="tg">${p.tag}</em>`:''}</div><span class="gidx">${R.gal+1} / 4</span></div>
  <div class="thumbs">${gc.map((c,i)=>`<button class="tile c-${c} ${i==R.gal?'on':''} ${pimg(p)?'img':''}"${bgi(p)} data-a="gal" data-i="${i}" aria-label="Gambar ${i+1}">${pimg(p)?'':art(p)}</button>`).join('')}</div></div>
 <div class="info">
  <div class="bar"><span class="chip sm on">${esc(p.pl)}</span><span class="chip sm">${esc(p.cat)}</span>${p.g?`<span class="chip sm">${esc(p.g)}</span>`:''}</div>
  <h1>${esc(p.n)}</h1>
  <div class="rt" style="font-size:14px"><span class="st">${'★'.repeat(Math.round(rr))}</span><b>${fr(rr)}</b> · ${p.sold} terjual · <button class="lnk xs" data-a="tab" data-v="ulas" data-s="1">${rv.length} ulasan</button></div>
  <div class="pbox"><div class="pr xl">${rp(price)}${p.o?`<span class="old" style="font-size:16px">${rp(p.o+((p.vp||{})[v]||0))}</span><em class="tg pink">−${pct(p)}%</em>`:''}</div><small class="note">Cicilan 0% mulai <b>${rp(price/12)}</b>/bulan (12x) · +${pts(price)} Funkuy Points</small></div>
  ${p.v?`<div class="col" style="gap:8px"><b class="f">Varian: <span class="note">${esc(v)}</span></b><div class="bar">${p.v.map(x=>`<button class="chip ${v==x?'on':''}" data-a="vr" data-v="${esc(x)}">${esc(x)}${(p.vp||{})[x]?` <small>+${rpk(p.vp[x])}</small>`:''}</button>`).join('')}</div></div>`:''}
  ${p.s?`<div class="row" style="justify-content:flex-start;gap:16px;flex-wrap:wrap"><div class="qty"><button data-a="q" data-n="-1" aria-label="Kurangi">−</button><b>${R.qty}</b><button data-a="q" data-n="1" aria-label="Tambah">+</button></div><div class="stk-bar" style="flex:1;min-width:180px"><div class="pb"><i style="width:${clamp(p.s/15*100,8,100)}%"></i></div><span class="${p.s<=4?'low':''}">${p.s<=4?'Sisa '+p.s+'!':'Stok '+p.s}</span></div></div>
  <div class="acts"><button class="b" data-a="addp" data-id="${p.id}">${ico('cart','sm')} Keranjang</button><button class="b y" data-a="buy" data-id="${p.id}">Beli sekarang</button><button class="b ic ${has(S.wish,p.id)?'p':''}" data-a="wish" data-id="${p.id}" aria-label="Wishlist">${ico('heart')}</button><button class="b ic ${has(S.cmp,p.id)?'on':''}" data-a="cmp" data-id="${p.id}" aria-label="Bandingkan">${ico('swap')}</button></div>
  ${left<p.s?`<small class="note">${p.s-left} unit sudah ada di keranjangmu.</small>`:''}`:
  `<div class="box"><b class="f">${ico('clock','sm')} Stok sedang habis</b><small>Perkiraan restock 3–5 hari kerja. Kami kabari begitu tersedia.</small></div>${ro(has(S.notify,p.id),'notif',p.id,'Ingatkan via WhatsApp','Kabari saat stok tersedia lagi')}<div class="row"><button class="b ic ${has(S.wish,p.id)?'p':''}" data-a="wish" data-id="${p.id}" aria-label="Wishlist">${ico('heart')}</button><button class="b y" style="flex:1" data-a="notifon" data-id="${p.id}">${has(S.notify,p.id)?'✓ Kamu akan dikabari':'Ingatkan saya'}</button></div>`}
  ${ro(has(S.notifyP,p.id),'notifp',p.id,'Kabari kalau harga turun','Notifikasi di aplikasi')}
  <div class="box"><div class="row"><b class="f">${ico('truck','sm')} Kirim ke</b><select class="s" style="width:auto" data-ch="ship" aria-label="Kota tujuan">${SHIP.map(x=>`<option ${x[0]==sh[0]?'selected':''}>${x[0]}</option>`).join('')}</select></div><small>Ongkir mulai <b>${price>=FREE&&sh[1]<=28000?'GRATIS':rp(sh[1])}</b> · estimasi tiba <b>${eta}</b> kalau pesan sebelum 15.00</small></div>
  <div class="mtrust"><div>${ico('shield','sm')} 100% original</div><div>${ico('refresh','sm')} Retur 7 hari</div><div>${ico('box','sm')} Packing aman</div></div>
  <div class="bar"><a class="b s g" href="${WA}?text=${encodeURIComponent('Halo FUNKUY, saya mau tanya '+p.n)}" target="_blank" rel="noopener">${ico('chat','sm')} Tanya via WA</a><button class="b s" data-a="share">${ico('link','sm')} Salin link</button></div>
 </div></section>
 <div class="tabs" id="ptabs" role="tablist">${tabs.map(([k,t])=>`<button role="tab" aria-selected="${R.tab==k}" class="${R.tab==k?'on':''}" data-a="tab" data-v="${k}">${t}</button>`).join('')}</div><div class="tabp">${tb}</div>
 ${fbt.length?sec('Sering dibeli bersama','')+`<div class="fbt">${[p,...fbt].map((x,i)=>`${i?'<b class="plus">+</b>':''}<div class="fbi" data-a="open" data-id="${x.id}">${th(x,'lg')}<div><b class="f ell2">${esc(x.n)}</b><span class="pr s">${rp(x.p)}</span></div></div>`).join('')}<div class="fbt-t"><small class="note">Total ${fbt.length+1} produk</small><b class="pr">${rp(fsum)}</b><button class="b y s" data-a="addfbt" data-ids="${[p.id,...fbt.map(x=>x.id)].join(',')}">Tambah semua ke keranjang</button></div></div>`:''}
 ${rel.length?sec('Produk serupa','')+`<div class="rowx">${rel.map(x=>card(x)).join('')}</div>`:''}
 ${p.s?`<div class="mbar"><span class="pr">${rp(price*R.qty)}</span><button class="b s ic" data-a="addp" data-id="${p.id}" aria-label="Keranjang">${ico('cart','sm')}</button><button class="b y s" data-a="buy" data-id="${p.id}">Beli sekarang</button></div>`:''}`};

pages.wish=()=>{const r=S.wish.map(pid).filter(Boolean);return crumb(['Akun','go','akun'],'Wishlist')+`<div class="ph"><div><h1 class="ttl">Wishlist</h1><p class="note">${r.length} produk disimpan</p></div>${r.some(p=>p.s)?`<button class="b y" data-a="wish2cart">${ico('cart','sm')} Masukkan semua ke keranjang</button>`:''}</div>`+(r.length?`<div class="g">${r.map(p=>card(p)).join('')}</div>`:`<div class="empty"><div class="big">${ico('heart')}</div><h2>Wishlist masih kosong</h2><p class="note">Ketuk ikon hati di produk untuk menyimpannya.</p><button class="b y" data-a="shop">Jelajahi katalog</button></div>`)};

function footer(){$('#ft').innerHTML=`<div class="w"><div class="fgrid"><div><a class="brandw" href="#/"><span class="logo"><i></i><i></i><i></i><i></i><i></i><i></i></span><b class="brand">FUNKUY<span>.COM</span></b></a><p>Toko konsol, kaset, dan aksesori game original. Garansi resmi, packing ekstra aman, kirim ke seluruh Indonesia.</p><div class="soc"><a href="#/" aria-label="Instagram">IG</a><a href="#/" aria-label="TikTok">TT</a><a href="#/" aria-label="YouTube">YT</a><a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a></div></div>
 <div><h4>Belanja</h4><a data-a="cat" data-v="Konsol">Konsol</a><a data-a="cat" data-v="Kaset">Kaset game</a><a data-a="cat" data-v="Aksesori">Aksesori</a><a href="#/promo">Promo & voucher</a><a href="#/lab">Funkuy Lab</a></div>
 <div><h4>Bantuan</h4><a href="#/pesanan">Lacak pesanan</a><a href="#/bantuan">Garansi & retur</a><a href="#/bantuan">FAQ</a><a href="${WA}" target="_blank" rel="noopener">Chat WhatsApp</a></div>
 <div><h4>Pembayaran</h4><div class="payl">${['QRIS','BCA','Mandiri','BNI','BRI','GoPay','OVO','DANA','ShopeePay','PayLater'].map(x=>`<span>${x}</span>`).join('')}</div><h4 style="margin-top:16px">Pengiriman</h4><div class="payl">${['JNE','J&amp;T','SiCepat','GoSend','GrabExpress'].map(x=>`<span>${x}</span>`).join('')}</div></div></div>
 <div class="fbot"><span>© 2026 FUNKUY.COM · Semua produk original</span><span>CS 09.00–21.00 WIB · Pengiriman ke seluruh Indonesia</span></div></div>`}

/* ---------- 6. aksi tombol ---------- */
const ordOf=el=>S.orders.find(o=>o.id==el.dataset.id);
function rerF(){R.lim=12;render();if(R.fm)A.filter()}
const A={
 go:el=>{closeAll();go(el.dataset.p||'')},
 shop:()=>{resetF();R.q='';$('#q').value='';$('#srch').classList.remove('has');closeAll();go('katalog')},
 cat:el=>{resetF();R.q='';$('#q').value='';$('#srch').classList.remove('has');const v=el.dataset.v;if(['Konsol','Kaset','Aksesori'].includes(v))F.cat=v;else F.pl=v;closeAll();go('katalog')},
 open:(el,id)=>{hideSug();closeAll();go('p/'+id)},
 fc:el=>{F[el.dataset.k]=el.dataset.v;rerF()},
 fpr:el=>{F.min=+el.dataset.min;F.max=+el.dataset.max;rerF()},
 ftog:el=>{const k=el.dataset.k;F[k]=!F[k];rerF()},
 freset:()=>{resetF();R.q='';$('#q').value='';$('#srch').classList.remove('has');rerF()},
 fx:el=>{const k=el.dataset.k;if(k=='q'){R.q='';$('#q').value='';$('#srch').classList.remove('has')}else if(k=='harga'){F.min=0;F.max=1e7}else if(k=='stok'||k=='disc')F[k]=false;else F[k]='Semua';rerF()},
 filter:()=>{R.fm=1;modal(mh(ico('filter')+' Filter')+fpanel()+sortSel()+`<button class="b y" data-a="mclose">Tampilkan ${list().length} produk</button>`,'','filter');R.fm=1},
 view:el=>{S.view=el.dataset.v;render()},
 more:()=>{R.lim+=12;render()},
 hp:el=>{R.hp=el.dataset.v;render()},
 req:()=>{S.reqs.unshift({t:R.q||'(tanpa kata kunci)',at:now()});notify('box','Request produk terkirim',`“${R.q||'-'}” sedang dicek admin`,'','grn');toast('Request terkirim ke admin');render()},
 wish:(el,id)=>{const on=tog(S.wish,id);toast(on?'Disimpan ke wishlist':'Dihapus dari wishlist',on?['Lihat','go','wishlist']:null);bump('#wb');render()},
 wish2cart:()=>{let n=0;S.wish.forEach(id=>{const p=pid(id);if(p&&p.s>inCart(id)){S.cart[ck(id,(p.v||[])[0])]=(S.cart[ck(id,(p.v||[])[0])]||0)+1;n++}});toast(n+' produk masuk keranjang');render();drawer('cart')},
 cmp:(el,id)=>{if(!has(S.cmp,id)&&S.cmp.length>=3)return toast('Maksimal 3 produk untuk dibandingkan');const on=tog(S.cmp,id);if(on)toast('Ditambah ke perbandingan',S.cmp.length>1?['Bandingkan','cmpopen']:null);render();if(R.mod=='cmp')cmpM()},
 cmpclr:()=>{S.cmp=[];render()},cmpopen:()=>cmpM(),
 add:(el,id)=>addCart(id,null,1,0,el),
 addp:(el,id)=>addCart(id,curV(pid(id)),R.qty,0,el),
 buy:(el,id)=>{const p=pid(id),k=ck(id,curV(p));if(!S.cart[k]&&!addCart(id,curV(p),R.qty,1))return;closeAll();A.co()},
 addfbt:el=>{let n=0;el.dataset.ids.split(',').forEach(i=>{const p=pid(i);if(p&&p.s>inCart(p.id)){const k=ck(p.id,(p.v||[])[0]);S.cart[k]=(S.cart[k]||0)+1;n++}});toast(n+' produk masuk keranjang');render();drawer('cart')},
 inc:el=>{const k=el.dataset.k,l=lk(k);if(inCart(l.p.id)>=l.p.s)return toast('Stok tidak cukup');S.cart[k]++;render()},
 dec:el=>{const k=el.dataset.k;S.cart[k]>1?S.cart[k]--:delete S.cart[k];render()},
 rmv:el=>{const k=el.dataset.k,q=S.cart[k];delete S.cart[k];R.undo=[k,q];toast('Produk dihapus',['Urungkan','undo']);render()},
 undo:()=>{if(R.undo){S.cart[R.undo[0]]=R.undo[1];R.undo=null;render()}},
 later:el=>{const k=el.dataset.k,id=+k.split('|')[0];delete S.cart[k];if(!has(S.wish,id))S.wish.push(id);toast('Dipindah ke wishlist');render()},
 cart:()=>drawer('cart'),close:()=>closeDrawer(),mclose:()=>closeModal(),
 pcode:el=>applyPromo(el.dataset.v),promox:()=>{S.promo='';render()},tradex:()=>{S.trade=0;render()},
 vr:el=>{R.vr[R.arg]=el.dataset.v;render()},
 q:el=>{const p=pid(R.arg);R.qty=clamp(R.qty+ +el.dataset.n,1,Math.max(1,p.s-inCart(p.id)));render()},
 gal:el=>{R.gal=+el.dataset.i;render()},
 tab:el=>{R.tab=el.dataset.v;render();if(el.dataset.s)$('#ptabs').scrollIntoView({behavior:'smooth',block:'start'})},
 rf:el=>{R.rf=+el.dataset.v;render()},
 share:()=>{copy(location.href);toast('Link produk disalin')},
 copy:el=>{copy(el.dataset.v);toast('Disalin: '+el.dataset.v)},
 notif:(el)=>{const i=+el.dataset.i;tog(S.notify,i);render()},
 notifon:(el,id)=>{if(!has(S.notify,id))S.notify.push(id);toast('Kami kabari via WhatsApp saat stok tersedia');render()},
 notifp:el=>{const i=+el.dataset.i,on=tog(S.notifyP,i);toast(on?'Kami kabari kalau harga turun':'Pengingat harga dimatikan');render()},
 slide:el=>{R.slide=(R.slide+ +el.dataset.n+SLIDES.length)%SLIDES.length;setSlide()},dot:el=>{R.slide=+el.dataset.i;setSlide()},
 theme:()=>{S.theme=isDark()?'light':'dark';applyTheme();render()},
 notifs:()=>drawer('notif'),nread:()=>{S.notif.forEach(n=>n.read=1);render()},nclr:()=>{S.notif=[];render()},
 nopen:el=>{const n=S.notif.find(x=>x.id==el.dataset.i);if(!n)return;n.read=1;if(n.go){closeAll();go(n.go)}else render()},
 top:()=>window.scrollTo({top:0,behavior:'smooth'}),
 srch:el=>doSearch(el.dataset.v),srchclr:()=>{S.srch=[];save();sug()},
 qclr:()=>{$('#q').value='';$('#srch').classList.remove('has');if(R.q){R.q='';if(R.page=='katalog')render()}$('#q').focus();sug()},
 rclr:()=>{S.recent=[];render()}};

/* event global */
document.addEventListener('click',e=>{if(!e.target.closest('#srch'))hideSug();const el=e.target.closest('[data-a]');if(!el)return;const fn=A[el.dataset.a];if(!fn)return;e.preventDefault();fn(el,+el.dataset.id)});
document.addEventListener('keydown',e=>{const t=e.target,typing=/INPUT|TEXTAREA|SELECT/.test(t.tagName);
 if(e.key=='/'&&!typing){e.preventDefault();$('#q').focus();return}
 if(e.key=='Escape'){closeAll();t.blur&&t.blur();return}
 if((e.key=='Enter'||e.key==' ')&&!typing&&t.dataset&&t.dataset.a&&t.tagName!='BUTTON'&&t.tagName!='A'){e.preventDefault();t.click()}
 if(t.id=='q'&&(e.key=='ArrowDown'||e.key=='ArrowUp')){const it=$$('#sug .si');if(!it.length)return;e.preventDefault();let i=it.findIndex(x=>x.classList.contains('on'));it.forEach(x=>x.classList.remove('on'));i=(i+(e.key=='ArrowDown'?1:-1)+it.length)%it.length;it[i].classList.add('on');it[i].scrollIntoView({block:'nearest'})}});
const CH={sort:el=>{F.sort=el.value;rerF()},fmin:el=>{F.min=Math.max(0,+el.value||0);rerF()},fmax:el=>{F.max=+el.value||1e7;rerF()},ship:el=>{R.ship=el.value;render()}};
document.addEventListener('change',e=>{const el=e.target.closest('[data-ch]');if(el&&CH[el.dataset.ch])CH[el.dataset.ch](el)});
const IN={};
document.addEventListener('input',e=>{const el=e.target.closest('[data-in]');if(!el||!IN[el.dataset.in])return;const k=el.dataset.in,pos=el.selectionStart;IN[k](el);const n=$(`[data-in="${k}"]`);if(n&&n!==el){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}});
const SUB={search:f=>{const on=$('#sug .si.on');if(on)return on.click();doSearch($('#q').value)},promo:f=>applyPromo(f.pc.value),
 news:f=>{const v=f.wa.value.replace(/\D/g,'');if(!/^(08|628)\d{7,12}$/.test(v))return toast('Nomor WhatsApp belum valid');f.reset();notify('check','Langganan info aktif','Kami kirim kabar restock & promo ke '+v,'','grn');toast('Berhasil! Nomor WhatsApp terdaftar');chrome()}};
document.addEventListener('submit',e=>{const k=e.target.dataset.sub;if(SUB[k]){e.preventDefault();SUB[k](e.target)}});

function bindHeader(){const q=$('#q');q.addEventListener('focus',sug);q.addEventListener('input',()=>{$('#srch').classList.toggle('has',!!q.value);sug();if(R.page=='katalog'){R.q=q.value.trim();R.lim=12;const main=$('#main');main.innerHTML=pages.katalog();chrome()}});
 $('#drawer').addEventListener('click',e=>{if(e.target.id=='drawer')closeDrawer()});$('#modal').addEventListener('click',e=>{if(e.target.id=='modal')closeModal()});
 $('#fabwa').href=WA+'?text='+encodeURIComponent('Halo FUNKUY, saya mau tanya produk');
 const msg=['Gratis ongkir reguler min. belanja Rp1.000.000','100% original, garansi resmi','Cicilan 0% sampai 12 bulan','Packing kayu + asuransi cuma Rp5.000','CS WhatsApp 09.00–21.00 WIB','Tukar tambah konsol lama di Funkuy Lab'];
 $('#mq').innerHTML=[...msg,...msg].map(m=>`<span>${m}</span>`).join('');
 window.addEventListener('scroll',()=>$('#fabup').classList.toggle('on',scrollY>700),{passive:true});
 matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>chrome())}

setInterval(()=>{tick();if(R.page=='home'&&!R.hov&&!document.hidden&&!$('#modal').classList.contains('on')){R.st=(R.st||0)+1;if(R.st%6==0){R.slide=(R.slide+1)%SLIDES.length;setSlide()}}},1000);
window.addEventListener('hashchange',route);
document.addEventListener('DOMContentLoaded',()=>{applyTheme();footer();bindHeader();route()});

/* === Wajib Login untuk Keranjang, Wishlist, Pesanan, Notifikasi & Checkout === */
(function () {
  const butuhLogin = () => {
    closeAll();
    toast('Silakan masuk atau daftar dulu untuk melanjutkan');
    go('login');
  };

  // 1. Cegah klik tombol tambah keranjang, buka keranjang, wishlist, notifikasi & checkout saat guest
  ['add', 'addp', 'addfbt', 'buy', 'cart', 'wish', 'wish2cart', 'notifs', 'co'].forEach(act => {
    if (typeof A[act] === 'function') {
      const orig = A[act];
      A[act] = function (...args) {
        if (!S.user) {
          R.afterLogin = act === 'co' || act === 'buy' ? 'co' : null;
          return butuhLogin();
        }
        return orig.apply(this, args);
      };
    }
  });

  // 2. Cegah akses langsung lewat URL #/wishlist atau #/pesanan saat guest
  ['wish', 'pesanan'].forEach(pg => {
    if (typeof pages[pg] === 'function') {
      const origPg = pages[pg];
      pages[pg] = function (...args) {
        if (!S.user) {
          setTimeout(butuhLogin, 0);
          return `<div class="empty"><div class="big">${ico('lock')}</div><h2>Login Diperlukan</h2><p class="note">Masuk terlebih dahulu untuk melihat halaman ini.</p></div>`;
        }
        return origPg.apply(this, args);
      };
    }
  });

  // 3. Pastikan badge selalu kosong (0) selama belum login
  const origChrome = chrome;
  chrome = function (...args) {
    if (!S.user) {
      S.cart = {};
      S.wish = [];
    }
    origChrome.apply(this, args);
  };
})();