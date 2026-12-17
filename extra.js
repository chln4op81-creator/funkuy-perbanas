/* =========================================================
   FUNKUY.COM — extra.js (dimuat setelah app.js)
   1. Checkout + pembayaran (tombol "Checkout" & "Beli sekarang")
   2. Halaman Pesanan (lacak, invoice, ulasan, retur)
   3. Halaman Promo
   4. Funkuy Lab (tukar tambah, rakit paket, spin harian, tukar poin)
   5. Akun, alamat, login
   6. Bantuan (FAQ + cek resi)
   Semua aksi tombol ditambahkan ke objek A milik app.js.
   ========================================================= */
'use strict';

/* ---------- helper umum ---------- */
const PACK=5000,CODFEE=5000;
const today=()=>new Date().toDateString();
const stl=o=>o.batal?'Dibatalkan':o.retur?'Retur diajukan':o.cod&&o.st==1?'Dikonfirmasi (COD)':ST[o.st];
const stc=o=>o.batal?'ink':o.retur?'org':STC[o.st];
const pill=o=>`<span class="pill c-${stc(o)}">${stl(o)}</span>`;
const oItems=o=>Object.entries(o.it).map(([k,q])=>{const l=lk(k);return l.p?{...l,k,q,price:(o.pr&&o.pr[k])||l.price}:null}).filter(Boolean);
const addrOf=id=>S.addr.find(a=>a.id==id);
const addrTxt=a=>a?`${esc(a.al)}, ${esc(a.kota)} ${esc(a.pos)}`:'-';
function remod(name,h,cls){if(R.mod==name&&$('#modal').classList.contains('on'))$('#mm').innerHTML=h;else modal(h,cls,name)}
function confetti(){if(RM)return'';const c=['#FF4F6E','#FFC400','#2EE6A0','#4CC9F0','#B388FF','#FFA01C'];
 return`<div class="confetti">${Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;background:${c[i%6]};animation-delay:${(i%9)*.08}s;--r:${(i%2?1:-1)*(180+i*20)}deg"></i>`).join('')}</div>`}

/* =========================================================
   1. CHECKOUT
   ========================================================= */
function coCalc(){const t=tot(),c=R.co,k=K[c.k],free=!!k[3]&&t.sub>=FREE,ong=free?0:k[2],pack=c.pack?PACK:0,cod=M[c.m][2]=='COD'?CODFEE:0;
 return{...t,ong,free,pack,cod,grand:t.net+ong+pack+cod}}

function addrForm(){return`<form class="col" data-sub="addr">
 <div class="two"><label class="fl">Nama penerima<input class="in s" name="nama" required value="${esc(S.user?S.user.nama:'')}"></label>
 <label class="fl">No. WhatsApp<input class="in s" name="wa" inputmode="tel" required placeholder="08…"></label></div>
 <label class="fl">Alamat lengkap<input class="in s" name="al" required placeholder="Jalan, nomor rumah, RT/RW"></label>
 <div class="two"><label class="fl">Kota<select class="s" name="kota">${SHIP.map(x=>`<option>${x[0]}</option>`).join('')}</select></label>
 <label class="fl">Kode pos<input class="in s" name="pos" inputmode="numeric" required></label></div>
 <div class="two"><input class="in s" name="lbl" placeholder="Label (Rumah, Kantor…)"><button class="b y s">Simpan alamat</button></div></form>`}

function coH(){const c=R.co,t=coCalc(),showForm=c.na||!S.addr.length;
 const extra=[['Ongkir '+K[c.k][0],t.free?'<b class="ok-t">GRATIS</b>':rp(t.ong)]];
 if(t.pack)extra.push(['Packing kayu + asuransi',rp(t.pack)]);if(t.cod)extra.push(['Biaya COD',rp(t.cod)]);
 return mh(ico('lock')+' Checkout')+steps(1)+`<div class="cog"><div class="col">
 <div class="sec"><div class="row"><h3>${ico('pin')} Alamat pengiriman</h3>${S.addr.length?`<button class="lnk xs" data-a="cona">${showForm?'Batal':'+ Alamat baru'}</button>`:''}</div>
  ${showForm?addrForm():S.addr.map(a=>ro(c.addr==a.id,'coad',a.id,`${esc(a.lbl||'Alamat')} · ${esc(a.nama)}`,`${addrTxt(a)} · ${esc(a.wa)}`)).join('')}</div>
 <div class="sec"><h3>${ico('truck')} Kurir</h3>${K.map((k,i)=>ro(c.k==i,'cok',i,k[0],k[1],`<b class="f">${k[3]&&t.sub>=FREE?'<span class="ok-t">GRATIS</span>':rp(k[2])}</b>`)).join('')}
  ${chk(c.pack,'copack','pack','Packing kayu + asuransi (+'+rp(PACK)+')')}</div>
 <div class="sec"><h3>${ico('wallet')} Metode pembayaran</h3>${M.map((m,i)=>ro(c.m==i,'com',i,m[0],m[1],`<span class="pm c-${m[3]}">${m[2]}</span>`)).join('')}</div>
 </div><aside class="co-sum"><b class="f">Ringkasan (${t.n} barang)</b>
  ${t.items.map(({p,v,q,price})=>`<div class="oi">${th(p,'sm')}<div style="flex:1;min-width:0"><b class="f ell">${esc(p.n)}</b><small class="note">${v?esc(v)+' · ':''}${q} × ${rp(price)}</small></div></div>`).join('')}
  ${sumRows(t,extra)}<div class="tot"><span>Total</span><span>${rp(t.grand)}</span></div>
  ${t.save||t.d?`<span class="save">Kamu hemat ${rp(t.save+t.d)} 🎉</span>`:''}
  <small class="note">+${pts(t.grand)} Funkuy Points setelah pesanan tiba</small>
  <button class="b y full" data-a="coplace">${M[c.m][2]=='COD'?'Buat pesanan':'Bayar '+rp(t.grand)} ${ico('chev')}</button>
  <button class="lnk xs" data-a="coback">← Kembali ke keranjang</button></aside></div>`}
const coUpd=()=>remod('co',coH(),'wide');

/* langkah bayar */
function payH(o){const m=M.find(x=>x[0]==o.metode)||M[0],code=m[2];let how=[],body='';
 if(code=='QR'){body=`<div class="qr"><div></div><span>QRIS</span></div>`;how=['Buka aplikasi e-wallet atau m-banking','Pilih Scan / Bayar QRIS','Scan kode di atas, cek nominal, lalu bayar']}
 else if(code=='VA'){const va='8808'+o.id.replace(/\D/g,'').padStart(8,'0');body=`<div class="box center"><small class="note">Nomor Virtual Account</small><b class="f va">${va.replace(/(\d{4})/g,'$1 ').trim()}</b><button class="b xs" data-a="copy" data-v="${va}">${ico('copy','sm')} Salin</button></div>`;how=['Buka m-banking / ATM bank kamu','Pilih Transfer → Virtual Account','Masukkan nomor VA, cek nama FUNKUY.COM, lalu bayar']}
 else if(code=='EW'){body=`<div class="bar center">${['GoPay','OVO','DANA','ShopeePay'].map(x=>`<span class="chip sm">${x}</span>`).join('')}</div><p class="note center">Tagihan dikirim ke nomor ${esc((o.addr||addrOf(o.addr)||{}).wa||'WhatsApp kamu')}.</p>`;how=['Buka aplikasi e-wallet','Buka notifikasi tagihan dari FUNKUY.COM','Konfirmasi dan masukkan PIN']}
 else if(code=='PL'){body=`<div class="box center"><small class="note">Cicilan 0%</small><b class="f va">${rp(o.total/12)} × 12 bulan</b></div>`;how=['Pilih penyedia PayLater','Login dan pilih tenor','Konfirmasi tagihan']}
 return mh(ico('wallet')+' Pembayaran')+steps(2)+`<div class="pay-top c-yel lt"><small class="f">Total tagihan · ${esc(o.metode)}</small><b class="pr xl">${rp(o.total)}</b><small class="f">Bayar sebelum</small><div class="cdb sm" data-cd="${o.exp}"></div><small class="note">No. pesanan <b>${o.id}</b></small></div>
 ${body}<details class="how"><summary>Cara bayar</summary><ol>${how.map(x=>`<li>${x}</li>`).join('')}</ol></details>
 <div class="demo"><button class="b g full" data-a="opaid" data-id="${o.id}">${ico('check','sm')} Konfirmasi sudah bayar</button></div>
 <button class="b s ghost" data-a="paylater">Bayar nanti (lihat di Pesanan)</button>`}

function okH(o){return confetti()+mh('Pesanan berhasil')+`<div class="empty" style="padding:20px 0"><div class="big c-grn lt">${ico('check')}</div><h2>${o.cod?'Pesanan dibuat!':'Pembayaran berhasil!'}</h2>
 <p class="note">Pesanan <b>${o.id}</b> ${o.cod?'akan dibayar saat barang tiba (COD).':'sudah kami terima dan segera dikemas.'}<br>Kami kabari setiap ada update pengiriman.</p>
 <div class="bar center"><button class="b y" data-a="go" data-p="pesanan">${ico('receipt','sm')} Lihat pesanan</button><button class="b" data-a="shop">Lanjut belanja</button></div></div>`}

async function placeOrder(){const c=R.co,t=coCalc(),a=addrOf(c.addr);
 if(!t.items.length){closeModal();return toast('Keranjang kosong')}
 if(!a)return toast('Pilih atau isi alamat pengiriman dulu');
 for(const i of t.items)if(i.q>i.p.s)return toast(`Stok ${i.p.n} tinggal ${i.p.s}`);
 const m=M[c.m],cod=m[2]=='COD',at=now(),pr={};
 t.items.forEach(i=>{pr[i.k]=i.price;i.p.s-=i.q;i.p.sold+=i.q});
 const o={id:'FK-'+(++S.nid),it:{...S.cart},pr,total:t.grand,st:cod?1:0,cod:cod?1:0,resi:'',metode:m[0],kurir:K[c.k][0],addr:a,at,exp:at+DAY,log:cod?{0:at,1:at}:{0:at},
  rinci:{sub:t.sub,d:t.d,promo:S.promo,trade:S.trade,vch:S.vch,ong:t.ong,pack:t.pack,cod:t.cod}};

 if(typeof db!=='undefined'&&db){
  const {error}=await db.from('orders').insert([{
   id:o.id,it:o.it,pr:o.pr,total:o.total,st:o.st,cod:o.cod,resi:o.resi,
   metode:o.metode,kurir:o.kurir,addr:a,at:o.at,exp:o.exp,log:o.log,rinci:o.rinci
  }]);
  if(error){
   t.items.forEach(i=>{i.p.s+=i.q;i.p.sold-=i.q});
   return toast('Gagal membuat pesanan ke server: '+error.message);
  }
  for(const i of t.items){
   await db.rpc('update_product_stock',{p_id:i.p.id,qty_delta:-i.q});
  }
 }

 S.orders.unshift(o);S.cart={};S.promo='';S.trade=0;S.vch=0;
 notify('receipt',`Pesanan ${o.id} dibuat`,cod?'Bayar di tempat saat barang tiba':'Selesaikan pembayaran dalam 24 jam','pesanan','yel');
 render();if(cod)remod('pay',okH(o),'mid');else remod('pay',payH(o),'mid')}

async function payOrder(o){if(!o||o.st>0||o.batal)return;o.st=1;o.log[1]=now();
 if(typeof db!=='undefined'&&db){
  await db.from('orders').update({st:1,log:o.log}).eq('id',o.id);
 }
 notify('check',`Pembayaran ${o.id} diterima`,'Pesanan segera dikemas','pesanan','grn');render();remod('pay',okH(o),'mid')}

/* =========================================================
   2. PESANAN
   ========================================================= */
const OTABS=['Semua','Menunggu bayar','Diproses','Dikirim','Selesai','Dibatalkan'];
const oFilt={'Semua':()=>1,'Menunggu bayar':o=>!o.batal&&o.st==0,'Diproses':o=>!o.batal&&(o.st==1||o.st==2),'Dikirim':o=>!o.batal&&o.st==3,'Selesai':o=>!o.batal&&o.st==4,'Dibatalkan':o=>o.batal};
const track=o=>{const p=clamp(o.st-1,0,3)/3;return`<div class="track"><span class="fill" style="--p:${p}"></span>${['Dibayar','Dikemas','Dikirim','Tiba'].map((t,i)=>`<div class="${o.st>=i+1?'on':''}"><i>${o.st>i+1?'✓':i+1}</i>${t}</div>`).join('')}</div>`};

function ocard(o){const its=oItems(o),rvd=o.rvd||{},canRev=o.st==4&&!o.batal&&its.some(i=>!rvd[i.p.id]),canRet=o.st==4&&!o.retur&&!o.batal&&now()-(o.log[4]||o.at)<7*DAY;
 const acts=[];
 if(!o.batal&&o.st==0)acts.push(`<button class="b y s" data-a="opay" data-id="${o.id}">Bayar sekarang</button>`);
 if(!o.batal&&o.st<=1)acts.push(`<button class="b s ghost" data-a="ocancel" data-id="${o.id}">Batalkan</button>`);
 if(!o.batal&&o.st==3)acts.push(`<button class="b g s" data-a="odone" data-id="${o.id}">${ico('check','sm')} Pesanan diterima</button>`);
 if(canRev)acts.push(`<button class="b y s" data-a="orev" data-id="${o.id}">${ico('star','sm')} Beri ulasan</button>`);
 if(canRet)acts.push(`<button class="b s ghost" data-a="oret" data-id="${o.id}">Ajukan retur</button>`);
 if(o.batal||o.st==4)acts.push(`<button class="b s" data-a="obuy" data-id="${o.id}">${ico('refresh','sm')} Beli lagi</button>`);
 acts.push(`<button class="b s" data-a="odet" data-id="${o.id}">${ico('receipt','sm')} Detail</button>`);
 return`<article class="oc"><div class="oc-h"><div><b class="f">${o.id}</b> <small class="note">· ${jam(o.at)} · ${esc(o.metode)}</small></div>${pill(o)}</div>
 <div class="oc-b">${its.map(({p,v,q,price})=>`<div class="oi">${th(p)}<div style="flex:1;min-width:0"><b class="f ell" data-a="open" data-id="${p.id}">${esc(p.n)}</b><small class="note">${v?esc(v)+' · ':''}${q} × ${rp(price)}</small></div>${rvd[p.id]?'<span class="tg grn">Diulas</span>':''}</div>`).join('')}
 ${!o.batal&&o.st>=1?track(o):''}
 ${!o.batal&&o.st==0?`<div class="wait">${ico('clock','sm')} Bayar sebelum <div class="cdb sm" data-cd="${o.exp||o.at+DAY}"></div></div>`:''}
 ${o.resi?`<div class="resi">${ico('truck','sm')} ${esc(o.kurir)} · <b class="f">${o.resi}</b><button class="lnk xs" data-a="copy" data-v="${o.resi}">Salin</button></div>`:''}</div>
 <div class="oc-f"><div><small class="note">Total belanja</small><div class="pr">${rp(o.total)}</div></div><div class="bar">${acts.join('')}</div></div></article>`}

pages.pesanan=()=>{const q=R.oq.trim().toLowerCase(),f=oFilt[R.otab]||oFilt.Semua,
 r=S.orders.filter(f).filter(o=>!q||o.id.toLowerCase().includes(q)||oItems(o).some(i=>i.p.n.toLowerCase().includes(q)));
 return crumb('Pesanan saya')+`<div class="ph"><div><h1 class="ttl">Pesanan saya</h1><p class="note">${S.orders.length} pesanan terdaftar</p></div>
 <input class="in s" style="max-width:300px" placeholder="Cari no. pesanan / produk" value="${esc(R.oq)}" data-in="oq" aria-label="Cari pesanan"></div>
 <div class="bar scrollx" style="margin-bottom:16px">${OTABS.map(x=>{const n=S.orders.filter(oFilt[x]).length;return`<button class="chip sm ${R.otab==x?'on':''}" data-a="otab" data-v="${x}">${x}${x!='Semua'&&n?` <i>${n}</i>`:''}</button>`}).join('')}</div>
 ${r.length?`<div class="olist">${r.map(ocard).join('')}</div>`:`<div class="empty"><div class="big">${ico('receipt')}</div><h2>Belum ada pesanan di sini</h2><p class="note">${q?'Coba kata kunci lain.':'Yuk mulai belanja game favoritmu.'}</p><button class="b y" data-a="shop">Mulai belanja</button></div>`}`};

function detH(o){const its=oItems(o),a=(o.addr&&typeof o.addr==='object')?o.addr:addrOf(o.addr),rc=o.rinci;
 const vt=ST.map((t,i)=>{const on=o.log[i]!=null;return`<div class="${on?'on':'nx'}"><b>${t}</b><small>${on?jam(o.log[i]):'—'}</small></div>`}).join('')+(o.batal?`<div class="on"><b>Dibatalkan</b><small>${jam(o.batal)}</small></div>`:'')+(o.retur?`<div class="on"><b>Retur diajukan</b><small>${jam(o.retur)}</small></div>`:'');
 const sub=rc?rc.sub:its.reduce((s,i)=>s+i.price*i.q,0),rows=[['Subtotal',rp(sub)]];
 if(rc){if(rc.d)rows.push(['Diskon '+esc(rc.promo),'−'+rp(rc.d)]);if(rc.trade)rows.push(['Tukar tambah','−'+rp(rc.trade)]);if(rc.vch)rows.push(['Voucher poin','−'+rp(rc.vch)]);rows.push(['Ongkir',rc.ong?rp(rc.ong):'Gratis']);if(rc.pack)rows.push(['Packing kayu',rp(rc.pack)]);if(rc.cod)rows.push(['Biaya COD',rp(rc.cod)])}
 else if(o.total!=sub)rows.push(['Ongkir & lainnya',rp(o.total-sub)]);
 return mh(ico('receipt')+' '+o.id)+`<div class="inv">
 <div class="row"><div><b class="f brand">FUNKUY<span>.COM</span></b><small class="note" style="display:block">Invoice · ${tgl(o.at)}</small></div>${pill(o)}</div>
 <div class="two"><div class="box"><b class="f">Dikirim ke</b><small>${a?`${esc(a.nama)} · ${esc(a.wa)}<br>${addrTxt(a)}`:'Alamat utama akun'}</small></div><div class="box"><b class="f">Pengiriman & bayar</b><small>${esc(o.kurir)}${o.resi?' · '+o.resi:''}<br>${esc(o.metode)}</small></div></div>
 <table class="itbl"><thead><tr><th>Produk</th><th>Qty</th><th>Harga</th><th>Subtotal</th></tr></thead><tbody>${its.map(i=>`<tr><td>${esc(i.p.n)}${i.v?` <small class="note">(${esc(i.v)})</small>`:''}</td><td>${i.q}</td><td>${rp(i.price)}</td><td>${rp(i.price*i.q)}</td></tr>`).join('')}</tbody></table>
 <div class="sums">${rows.map(([x,y])=>`<div class="sum"><span>${x}</span><span>${y}</span></div>`).join('')}</div><div class="tot"><span>Total</span><span>${rp(o.total)}</span></div>
 <div class="noprint col"><b class="f">Status pesanan</b><div class="vtl">${vt}</div>
 <div class="bar"><button class="b s" data-a="print">${ico('print','sm')} Cetak / simpan PDF</button><a class="b s g" target="_blank" rel="noopener" href="${WA}?text=${encodeURIComponent('Halo FUNKUY, saya mau tanya pesanan '+o.id)}">${ico('chat','sm')} Tanya CS</a></div></div></div>`}

/* ulasan */
const RTAGS=['Original','Packing aman','Pengiriman cepat','Sesuai deskripsi','Admin ramah'];
function revH(){const v=R.rv,o=S.orders.find(x=>x.id==v.o),its=o?oItems(o).filter(i=>!(o.rvd||{})[i.p.id]):[];if(!o||!its.length){closeModal();return''}
 const p=pid(v.p)||its[0].p;v.p=p.id;
 return mh(ico('star')+' Beri ulasan')+(its.length>1?`<div class="bar">${its.map(i=>`<button class="chip sm ${i.p.id==p.id?'on':''}" data-a="rvp" data-v="${i.p.id}">${esc(i.p.n)}</button>`).join('')}</div>`:'')+
 `<div class="oi">${th(p)}<b class="f">${esc(p.n)}</b></div>
 <div class="bar" style="font-size:34px">${[1,2,3,4,5].map(n=>`<button class="st" data-a="rstar" data-v="${n}" aria-label="${n} bintang" style="font-size:34px">${n<=v.s?'★':'☆'}</button>`).join('')}</div>
 <div class="bar">${RTAGS.map(t=>`<button class="chip sm ${has(v.tags,t)?'on':''}" data-a="rtag" data-v="${t}">${t}</button>`).join('')}</div>
 <form class="col" data-sub="rev"><textarea class="in" name="t" placeholder="Ceritakan pengalamanmu (min. 10 karakter)">${esc(v.t||'')}</textarea><button class="b y">Kirim ulasan · +50 poin</button></form>`}

/* =========================================================
   3. PROMO
   ========================================================= */
pages.promo=()=>{const fl=P.filter(p=>vis(p)&&p.o).sort((a,b)=>pct(b)-pct(a));
 return crumb('Promo')+`<section class="pro-hero c-pink lt"><div><span class="eb">${ico('zap','sm')} Flash sale hari ini</span><h1>Diskon s.d. ${Math.max(0,...fl.map(pct))}% + voucher sampai Rp200rb</h1><p>Harga kembali normal tengah malam. Voucher bisa dipakai langsung di keranjang.</p></div>
 <div class="pro-cd"><span>Berakhir dalam</span><div class="cdb lg" data-cd="flash"></div></div></section>
 ${sec('Voucher <span class="hl">untukmu</span>','Ketuk “Pakai” dan voucher langsung terpasang di keranjang.')}
 <div class="tix">${VCH.map(v=>`<div class="tik"><div class="l c-${v.col} lt">${rpk(v.d)}<small>OFF</small></div><div class="r"><b class="f">${v.t}</b><small class="note">${v.s}</small><div class="row"><code>${v.c}</code><div class="bar"><button class="b xs" data-a="copy" data-v="${v.c}" aria-label="Salin kode">${ico('copy','sm')}</button><button class="b xs ${S.promo==v.c?'k':'y'}" data-a="pcode" data-v="${v.c}">${S.promo==v.c?'Terpasang':'Pakai'}</button></div></div></div></div>`).join('')}</div>
 ${sec(ico('zap')+' Flash sale',fl.length+' produk sedang diskon')}<div class="g">${fl.map(p=>card(p,1)).join('')}</div>
 ${sec('Keuntungan lain','')}<div class="ppro">${[['truck','Gratis ongkir','Reguler untuk belanja min. '+rp(FREE),'blu'],['wallet','Cicilan 0%','PayLater sampai 12 bulan','pur'],['star','Funkuy Points','1 poin tiap Rp50.000, tukar jadi voucher','yel']].map(([i,t,s,c])=>`<div><span class="tic c-${c}">${ico(i)}</span><div><b class="f">${t}</b><small class="note" style="display:block">${s}</small></div></div>`).join('')}</div>`};

/* =========================================================
   4. FUNKUY LAB
   ========================================================= */
const TM=[['PS4 Pro',2400000],['PS4 Slim',1900000],['Nintendo Switch (v1/v2)',2200000],['Xbox One S',1500000],['PS4 Fat',1400000],['Nintendo 3DS',700000]];
const TC=[['Mulus',1],['Lecet pemakaian',.8],['Ada kendala',.5]];
const WHEEL=[['+50 poin','pts',50],['HEMAT50','vch','HEMAT50'],['+100 poin','pts',100],['Zonk 😅','none',0],['GAMER25','vch','GAMER25'],['+200 poin','pts',200]];
const est=()=>Math.round(TM[R.tr.m][1]*TC[R.tr.c][1]*(R.tr.box?1:.9)/1e4)*1e4;
const lvl=()=>{const sp=S.orders.filter(o=>!o.batal).reduce((a,o)=>a+o.total,0),L=[['Bronze',0,'org'],['Silver',5e6,'blu'],['Gold',15e6,'yel'],['Platinum',4e7,'pur']];let i=0;while(i<L.length-1&&sp>=L[i+1][1])i++;return{n:L[i][0],c:L[i][2],sp,nx:L[i+1],pct:L[i+1]?clamp((sp-L[i][1])/(L[i+1][1]-L[i][1])*100,2,100):100}};

pages.lab=()=>{const spun=S.spin==today(),cats=['Konsol','Kaset','Aksesori'],bp=[0,1,2].map(i=>R.b[i]&&pid(R.b[i])),bn=bp.filter(Boolean).length,bsum=bp.reduce((a,p)=>a+(p?p.p:0),0),full=bn==3,L=lvl();
 return crumb('Funkuy Lab')+`<div class="ph"><div><h1 class="ttl">Funkuy <span class="hl">Lab</span></h1><p class="note">Tukar tambah, rakit paket hemat, spin harian, dan tukar poin.</p></div><span class="ptsbox c-yel lt">${ico('star','sm')} ${S.pts.toLocaleString('id-ID')} Funkuy Points</span></div>
 <div class="lab">
 <section class="sec"><h3><span class="tic c-org lt">${ico('refresh')}</span> Tukar tambah</h3><p class="note">Hitung estimasi nilai konsol lamamu. Potongannya langsung masuk keranjang.</p>
  <b class="f">Konsol lama</b><div class="bar">${TM.map((m,i)=>`<button class="chip sm ${R.tr.m==i?'on':''}" data-a="trm" data-v="${i}">${m[0]}</button>`).join('')}</div>
  <b class="f">Kondisi</b><div class="bar">${TC.map((c,i)=>`<button class="chip sm ${R.tr.c==i?'on':''}" data-a="trc" data-v="${i}">${c[0]}</button>`).join('')}</div>
  ${chk(R.tr.box,'trbox','box','Lengkap dengan dus & controller')}
  <div class="est c-grn lt"><small class="f">Estimasi potongan</small><b>${rp(est())}</b><small>Nilai final dicek teknisi saat barang diterima</small></div>
  <button class="b y" data-a="trapply">${S.trade?'Perbarui potongan':'Pakai potongan di keranjang'}</button>${S.trade?`<small class="ok-t">✓ Potongan ${rp(S.trade)} sudah terpasang di keranjang</small>`:''}</section>
 <section class="sec"><h3><span class="tic c-blu lt">${ico('box')}</span> Rakit paket</h3><p class="note">Pilih 1 konsol + 1 kaset + 1 aksesori, voucher BUNDLING Rp200.000 otomatis terpasang.</p>
  ${cats.map((c,ci)=>`<b class="f">${ci+1}. ${c}</b><div class="bar">${P.filter(p=>vis(p)&&p.s>0&&p.cat==c).slice(0,6).map(p=>`<button class="chip sm ${R.b[ci]==p.id?'on':''}" data-a="bpk" data-i="${ci}" data-v="${p.id}">${esc(p.n)}</button>`).join('')}</div>`).join('')}
  <div class="bpick">${bp.map(p=>p?th(p,'sm'):'<div class="th sm ph">?</div>').join('<b>+</b>')}</div>
  <div class="row"><span class="note">${full?'Harga paket':'Pilih '+(3-bn)+' produk lagi'}</span><b class="pr">${full?`${rp(bsum-200000)} <span class="old">${rp(bsum)}</span>`:rp(bsum)}</b></div>
  <button class="b y" data-a="bundle" ${full?'':'disabled'}>${ico('cart','sm')} Masukkan paket ke keranjang</button></section>
 <section class="sec"><h3><span class="tic c-pur lt">${ico('gift')}</span> Spin harian</h3><p class="note">Putar sekali sehari, menangkan poin atau voucher.</p>
  <div class="wheel-w"><div class="wheel" id="wheel">${WHEEL.map((w,i)=>`<span style="transform:rotate(${i*60+30}deg) translateY(-78px)">${w[0]}</span>`).join('')}</div><button class="hub" data-a="spin" ${spun?'disabled':''}>${spun?'Besok':'SPIN'}</button></div>
  <p class="note center">${spun?'Kamu sudah spin hari ini. Balik lagi besok ya!':'Gratis 1x per hari.'}</p></section>
 <section class="sec"><h3><span class="tic c-yel lt">${ico('star')}</span> Funkuy Points</h3>
  <div class="lvl c-${L.c} lt"><small class="f">Level member</small><h3>${L.n}</h3><div class="pb"><i style="width:${L.pct}%"></i></div><small>${L.nx?`Belanja ${rp(L.nx[1]-L.sp)} lagi untuk naik ke ${L.nx[0]}`:'Level tertinggi, mantap!'}</small></div>
  <div class="row"><span>Poin kamu</span><b class="f">${S.pts.toLocaleString('id-ID')}</b></div>
  <button class="b y" data-a="ptsx" ${S.pts>=500?'':'disabled'}>Tukar 500 poin → voucher Rp25.000</button>
  ${S.vch?`<small class="ok-t">✓ Voucher poin ${rp(S.vch)} terpasang di keranjang</small>`:''}<small class="note">Dapat 1 poin tiap belanja Rp50.000 dan +50 poin tiap ulasan.</small></section>
 </div>`};

/* =========================================================
   5. AKUN, ALAMAT, LOGIN
   ========================================================= */
pages.akun=()=>{const u=S.user,L=lvl(),cnt=f=>S.orders.filter(f).length;
 return crumb('Akun')+`<section class="prof c-${L.c} lt"><div class="avt">${esc((u?u.nama:'T')[0].toUpperCase())}</div><div><span class="eb">${ico('star','sm')} Member ${L.n}</span><h1>${u?esc(u.nama):'Tamu FUNKUY'}</h1><small>${u?esc(u.email):'Masuk untuk menyimpan pesanan & poin di akunmu'}</small><div class="pb"><i style="width:${L.pct}%"></i></div><small>${L.nx?`${rp(L.nx[1]-L.sp)} lagi ke ${L.nx[0]}`:'Level tertinggi'}</small></div>
 ${u?`<button class="b" data-a="logout">Keluar</button>`:`<button class="b y" data-a="go" data-p="login">Masuk / Daftar</button>`}</section>
 <div class="stats">${[['Funkuy Points',S.pts.toLocaleString('id-ID'),'lab','star'],['Pesanan',S.orders.length,'pesanan','receipt'],['Wishlist',S.wish.length,'wishlist','heart'],['Ulasan',S.rev.filter(r=>r.by==(u?u.nama:'Kamu')).length,'pesanan','chat']].map(([t,n,g,i])=>`<a class="stat" data-a="go" data-p="${g}">${ico(i)}<b>${n}</b><small>${t}</small></a>`).join('')}</div>
 ${sec('Pesanan saya','',`<button class="lnk xs" data-a="go" data-p="pesanan">Lihat semua</button>`)}
 <div class="ostrip">${[['Menunggu bayar','wallet'],['Diproses','box'],['Dikirim','truck'],['Selesai','check']].map(([t,i])=>{const n=cnt(oFilt[t]);return`<a data-a="otab" data-v="${t}" data-g="1">${ico(i)}${t}${n?`<em class="bd">${n}</em>`:''}</a>`}).join('')}</div>
 ${sec('Menu','')}<div class="menu">${[['pin','Alamat tersimpan','addrm',''],['heart','Wishlist','go','wishlist'],['gift','Funkuy Lab & poin','go','lab'],['tag','Promo & voucher','go','promo'],['chat','Bantuan & FAQ','go','bantuan']].map(([i,t,a,p])=>`<a class="mi" data-a="${a}" data-p="${p}"><span class="tic c-${COLS[(t.length)%6]} lt">${ico(i)}</span><b>${t}</b>${ico('chev','sm')}</a>`).join('')}</div>
 ${sec('Pengaturan','')}<div class="sec setg">
  <div class="row"><div><b class="f">Notifikasi WhatsApp</b><small class="note">Update pesanan & restock</small></div><button class="tgl ${S.pref.wa?'on':''}" data-a="pref" data-v="wa" aria-pressed="${!!S.pref.wa}" aria-label="Notifikasi WhatsApp"></button></div>
  <div class="row"><div><b class="f">Email promo</b><small class="note">Maks. 1 email per minggu</small></div><button class="tgl ${S.pref.mail?'on':''}" data-a="pref" data-v="mail" aria-pressed="${!!S.pref.mail}" aria-label="Email promo"></button></div>
  <div class="row"><div><b class="f">Tema gelap</b><small class="note">Ikuti tombol di header</small></div><button class="tgl ${isDark()?'on':''}" data-a="theme" aria-label="Tema gelap"></button></div>
  <div class="row"><div><b class="f">Bersihkan cache lokal</b><small class="note">Segarkan ulang data tampilan di browser ini</small></div><button class="b s ghost" data-a="reset">${ico('refresh','sm')} Reset</button></div></div>`};

function addrM(){const fm=R.af;return mh(ico('pin')+' Alamat tersimpan')+(S.addr.map(a=>`<div class="line"><div style="flex:1;min-width:0"><b class="f">${esc(a.lbl||'Alamat')} · ${esc(a.nama)} ${S.addrMain==a.id?'<span class="tg grn">Utama</span>':''}</b><small class="note" style="display:block">${addrTxt(a)} · ${esc(a.wa)}</small></div>
 <div class="bar">${S.addrMain!=a.id?`<button class="lnk xs" data-a="admain" data-i="${a.id}">Jadikan utama</button>`:''}<button class="b xs ic" data-a="addel" data-i="${a.id}" aria-label="Hapus alamat">${ico('trash','sm')}</button></div></div>`).join('')||'<p class="note">Belum ada alamat.</p>')+
 (fm?addrForm():`<button class="b y" data-a="adnew">${ico('plus','sm')} Tambah alamat</button>`)}

pages.login=()=>{const m=R.lt=='masuk';
 return`<section class="auth"><div class="ap c-yel lt"><span class="logo"><i></i><i></i><i></i><i></i><i></i><i></i></span><h2>Gabung jadi member FUNKUY</h2>
 <ul>${[['star','Kumpulkan Funkuy Points tiap belanja'],['truck','Lacak semua pesanan di satu tempat'],['gift','Spin harian & voucher khusus member'],['shield','Checkout lebih cepat, alamat tersimpan']].map(([i,t])=>`<li><span class="tic c-${COLS[t.length%6]}">${ico(i)}</span>${t}</li>`).join('')}</ul></div>
 <form data-sub="login"><div class="ltab"><button type="button" class="${m?'on':''}" data-a="ltab" data-v="masuk">Masuk</button><button type="button" class="${m?'':'on'}" data-a="ltab" data-v="daftar">Daftar</button></div>
 ${m?'':`<label class="fl">Nama lengkap<input class="in" name="nama" required autocomplete="name"></label>`}
 <label class="fl">Email<input class="in" name="email" type="email" required autocomplete="email" placeholder="kamu@email.com"></label>
 <label class="fl">Password<div class="pw"><input class="in" name="pw" type="password" required minlength="6" autocomplete="${m?'current-password':'new-password'}" placeholder="Min. 6 karakter"></div></label>
 <button class="b y full">${m?'Masuk':'Buat akun'}</button><div class="or">atau</div>
 <button type="button" class="b full" data-a="guest">Lanjut sebagai tamu</button></form></section>`};

/* =========================================================
   6. BANTUAN
   ========================================================= */
const FAQ=[['Apakah semua produk original?','Ya. Semua konsol, kaset, dan aksesori 100% original, segel pabrik, dan bergaransi resmi. Kalau terbukti tidak original, uang kembali 100%.'],
 ['Berapa lama pengiriman?','Pesanan sebelum 15.00 dikirim di hari yang sama. Estimasi tiba 1–3 hari untuk Jawa dan 4–7 hari untuk luar Jawa, tergantung kurir.'],
 ['Bagaimana cara pakai kode promo?','Buka keranjang, ketik kode atau ketuk chip voucher (FUNKUY10, BUNDLING, HEMAT50, GAMER25). Potongan langsung terlihat di total kalau syaratnya terpenuhi.'],
 ['Metode pembayaran apa saja?','QRIS, Virtual Account (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO, DANA, ShopeePay), PayLater cicilan 0%, dan COD dengan biaya Rp5.000.'],
 ['Bagaimana cara klaim garansi?','Hubungi CS via WhatsApp dengan nomor pesanan dan video kendala. Klaim dibantu sampai ke service center resmi.'],
 ['Bisa retur atau tukar barang?','Bisa, maks. 7 hari setelah barang tiba, dengan segel dan dus lengkap serta video unboxing. Ajukan dari menu Pesanan.'],
 ['Bagaimana tukar tambah konsol lama?','Hitung estimasi di Funkuy Lab, pakai potongannya di keranjang, lalu kirim konsol lama saat kurir mengantar pesanan baru.'],
 ['Apa itu Funkuy Points?','Poin dari setiap belanja (1 poin per Rp50.000) dan ulasan (+50). 500 poin bisa ditukar voucher Rp25.000 di Funkuy Lab.']];

pages.bantuan=()=>{const q=R.fq.trim().toLowerCase(),r=FAQ.filter(([a,b])=>!q||(a+' '+b).toLowerCase().includes(q));
 return crumb('Bantuan')+`<section class="help-h c-blu lt"><span class="eb">${ico('chat','sm')} Pusat bantuan</span><h1 class="ttl">Ada yang bisa kami bantu?</h1>
 <div class="srch">${ico('search')}<input class="in" placeholder="Cari pertanyaan, misal “garansi”" value="${esc(R.fq)}" data-in="fq" aria-label="Cari FAQ"></div></section>
 <div class="hgrid" style="margin-top:22px"><div class="col">${r.length?r.map(([a,b],i)=>`<details class="fq" ${q&&i==0?'open':''}><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join(''):`<div class="empty"><h3>Belum ada jawaban untuk “${esc(R.fq)}”</h3><a class="b g" target="_blank" rel="noopener" href="${WA}?text=${encodeURIComponent('Halo FUNKUY, saya mau tanya: '+R.fq)}">Tanya CS via WhatsApp</a></div>`}</div>
 <aside class="col"><div class="sec"><h3>${ico('truck')} Cek status pesanan</h3><form class="col" data-sub="cek"><input class="in s" name="r" placeholder="No. pesanan (FK-…) atau resi" required><button class="b y s">Cek</button></form>${R.cek?`<div class="box">${R.cek}</div>`:''}</div>
 <div class="sec"><h3>${ico('chat')} Chat CS</h3><p class="note">Setiap hari 09.00–21.00 WIB. Rata-rata dibalas &lt; 5 menit.</p><a class="b g" target="_blank" rel="noopener" href="${WA}?text=${encodeURIComponent('Halo FUNKUY, saya butuh bantuan')}">${ico('chat','sm')} WhatsApp CS</a></div></aside></div>`};

/* =========================================================
   AKSI TOMBOL (ditambahkan ke objek A dari app.js)
   ========================================================= */
const ordById=id=>S.orders.find(o=>o.id==id);
async function advance(o){if(!o||o.batal||o.st>=4)return;o.st++;o.log[o.st]=now();
 if(o.st==3&&!o.resi)o.resi=(o.kurir.startsWith('J&T')?'JT':o.kurir.startsWith('SiCepat')?'SCP':o.kurir.startsWith('Kurir')?'INST':'JNE')+String(Math.floor(1e9+Math.random()*9e9));
 if(o.st==4&&!o.ptsG){const g=pts(o.total);S.pts+=g;o.ptsG=1;notify('star',`+${g} Funkuy Points`,`Dari pesanan ${o.id}`,'lab','yel')}
 if(typeof db!=='undefined'&&db){
  await db.from('orders').update({st:o.st,log:o.log,resi:o.resi,pts_g:o.ptsG||0}).eq('id',o.id);
 }
 notify(['receipt','check','box','truck','home'][o.st],`Pesanan ${o.id}: ${ST[o.st]}`,o.st==3?'Resi '+o.resi:o.st==4?'Jangan lupa beri ulasan ya!':'Kami kabari update berikutnya','pesanan',STC[o.st])}

Object.assign(A,{
 /* checkout */
 co:()=>{const t=tot();if(!t.items.length)return toast('Keranjang masih kosong');
  const bad=t.items.find(i=>i.q>i.p.s);if(bad)return toast(`Stok ${bad.p.n} tinggal ${bad.p.s}, kurangi jumlahnya dulu`);
  const prev=R.co||{};R.co={addr:addrOf(prev.addr)?prev.addr:S.addrMain,k:prev.k||0,m:prev.m||0,pack:!!prev.pack,na:0};
  if(!addrOf(R.co.addr)&&S.addr.length)R.co.addr=S.addr[0].id;
  closeDrawer();modal(coH(),'wide','co')},
 coback:()=>{closeModal();drawer('cart')},
 coad:el=>{R.co.addr=+el.dataset.i;coUpd()},
 cona:()=>{R.co.na=!R.co.na;coUpd()},
 cok:el=>{R.co.k=+el.dataset.i;coUpd()},
 com:el=>{R.co.m=+el.dataset.i;coUpd()},
 copack:()=>{R.co.pack=!R.co.pack;coUpd()},
 coplace:()=>placeOrder(),
 opaid:el=>payOrder(ordOf(el)),
 paylater:()=>{closeModal();go('pesanan');toast('Pesanan disimpan. Bayar dari menu Pesanan sebelum batas waktu.')},
 /* pesanan */
 otab:el=>{R.otab=el.dataset.v;if(el.dataset.g||R.page!='pesanan')go('pesanan');else render()},
 opay:el=>{const o=ordOf(el);if(o)modal(payH(o),'mid','pay')},
 ocancel:async el=>{const o=ordOf(el);if(!o||o.batal||o.st>=3)return;if(!confirm(`Batalkan pesanan ${o.id}?`))return;
  o.batal=now();
  for(const i of oItems(o)){
   i.p.s+=i.q;i.p.sold=Math.max(0,i.p.sold-i.q);
   if(typeof db!=='undefined'&&db)await db.rpc('update_product_stock',{p_id:i.p.id,qty_delta:i.q});
  }
  if(typeof db!=='undefined'&&db)await db.from('orders').update({batal:o.batal}).eq('id',o.id);
  notify('x',`Pesanan ${o.id} dibatalkan`,o.st>=1&&!o.cod?'Dana dikembalikan 1–3 hari kerja':'Stok sudah dikembalikan','pesanan','pink');toast('Pesanan dibatalkan');render();if(R.mod)closeModal()},
 odone:async el=>{const o=ordOf(el);if(o&&o.st==3){await advance(o);toast('Terima kasih! Pesanan selesai');render()}},
 odet:el=>{const o=ordOf(el);if(o)modal(detH(o),'mid','det')},
 oret:async el=>{const o=ordOf(el);if(!o||!confirm(`Ajukan retur untuk ${o.id}? CS akan menghubungi via WhatsApp.`))return;o.retur=now();
  if(typeof db!=='undefined'&&db)await db.from('orders').update({retur:o.retur}).eq('id',o.id);
  notify('refresh',`Retur ${o.id} diajukan`,'CS akan menghubungi dalam 1x24 jam','pesanan','org');toast('Retur diajukan');render()},
 obuy:el=>{const o=ordOf(el);if(!o)return;let n=0;oItems(o).forEach(i=>{const q=Math.min(i.q,i.p.s-inCart(i.p.id));if(q>0&&vis(i.p)){S.cart[i.k]=(S.cart[i.k]||0)+q;n++}});
  if(!n)return toast('Produknya sedang habis');toast(n+' produk masuk keranjang');render();drawer('cart')},
 orev:el=>{R.rv={o:el.dataset.id,p:null,s:5,tags:[],t:''};const h=revH();if(h)modal(h,'','rev')},
 rvp:el=>{R.rv.p=+el.dataset.v;remod('rev',revH())},
 rstar:el=>{R.rv.s=+el.dataset.v;const t=$('#mm textarea');if(t)R.rv.t=t.value;remod('rev',revH())},
 rtag:el=>{tog(R.rv.tags,el.dataset.v);const t=$('#mm textarea');if(t)R.rv.t=t.value;remod('rev',revH())},
 print:()=>window.print(),
 /* lab */
 trm:el=>{R.tr.m=+el.dataset.v;render()},trc:el=>{R.tr.c=+el.dataset.v;render()},trbox:()=>{R.tr.box=!R.tr.box;render()},
 trapply:()=>{S.trade=est();toast(`Potongan tukar tambah ${rp(S.trade)} terpasang`,['Lihat keranjang','cart']);render()},
 bpk:el=>{const i=+el.dataset.i,v=+el.dataset.v;R.b[i]=R.b[i]==v?0:v;render()},
 bundle:el=>{const ids=[0,1,2].map(i=>R.b[i]).filter(Boolean);if(ids.length<3)return;let ok=true;ids.forEach(id=>{if(ok&&!addCart(id,null,1,1))ok=false});if(!ok)return;S.promo='BUNDLING';R.b=[];toast('Paket masuk keranjang, BUNDLING terpasang');render();drawer('cart')},
 spin:el=>{if(S.spin==today())return;el.disabled=true;const i=Math.floor(Math.random()*WHEEL.length),w=$('#wheel'),done=()=>{const[t,k,v]=WHEEL[i];S.spin=today();
   if(k=='pts'){S.pts+=v;notify('gift','Hadiah spin: '+t,'Poin sudah masuk','lab','pur')}else if(k=='vch'){S.promo=v;notify('gift','Hadiah spin: voucher '+v,'Sudah terpasang di keranjang','promo','pur')}
   toast(k=='none'?'Yah, zonk! Coba lagi besok':'Selamat! Kamu dapat '+t);render()};
  if(RM||!w)return done();w.style.transform=`rotate(${1800+360-(i*60+30)}deg)`;setTimeout(done,4200)},
 ptsx:()=>{if(S.pts<500)return toast('Poin belum cukup');S.pts-=500;S.vch+=25000;toast('Voucher Rp25.000 terpasang di keranjang',['Lihat keranjang','cart']);render()},
 /* akun & login */
 ltab:el=>{R.lt=el.dataset.v;render()},
 guest:()=>{const a=R.after;R.after='';go('home');if(a=='co')setTimeout(A.co,50)},
 logout:()=>{if(!confirm('Keluar dari akun?'))return;S.user=null;toast('Kamu sudah keluar');render()},
 pref:el=>{const k=el.dataset.v;S.pref[k]=!S.pref[k];render()},
 reset:()=>{if(!confirm('Bersihkan cache lokal di browser ini?'))return;try{localStorage.removeItem(KEY)}catch(e){}location.hash='#/';location.reload()},
 addrm:()=>{R.af=0;modal(addrM(),'mid','addr')},
 adnew:()=>{R.af=1;remod('addr',addrM(),'mid')},
 admain:el=>{S.addrMain=+el.dataset.i;save();remod('addr',addrM(),'mid')},
 addel:el=>{const id=+el.dataset.i;S.addr=S.addr.filter(a=>a.id!=id);if(S.addrMain==id)S.addrMain=(S.addr[0]||{}).id||0;save();remod('addr',addrM(),'mid')}
});

/* input, change, submit */
Object.assign(IN,{oq:el=>{R.oq=el.value;render()},fq:el=>{R.fq=el.value;render()}});
Object.assign(SUB,{
 addr:f=>{const g=n=>f[n].value.trim(),wa=g('wa').replace(/\D/g,'');
  if(!g('nama')||!g('al')||!g('pos'))return toast('Lengkapi data alamat dulu');if(!/^(08|628)\d{7,12}$/.test(wa))return toast('Nomor WhatsApp belum valid');
  const a={id:Math.max(0,...S.addr.map(x=>x.id))+1,lbl:g('lbl')||'Alamat',nama:g('nama'),wa:g('wa'),al:g('al'),kota:g('kota'),pos:g('pos')};
  S.addr.push(a);if(!addrOf(S.addrMain))S.addrMain=a.id;save();toast('Alamat disimpan');
  if(R.mod=='co'){R.co.addr=a.id;R.co.na=0;coUpd()}else{R.af=0;remod('addr',addrM(),'mid')}},
 login:f=>{const em=f.email.value.trim(),pw=f.pw.value,nm=f.nama?f.nama.value.trim():'';
  if(!/^\S+@\S+\.\S+$/.test(em))return toast('Email belum valid');if(pw.length<6)return toast('Password minimal 6 karakter');
  const nama=nm||em.split('@')[0].replace(/^\w/,c=>c.toUpperCase());S.user={nama,email:em};
  notify('user','Halo, '+nama+'!',R.lt=='daftar'?'Akun berhasil dibuat. Selamat belanja!':'Kamu sudah masuk','akun','yel');
  toast('Selamat datang, '+nama+'!');const a=R.after;R.after='';go(a=='co'?'home':'akun');if(a=='co')setTimeout(A.co,50)},
 rev:async f=>{const v=R.rv,t=f.t.value.trim(),o=ordById(v.o);if(t.length<10)return toast('Ulasan minimal 10 karakter');if(!o)return closeModal();
  S.rev.unshift({p:v.p,s:v.s,t,by:S.user?S.user.nama:'Kamu',at:now(),tags:[...v.tags]});o.rvd=o.rvd||{};o.rvd[v.p]=1;S.pts+=50;
  if(typeof db!=='undefined'&&db)await db.from('orders').update({rvd:o.rvd}).eq('id',o.id);
  toast('Ulasan terkirim, +50 poin');render();const left=oItems(o).filter(i=>!o.rvd[i.p.id]);if(left.length){R.rv={o:o.id,p:left[0].p.id,s:5,tags:[],t:''};remod('rev',revH())}else closeModal()},
 cek:f=>{const v=f.r.value.trim().toUpperCase(),o=S.orders.find(x=>x.id.toUpperCase()==v||(x.resi||'').toUpperCase()==v);
  R.cek=o?`<b class="f">${o.id}</b> ${pill(o)}<small>${oItems(o).map(i=>esc(i.p.n)).join(', ')}${o.resi?'<br>Resi '+esc(o.kurir)+' '+o.resi:''}</small><button class="lnk xs" data-a="odet" data-id="${o.id}">Lihat detail</button>`:`<small class="low">Pesanan atau resi “${esc(v)}” tidak ditemukan.</small>`;render()}
});

/* pesanan "menunggu bayar" yang lewat 24 jam otomatis batal */
(function expire(){const t=now();let ch=0;S.orders.forEach(o=>{if(!o.batal&&o.st==0&&o.exp&&t>o.exp){o.batal=t;ch=1;oItems(o).forEach(i=>{i.p.s+=i.q})}});if(ch)save()})();

/* === Wajib Login Sebelum Checkout === */
(function () {
  if (typeof A !== 'undefined' && typeof A.co === 'function') {
    const _origCo = A.co;
    A.co = function (...args) {
      if (!S.user) {
        R.afterLogin = 'co';
        closeAll();
        toast('Silakan masuk atau daftar dulu untuk lanjut checkout');
        go('login');
        return;
      }
      return _origCo.apply(this, args);
    };
  }

  // Pantau jika user baru saja selesai login / daftar, otomatis buka checkout
  let _wasLoggedIn = !!S.user;
  const _origRender = render;
  render = function (...args) {
    _origRender.apply(this, args);
    if (!_wasLoggedIn && S.user && R.afterLogin === 'co') {
      R.afterLogin = null;
      setTimeout(() => A.co(), 150);
    }
    _wasLoggedIn = !!S.user;
  };
})();

/* === Kunci Akses & Kosongkan Data Guest saat Belum Login === */
(function () {
  const butuhLogin = () => {
    closeAll();
    toast('Silakan masuk atau daftar dulu untuk melanjutkan');
    go('login');
  };

  // 1. Paksa S.orders, S.cart, S.wish, S.notif kosong selama belum login (!S.user)
  const _origRender = render;
  render = function (...args) {
    if (!S.user) {
      S.orders = [];
      S.cart = {};
      S.wish = [];
      S.notif = [];
      S.pts = 0;
    }
    _origRender.apply(this, args);
  };

  const _origChrome = chrome;
  chrome = function (...args) {
    if (!S.user) {
      S.orders = [];
      S.cart = {};
      S.wish = [];
      S.notif = [];
    }
    _origChrome.apply(this, args);
  };

  // 2. Blokir tombol Keranjang, Wishlist, Notifikasi, Beli & Checkout saat guest
  ['add', 'addp', 'addfbt', 'buy', 'cart', 'wish', 'wish2cart', 'notifs', 'co'].forEach(act => {
    if (typeof A[act] === 'function') {
      const orig = A[act];
      A[act] = function (...args) {
        if (!S.user) {
          R.afterLogin = (act === 'co' || act === 'buy') ? 'co' : null;
          return butuhLogin();
        }
        return orig.apply(this, args);
      };
    }
  });

  // 3. Blokir akses halaman #/wishlist dan #/pesanan saat guest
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

  // 4. Jika user baru selesai login/daftar dari alur checkout, otomatis buka checkout
  let _wasLoggedIn = !!S.user;
  const _prevRender = render;
  render = function (...args) {
    _prevRender.apply(this, args);
    if (!_wasLoggedIn && S.user && R.afterLogin === 'co') {
      R.afterLogin = null;
      setTimeout(() => A.co(), 150);
    }
    _wasLoggedIn = !!S.user;
  };
})();