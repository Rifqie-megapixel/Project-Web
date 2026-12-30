/* ============================================================
   Detail Produk — isi halaman mengikuti ?id= di URL
   ============================================================ */
(() => {
  'use strict';
  const rp = window.FloraCart.rp;
  const F  = window.FLORA;

  const id = new URLSearchParams(location.search).get('id') || 'blushing-rose';
  const P  = F.get(id) || F.get('blushing-rose');

  const $  = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const set = (sel, html) => { const e = $(sel); if (e) e.innerHTML = html; };

  /* ── Judul & teks ──────────────────────────────────────── */
  document.title = P.nama + ' — Flora & Co';
  set('[data-f="breadcrumb"]', P.nama);
  set('[data-f="eyebrow"]', P.eyebrow);
  set('[data-f="nama"]', P.nama);
  set('[data-f="panjang"]', P.panjang);
  set('[data-f="rating"]', P.rating.toFixed(1));
  set('[data-f="ulasan"]', '(' + P.ulasan + ' ulasan)');
  set('[data-f="ulasan2"]', P.ulasan + ' Pembeli Terverifikasi');
  set('[data-f="rating2"]', P.rating.toFixed(1));
  set('[data-f="asal"]', P.asal);
  set('[data-f="kode"]', P.kode);
  set('[data-f="judul-cerita"]', P.judulCerita);
  set('[data-f="cerita1"]', P.cerita1);
  set('[data-f="cerita2"]', P.cerita2);

  const hemat = Math.round((1 - P.harga / P.coret) * 100);
  set('[data-f="hemat"]', 'HEMAT<br>' + hemat + '%');

  /* ── Galeri ────────────────────────────────────────────── */
  const utama = $('#gal-utama');
  utama.src = P.galeri[0];
  utama.alt = P.nama;
  $('[data-f="cerita-img"]').src = P.cerita;
  $('[data-f="cerita-img"]').alt = 'Detail rangkaian ' + P.nama;

  set('[data-f="thumbs"]', P.galeri.map((src, i) =>
    `<button class="thumb${i === 0 ? ' is-active' : ''}" data-src="${src}" aria-label="Tampilkan foto ${i + 1} dari ${P.nama}">
       <img src="${src}" alt="" class="h-[130px] w-full object-cover">
     </button>`).join(''));

  $$('.thumb').forEach(t => t.addEventListener('click', () => {
    $$('.thumb').forEach(x => x.classList.remove('is-active'));
    t.classList.add('is-active');
    utama.style.opacity = '0';
    setTimeout(() => { utama.src = t.dataset.src; utama.style.opacity = '1'; }, 160);
  }));

  /* ── Badge gambar ──────────────────────────────────────── */
  const badges = [`<span class="flex items-center gap-1.5 rounded bg-maroon px-3 py-1.5 text-[12px] font-semibold text-white">
      <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/></svg>
      ${P.badge.t.toUpperCase()}</span>`];
  if (P.sameday) badges.push(`<span class="flex items-center gap-1.5 rounded bg-white px-3 py-1.5 text-[12px] font-semibold text-ink shadow-card">
      <svg class="h-3.5 w-3.5 text-star" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z"/></svg>
      SAME-DAY READY</span>`);
  else badges.push(`<span class="flex items-center gap-1.5 rounded bg-white px-3 py-1.5 text-[12px] font-semibold text-ink shadow-card">
      <svg class="h-3.5 w-3.5 text-maroon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round"/></svg>
      PRE-ORDER IMPOR</span>`);
  set('[data-f="badges"]', badges.join(''));

  /* ── Ukuran ────────────────────────────────────────────── */
  let pilihan = P.ukuran.find(u => u.favorit) || P.ukuran[0];

  set('[data-f="ukuran"]', P.ukuran.map(u =>
    `<button type="button" class="opt-card relative${u === pilihan ? ' is-active' : ''}"
             data-size data-harga="${u.harga}" data-coret="${u.coret}" data-label="${u.label} (${u.detail})">
       ${u.favorit ? '<span class="absolute -top-2 right-3 rounded bg-maroon px-2 py-0.5 text-[10px] font-bold text-white">Paling Favorit</span>' : ''}
       <p class="text-[15px] font-semibold text-ink">${u.label}</p>
       <p class="mt-1 text-[13px] text-ink-muted">${u.detail}</p>
       <p class="mt-2 text-[15px] font-bold text-maroon">${rp(u.harga)}</p>
     </button>`).join(''));

  let hargaDasar = pilihan.harga;
  let coretDasar = pilihan.coret;
  let labelUkuran = pilihan.label + ' (' + pilihan.detail + ')';
  set('[data-f="ukuran-label"]', labelUkuran);

  /* ── Swatch wrapping & pita ────────────────────────────── */
  const swatchHTML = (arr, attr) => arr.map((w, i) =>
    `<button type="button" class="swatch${i === 0 ? ' is-active' : ''}" data-${attr}="${w.nama}" style="background:${w.hex}" aria-label="${w.nama}"></button>`).join('');
  set('[data-f="wrap"]', swatchHTML(F.WARNA_WRAP, 'wrap'));
  set('[data-f="pita"]', swatchHTML(F.WARNA_PITA, 'ribbon'));
  set('[data-f="wrap-label"]', F.WARNA_WRAP[0].nama);
  set('[data-f="pita-label"]', F.WARNA_PITA[0].nama);

  function pasangSwatch(attr, sel) {
    const list = $$('[data-' + attr + ']');
    list.forEach(s => s.addEventListener('click', () => {
      list.forEach(x => x.classList.remove('is-active'));
      s.classList.add('is-active');
      $(sel).textContent = s.dataset[attr];
    }));
  }
  pasangSwatch('wrap', '[data-f="wrap-label"]');
  pasangSwatch('ribbon', '[data-f="pita-label"]');

  /* ── Add-on ────────────────────────────────────────────── */
  set('[data-f="addon"]', Object.keys(F.ADDON).slice(0, 4).map(k => {
    const a = F.ADDON[k];
    return `<label class="opt-card flex items-start gap-3">
      <input type="checkbox" data-addon value="${a.harga}" data-nama="${a.nama}" class="mt-1 h-4 w-4 shrink-0 accent-maroon">
      <span>
        <span class="block text-[14px] font-medium text-ink">${a.nama}</span>
        <span class="mt-1 block text-[13px] font-semibold text-maroon">+ ${rp(a.harga)}</span>
      </span>
    </label>`;
  }).join(''));

  /* ── Komposisi ─────────────────────────────────────────── */
  set('[data-f="komposisi"]', P.komposisi.map(([j, d]) =>
    `<div class="rounded-lg bg-cream-alt p-5">
       <p class="text-[15px] font-semibold text-ink">${j}</p>
       <p class="mt-1 text-[14px] text-ink-muted">${d}</p>
     </div>`).join(''));

  /* ── Hitung harga ──────────────────────────────────────── */
  function addonTerpilih() {
    return $$('[data-addon]:checked').map(i => ({ nama: i.dataset.nama, harga: Number(i.value) }));
  }
  function hitungHarga() {
    const tambahan = addonTerpilih().reduce((a, x) => a + x.harga, 0);
    $('[data-f="harga"]').textContent = rp(hargaDasar + tambahan);
    $('[data-f="coret"]').textContent = rp(coretDasar + tambahan);
    return hargaDasar + tambahan;
  }

  $$('[data-size]').forEach(b => b.addEventListener('click', () => {
    $$('[data-size]').forEach(x => x.classList.remove('is-active'));
    b.classList.add('is-active');
    hargaDasar = Number(b.dataset.harga);
    coretDasar = Number(b.dataset.coret);
    labelUkuran = b.dataset.label;
    $('[data-f="ukuran-label"]').textContent = labelUkuran;
    hitungHarga();
  }));
  $$('[data-addon]').forEach(c => c.addEventListener('change', hitungHarga));

  /* ── Tanggal, tab, penghitung karakter ─────────────────── */
  $$('[data-tanggal]').forEach(b => b.addEventListener('click', () => {
    $$('[data-tanggal]').forEach(x => x.classList.remove('is-active'));
    b.classList.add('is-active');
  }));

  $$('.tab-btn').forEach(t => t.addEventListener('click', () => {
    $$('.tab-btn').forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-selected', 'false'); });
    t.classList.add('is-active'); t.setAttribute('aria-selected', 'true');
    $$('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== t.dataset.tab; });
  }));

  const pesan = $('#pesan'), hitungEl = $('#hitung');
  if (pesan && hitungEl) pesan.addEventListener('input', () => { hitungEl.textContent = pesan.value.length; });

  $$('.rev-chip').forEach(c => c.addEventListener('click', () => {
    $$('.rev-chip').forEach(x => x.classList.remove('is-active'));
    c.classList.add('is-active');
  }));

  /* ── Rangkaian serupa ──────────────────────────────────── */
  const serupa = F.list().filter(x => x.id !== P.id).slice(0, 4);
  set('[data-f="serupa"]', serupa.map(s => `
    <article class="card-hover img-zoom overflow-hidden rounded-xl bg-white shadow-card">
      <div class="relative overflow-hidden">
        <a href="produk.html?id=${s.id}"><img src="${s.img}" alt="${s.nama}" class="h-[280px] w-full object-cover" loading="lazy"></a>
        <span class="absolute left-3 top-3 rounded bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink">${s.badge.t.toUpperCase()}</span>
      </div>
      <div class="p-5">
        <h3 class="font-display text-[20px] font-medium text-ink">
          <a href="produk.html?id=${s.id}" class="transition hover:text-maroon">${s.nama}</a>
        </h3>
        <p class="mt-1.5 line-clamp-2 text-[14px] text-ink-muted">${s.ringkas}</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-[17px] font-bold text-maroon">${rp(s.harga)}</span>
          <a href="produk.html?id=${s.id}" aria-label="Lihat ${s.nama}" class="grid h-9 w-9 place-items-center rounded-full bg-cream-alt text-ink transition hover:bg-maroon hover:text-white">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>
          </a>
        </div>
      </div>
    </article>`).join(''));

  /* ── Susun item keranjang dari pilihan saat ini ────────── */
  function itemSekarang() {
    return {
      id: P.id, nama: P.nama, img: P.img,
      ukuran: labelUkuran, qty: 1, harga: hargaDasar,
      wrap: $('[data-f="wrap-label"]').textContent,
      pita: $('[data-f="pita-label"]').textContent,
      pesan: pesan ? pesan.value.trim() : '',
      addons: addonTerpilih(),
    };
  }

  $('#btn-keranjang').addEventListener('click', () => {
    window.FloraCart.add(itemSekarang());
    const b = $('#btn-keranjang'), asli = b.innerHTML;
    b.innerHTML = '<svg class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg> Masuk Keranjang';
    b.classList.add('bg-mint', 'text-mint-deep');
    b.classList.remove('bg-blush', 'text-maroon');
    setTimeout(() => {
      b.innerHTML = asli;
      b.classList.remove('bg-mint', 'text-mint-deep');
      b.classList.add('bg-blush', 'text-maroon');
    }, 1800);
  });

  $('#btn-beli').addEventListener('click', e => {
    e.preventDefault();
    window.FloraCart.add(itemSekarang());
    location.href = 'checkout.html';
  });

  hitungHarga();
})();
