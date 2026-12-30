/* ============================================================
   Katalog — data produk, render grid, filter, sort, tampilan
   ============================================================ */
(() => {
  'use strict';
  const rp = window.FloraCart.rp;

  const PRODUK = window.FLORA.list();

  const BADGE = {
    maroon: 'bg-maroon text-white',
    blush:  'bg-blush text-maroon',
    mint:   'bg-mint text-mint-deep',
    amber:  'bg-star/90 text-[#5A3B00]',
  };

  /* ── Render satu kartu ─────────────────────────────────── */
  function kartu(p) {
    const dots = p.warna.map(c =>
      `<span class="h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style="background:${c}"></span>`).join('');

    return `
<article class="card-hover flex flex-col overflow-hidden rounded-xl bg-white shadow-card">
  <div class="img-zoom relative overflow-hidden">
    <a href="produk.html?id=${p.id}"><img src="${p.img}" alt="${p.nama}" class="h-[260px] w-full object-cover" loading="lazy"></a>
    <span class="absolute left-3 top-3 rounded px-2.5 py-1 text-[11px] font-semibold ${BADGE[p.badge.k]}">${p.badge.t}</span>
    ${p.sameday ? '<span class="absolute bottom-3 left-3 rounded bg-mint px-2.5 py-1 text-[11px] font-semibold text-mint-deep">SAME-DAY READY</span>' : ''}
    <button aria-label="Tambah ${p.nama} ke wishlist" class="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-maroon shadow-card transition hover:bg-maroon hover:text-white">
      <svg class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.4 12 20 12 20Z" stroke-linejoin="round"/></svg>
    </button>
  </div>

  <div class="flex flex-1 flex-col p-5">
    <p class="flex items-center gap-1.5 text-[14px]">
      <svg class="h-4 w-4 text-star" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/></svg>
      <span class="font-bold text-ink">${p.rating.toFixed(1)}</span>
      <span class="text-ink-muted">(${p.ulasan} ulasan)</span>
    </p>

    <h3 class="mt-3 font-display text-[20px] font-medium leading-snug text-ink">
      <a href="produk.html?id=${p.id}" class="transition hover:text-maroon">${p.nama}</a>
    </h3>
    <p class="mt-2 text-[14px] leading-relaxed text-ink-muted">${p.ringkas}</p>

    <div class="mt-auto pt-5">
      <div class="flex items-center justify-between">
        <span class="text-[21px] font-bold text-maroon">${rp(p.harga)}</span>
        <span class="flex gap-1.5">${dots}</span>
      </div>
      <button data-add="${p.id}" data-harga="${p.harga}"
              class="mt-4 flex w-full items-center justify-center gap-2 rounded bg-maroon px-4 py-2.5 text-[15px] font-medium text-white transition hover:bg-maroon-dark">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M6 8h12l-1 11H7L6 8Z" stroke-linejoin="round"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8" stroke-linecap="round"/></svg>
        + Tambah ke Keranjang
      </button>
    </div>
  </div>
</article>`;
  }

  /* ── Elemen ────────────────────────────────────────────── */
  const grid   = document.getElementById('grid');
  const kosong = document.getElementById('kosong');
  const form   = document.getElementById('filters');
  const sortEl = document.getElementById('sort');

  const nilai = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(i => i.value);

  /* ── Saring + urutkan + render ─────────────────────────── */
  function render() {
    const momen    = nilai('momen');
    const kategori = nilai('kategori');
    const kirim    = nilai('kirim');
    const hargaRaw = form.querySelector('input[name="harga"]:checked');
    const [min, max] = hargaRaw ? hargaRaw.value.split('-').map(Number) : [0, Infinity];

    let hasil = PRODUK.filter(p => {
      if (p.harga < min || p.harga > max) return false;
      if (momen.length    && !momen.some(m => p.momen.includes(m)))       return false;
      if (kategori.length && !kategori.some(k => p.kategori.includes(k))) return false;
      if (kirim.length === 1) {
        if (kirim[0] === 'same-day'  && !p.sameday) return false;
        if (kirim[0] === 'pre-order' &&  p.sameday) return false;
      }
      return true;
    });

    const urut = sortEl.value;
    if (urut === 'murah')  hasil.sort((a, b) => a.harga - b.harga);
    if (urut === 'mahal')  hasil.sort((a, b) => b.harga - a.harga);
    if (urut === 'rating') hasil.sort((a, b) => b.rating - a.rating || b.ulasan - a.ulasan);

    grid.innerHTML = hasil.map(kartu).join('');
    kosong.classList.toggle('hidden', hasil.length > 0);

    document.querySelectorAll('[data-total]').forEach(e => { e.textContent = hasil.length; });
    document.querySelectorAll('[data-shown]').forEach(e => {
      e.textContent = hasil.length ? '1 \u2013 ' + hasil.length : '0';
    });

    pasangTombolTambah();
  }

  /* ── Tambah ke keranjang ───────────────────────────────── */
  function pasangTombolTambah() {
    grid.querySelectorAll('[data-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = window.FLORA.get(btn.dataset.add);
        const uk = (p.ukuran.find(u => u.favorit) || p.ukuran[0]);
        window.FloraCart.add({
          id: p.id, nama: p.nama, img: p.img,
          ukuran: uk.label + ' (' + uk.detail + ')',
          qty: 1, harga: uk.harga,
          wrap: window.FLORA.WARNA_WRAP[0].nama,
          pita: window.FLORA.WARNA_PITA[0].nama,
          pesan: '', addons: [],
        });

        const asli = btn.innerHTML;
        btn.innerHTML = '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg> Masuk Keranjang';
        btn.classList.add('bg-mint-mid', 'hover:bg-mint-deep');
        btn.classList.remove('bg-maroon', 'hover:bg-maroon-dark');
        setTimeout(() => {
          btn.innerHTML = asli;
          btn.classList.remove('bg-mint-mid', 'hover:bg-mint-deep');
          btn.classList.add('bg-maroon', 'hover:bg-maroon-dark');
        }, 1600);
      });
    });
  }

  /* ── Interaksi filter ──────────────────────────────────── */
  form.addEventListener('change', render);
  form.addEventListener('submit', e => { e.preventDefault(); render(); });
  sortEl.addEventListener('change', render);

  // Swatch warna
  document.querySelectorAll('.swatch').forEach(s => {
    s.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach(x => x.classList.remove('is-active'));
      s.classList.add('is-active');
      document.getElementById('warna-terpilih').innerHTML = s.dataset.color;
    });
  });

  // Chip bunga utama
  document.querySelectorAll('.chip').forEach(c => {
    c.addEventListener('click', () => c.classList.toggle('is-active'));
  });

  // Tampilan 3 / 4 kolom
  document.querySelectorAll('[data-view]').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-view]').forEach(x => x.classList.remove('is-active'));
      b.classList.add('is-active');
      grid.classList.toggle('lg:grid-cols-3', b.dataset.view === '3');
      grid.classList.toggle('lg:grid-cols-4', b.dataset.view === '4');
    });
  });

  // Paginasi (statis — semua produk tampil di satu halaman)
  document.querySelectorAll('.page-btn').forEach(b => {
    b.addEventListener('click', () => {
      if (b.disabled || !/^\d+$/.test(b.textContent.trim())) return;
      document.querySelectorAll('.page-btn').forEach(x => x.classList.remove('is-active'));
      b.classList.add('is-active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Reset
  function reset() {
    form.reset();
    document.querySelectorAll('.chip').forEach((c, i) => c.classList.toggle('is-active', i === 0));
    document.querySelectorAll('.swatch').forEach((s, i) => s.classList.toggle('is-active', i === 0));
    document.getElementById('warna-terpilih').innerHTML = 'Blush Pink &amp; Rose';
    sortEl.value = 'populer';
    render();
  }
  document.getElementById('reset').addEventListener('click', reset);
  document.getElementById('reset2').addEventListener('click', reset);

  render();
})();
