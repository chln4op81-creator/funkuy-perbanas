const SUPABASE_URL = 'https://wuruvbcvdmsioisnrjze.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_xCiBqnqbisVo2L2x6b-Xvg_Frk8vZOV';
const db = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

let P0=[
{id:1,n:'PlayStation 5 Slim',cat:'Konsol',pl:'PlayStation',k:'ps5 sony slim',p:7499000,s:4,c:'blu',ic:'tower',img:'img/produk/1.svg',r:4.9,sold:312,tag:'Terlaris',v:['Digital','Disc'],vp:{Disc:1000000},
 d:'Konsol PS5 generasi terbaru yang lebih ramping dengan SSD 1 TB super cepat. Main game 4K hingga 120 fps, ray tracing, dan haptic feedback lewat DualSense.',
 spec:{'Penyimpanan':'1 TB SSD','Resolusi':'Hingga 4K 120 fps','Isi paket':'Konsol, DualSense, kabel HDMI, kabel daya','Garansi':'Garansi resmi 1 tahun (contoh)'}},
{id:2,n:'Nintendo Switch OLED',cat:'Konsol',pl:'Nintendo',k:'switch oled nintendo',p:4699000,o:4999000,s:4,c:'org',ic:'hand',img:'img/produk/2.svg',r:4.9,sold:528,tag:'Terlaris',v:['Putih','Neon'],
 d:'Layar OLED 7 inci yang lebih cerah, dock dengan port LAN, dan penyimpanan 64 GB. Main di TV, meja, atau genggaman.',
 spec:{'Layar':'OLED 7 inci','Penyimpanan':'64 GB (bisa microSD)','Isi paket':'Konsol, dock, sepasang Joy-Con, grip, HDMI, adaptor','Garansi':'Garansi resmi 1 tahun (contoh)'}},
{id:3,n:'Xbox Series S 512GB',cat:'Konsol',pl:'Xbox',k:'xbox series s microsoft',p:4499000,s:3,c:'grn',ic:'box',img:'img/produk/3.svg',r:4.8,sold:141,
 d:'Konsol next-gen paling ringkas. Full digital, cocok buat langganan Game Pass dengan ratusan game.',
 spec:{'Penyimpanan':'512 GB SSD','Resolusi':'1440p hingga 120 fps','Isi paket':'Konsol, 1 controller, HDMI, kabel daya','Garansi':'Garansi resmi 1 tahun (contoh)'}},
{id:4,n:'Elden Ring (kaset PS5)',cat:'Kaset',pl:'PlayStation',g:'Action RPG',k:'elden ring fromsoftware rpg',p:549000,o:649000,s:12,c:'pink',ic:'disc',img:'img/produk/4.svg',r:4.9,sold:403,tag:'Hemat',
 d:'Petualangan open-world action RPG dari FromSoftware. Kaset fisik original, segel pabrik, region Asia.',
 spec:{'Format':'Disc fisik PS5','Region':'Asia (R3)','Bahasa':'Inggris, subtitle Indonesia tidak tersedia','Pemain':'1 pemain, online multipemain'}},
{id:5,n:'Zelda: Tears of the Kingdom',cat:'Kaset',pl:'Nintendo',g:'Adventure',k:'zelda totk link',p:799000,s:7,c:'yel',ic:'cart',img:'img/produk/5.svg',r:5.0,sold:377,tag:'Terlaris',
 d:'Jelajahi daratan dan langit Hyrule dengan kemampuan baru untuk merakit kendaraan dan senjata. Kartrid Switch original.',
 spec:{'Format':'Kartrid Switch','Region':'Asia','Bahasa':'Inggris','Pemain':'1 pemain'}},
{id:6,n:'DualSense Wireless Controller',cat:'Aksesori',pl:'PlayStation',k:'dualsense stik ps5 controller',p:1199000,s:9,c:'pur',ic:'pad',img:'img/produk/6.svg',r:4.8,sold:265,v:['Putih','Hitam','Merah'],
 d:'Controller nirkabel PS5 dengan haptic feedback, adaptive trigger, dan mikrofon bawaan.',
 spec:{'Koneksi':'Bluetooth, USB-C','Baterai':'Hingga 12 jam','Fitur':'Haptic feedback, adaptive trigger, mic','Garansi':'Garansi resmi 6 bulan (contoh)'}},
{id:7,n:'Mario Kart 8 Deluxe',cat:'Kaset',pl:'Nintendo',g:'Racing',k:'mario kart balapan',p:729000,s:6,c:'pink',ic:'cart',img:'img/produk/7.svg',r:4.9,sold:451,
 d:'Game balap paling seru untuk main bareng, sampai 4 pemain di satu layar. Kartrid Switch original.',
 spec:{'Format':'Kartrid Switch','Region':'Asia','Bahasa':'Inggris','Pemain':'1–4 pemain lokal, 12 online'}},
{id:8,n:'Headset Wireless Pro',cat:'Aksesori',pl:'PlayStation',k:'headset headphone pulse',p:1499000,s:0,c:'blu',ic:'head',img:'img/produk/8.svg',r:4.7,sold:98,
 d:'Headset nirkabel dengan audio 3D, mikrofon noise-cancelling, dan baterai tahan lama.',
 spec:{'Koneksi':'Wireless 2.4 GHz, USB-C','Baterai':'Hingga 15 jam','Mikrofon':'Noise-cancelling','Garansi':'Garansi resmi 6 bulan (contoh)'}},
{id:9,n:'EA Sports FC 25 (kaset PS5)',cat:'Kaset',pl:'PlayStation',g:'Sport',k:'fifa fc bola sepak',p:799000,o:899000,s:10,c:'grn',ic:'disc',img:'img/produk/9.svg',r:4.6,sold:220,tag:'Hemat',
 d:'Game sepak bola dengan liga dan klub berlisensi. Kaset fisik original.',
 spec:{'Format':'Disc fisik PS5','Region':'Asia (R3)','Bahasa':'Inggris','Pemain':'1–4 pemain, online'}},
{id:10,n:'Mouse Gaming RGB',cat:'Aksesori',pl:'PC',k:'mouse rgb pc gaming',p:349000,s:15,c:'pur',ic:'mouse',img:'img/produk/10.svg',r:4.7,sold:189,
 d:'Mouse gaming ringan dengan sensor 12.000 DPI, 6 tombol programmable, dan RGB.',
 spec:{'Sensor':'Optik 12.000 DPI','Tombol':'6, bisa diprogram','Berat':'68 gram','Koneksi':'USB kabel paracord'}},
{id:11,n:'Nintendo Switch Lite',cat:'Konsol',pl:'Nintendo',k:'switch lite handheld',p:2999000,s:8,c:'yel',ic:'hand',img:'img/produk/11.svg',r:4.8,sold:160,tag:'Baru',v:['Kuning','Biru','Abu'],
 d:'Switch versi genggam yang ringan dan ringkas. Pas buat main di perjalanan.',
 spec:{'Layar':'LCD 5,5 inci','Penyimpanan':'32 GB (bisa microSD)','Isi paket':'Konsol, adaptor','Garansi':'Garansi resmi 1 tahun (contoh)'}},
{id:12,n:'Switch Pro Controller',cat:'Aksesori',pl:'Nintendo',k:'pro controller stik switch',p:999000,o:1099000,s:5,c:'org',ic:'pad',img:'img/produk/12.svg',r:4.8,sold:133,tag:'Hemat',
 d:'Controller premium untuk sesi main panjang di Switch, dengan HD rumble dan baterai awet.',
 spec:{'Koneksi':'Bluetooth, USB-C','Baterai':'Hingga 40 jam','Fitur':'HD rumble, NFC amiibo','Garansi':'Garansi resmi 6 bulan (contoh)'}},
{id:13,n:"Marvel's Spider-Man 2 (kaset PS5)",cat:'Kaset',pl:'PlayStation',g:'Action',k:'spiderman spider man marvel',p:899000,o:1029000,s:9,c:'pink',ic:'disc',img:'img/produk/13.svg',r:4.9,sold:290,tag:'Hemat',
 d:'Ayunkan jaring di New York sebagai Peter Parker dan Miles Morales. Kaset fisik original.',
 spec:{'Format':'Disc fisik PS5','Region':'Asia (R3)','Bahasa':'Inggris, subtitle Indonesia','Pemain':'1 pemain'}},
{id:14,n:'Xbox Wireless Controller',cat:'Aksesori',pl:'Xbox',k:'stik xbox controller pc',p:949000,s:6,c:'grn',ic:'pad',img:'img/produk/14.svg',r:4.7,sold:120,v:['Carbon Black','Robot White'],
 d:'Controller Xbox terbaru, juga bisa dipakai di PC dan HP lewat Bluetooth.',
 spec:{'Koneksi':'Xbox Wireless, Bluetooth, USB-C','Baterai':'2x AA, hingga 40 jam','Fitur':'Tombol share, D-pad hybrid','Garansi':'Garansi resmi 6 bulan (contoh)'}},
{id:15,n:'Animal Crossing: New Horizons',cat:'Kaset',pl:'Nintendo',g:'Simulasi',k:'animal crossing acnh pulau',p:699000,s:11,c:'grn',ic:'cart',img:'img/produk/15.svg',r:4.9,sold:260,
 d:'Bangun pulau impianmu, kumpulkan serangga, dan main bareng teman. Kartrid Switch original.',
 spec:{'Format':'Kartrid Switch','Region':'Asia','Bahasa':'Inggris','Pemain':'1–4 pemain lokal, 8 online'}},
{id:16,n:'Keyboard Mekanikal 75%',cat:'Aksesori',pl:'PC',k:'keyboard mechanical pc rgb',p:899000,s:7,c:'blu',ic:'kb',img:'img/produk/16.svg',r:4.8,sold:87,tag:'Baru',v:['Red switch','Brown switch'],vp:{'Brown switch':50000},
 d:'Keyboard mekanikal layout 75% hot-swappable dengan RGB per tombol dan koneksi tri-mode.',
 spec:{'Layout':'75%, 84 tombol','Switch':'Hot-swap 5 pin','Koneksi':'USB-C, Bluetooth, 2.4 GHz','Baterai':'4000 mAh'}},
{id:17,n:'Forza Horizon 5 (Xbox)',cat:'Kaset',pl:'Xbox',g:'Racing',k:'forza balapan mobil',p:599000,s:5,c:'blu',ic:'disc',img:'img/produk/17.svg',r:4.8,sold:75,
 d:'Balapan open-world di Meksiko dengan ratusan mobil. Disc fisik original untuk Xbox Series X|S dan Xbox One.',
 spec:{'Format':'Disc fisik Xbox','Region':'Asia','Bahasa':'Inggris','Pemain':'1 pemain, online'}},
{id:18,n:'Charging Station DualSense',cat:'Aksesori',pl:'PlayStation',k:'charger cas stik dualsense dock',p:429000,s:13,c:'yel',ic:'pad',img:'img/produk/18.svg',r:4.7,sold:142,tag:'Baru',
 d:'Isi daya dua DualSense sekaligus tanpa perlu menyalakan konsol.',
 spec:{'Kapasitas':'2 controller','Waktu isi':'Sekitar 3 jam','Daya':'Adaptor AC','Garansi':'Garansi resmi 6 bulan (contoh)'}}];

async function syncProductsFromSupabase() {
  if (!db) return;
  const { data, error } = await db
    .from('products')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Supabase fetch error:', error);
    return;
  }

  if (data && data.length > 0) {
    const cleanData = data.map(item => {
      const obj = {};
      for (const key in item) {
        if (item[key] !== null) obj[key] = item[key];
      }
      return obj;
    });

    P0.length = 0;
    P0.push(...cleanData);
    console.log('✅ Data produk berhasil dimuat dari Supabase:', P0.length, 'item');
    window.__sbLoaded = true;
    window.dispatchEvent(new Event('supabase:products-loaded'));
  }
}

syncProductsFromSupabase();

async function syncOrdersFromSupabase() {
  if (!db) return;
  const { data, error } = await db
    .from('orders')
    .select('*')
    .order('at', { ascending: false });

  if (error) {
    console.error('Supabase orders fetch error:', error);
    return;
  }

  if (data && typeof S !== 'undefined') {
    S.orders = data.map(o => ({
      ...o,
      ptsG: o.pts_g || 0
    }));
    if (typeof save === 'function') save();
    if (typeof render === 'function') render();
  }
}

syncOrdersFromSupabase();

if (typeof db !== 'undefined' && db) {
  db.channel('realtime-toko')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, payload => {
      if (typeof P === 'undefined') return;

      if (payload.eventType === 'INSERT') {
        if (!P.some(x => x.id === payload.new.id)) {
          P.push(payload.new);
          if (typeof P0 !== 'undefined') P0.push(payload.new);
        }
      } else if (payload.eventType === 'UPDATE') {
        const idx = P.findIndex(x => x.id === payload.new.id);
        if (idx > -1) P[idx] = { ...P[idx], ...payload.new };
        if (typeof P0 !== 'undefined') {
          const idx0 = P0.findIndex(x => x.id === payload.new.id);
          if (idx0 > -1) P0[idx0] = { ...P0[idx0], ...payload.new };
        }
      } else if (payload.eventType === 'DELETE') {
        const idx = P.findIndex(x => x.id === payload.old.id);
        if (idx > -1) P.splice(idx, 1);
      }

      if (typeof save === 'function') save();
      if (typeof render === 'function') render();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, payload => {
      if (typeof S === 'undefined' || !Array.isArray(S.orders)) return;

      if (payload.eventType === 'UPDATE') {
        const idx = S.orders.findIndex(x => x.id === payload.new.id);
        if (idx > -1) {
          S.orders[idx] = { ...S.orders[idx], ...payload.new, ptsG: payload.new.pts_g || 0 };
          if (typeof save === 'function') save();
          if (typeof render === 'function') render();
        }
      }
    })
    .subscribe();
}