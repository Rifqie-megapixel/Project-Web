/* ============================================================
   Keranjang — dirender dari isi keranjang yang sebenarnya
   ============================================================ */
(() => {
  'use strict';
  const C  = window.FloraCart;
  const rp = C.rp;

  const ONGKIR_CORET = 50000;
  let voucher = 50000;          // FIRSTBLOOM aktif saat halaman dibuka
  let kodeAktif = 'FIRSTBLOOM';

  const daftar = document.getElementById('daftar-item');
  const kosong = document.getElementById('kosong');

  /* ── Satu kartu item ───────────────────────────────────── */
  function kartu(it, i) {
    const addonHTML = (it.addons || []).map(a => `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <span class="flex items-center gap-2 text-[14px] text-ink">
          <svg class="h-4 w-4 text-maroon" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8" stroke-linecap="round"/></svg>
          ${a.nama}
        </span>
        <span class="text-[15px] font-semibold text-maroon">+${rp(a.harga)}</span>
      </div>`).join('');

    const pesanHTML = it.pesan ? `
      <div class="mt-3 border-l-2 border-maroon bg-white px-4 py-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <span class="eyebrow flex items-center gap-2 text-[11px] font-bold uppercase text-maroon">
            <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" stroke-linejoin="round"><path d="M4 19.5V6a2 2 0 0 1 2-2h11l3 3v12.5a.5.5 0 0 1-.5.5H4.5a.5.5 0 0 1-.5-.5Z"/></svg>
            Kartu Kaligrafi Tinta Emas &amp; Wax Stamp
          </span>
          <a href="produk.html?id=${it.id}" class="text-[13px] text-maroon underline transition hover:text-maroon-dark">Ubah Pesan</a>
        </div>
        <p class="mt-2 text-[14px] italic leading-relaxed text-ink-muted">"${it.pesan}"</p>
      </div>` : `
      <div class="mt-3 flex flex-wrap items-center justify-between gap-3 rounded bg-white px-4 py-3">
        <span class="flex items-center gap-2 text-[14px] text-ink-muted">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 5.5L20 7" stroke-linecap="round"/></svg>
          Kartu Ucapan Kosong (Tulis Sendiri)
        </span>
        <a href="produk.html?id=${it.id}" class="eyebrow text-[11px] font-bold uppercase text-maroon transition hover:text-maroon-dark">Tambah Kaligrafi</a>
      </div>`;

    const kotak = (addonHTML || it.pesan)
      ? `<div class="mt-4 rounded bg-cream-alt p-4">${addonHTML}${pesanHTML}</div>`
      : `<div class="mt-4">${pesanHTML}</div>`;

    return `
<article class="rounded-xl bg-white p-6 shadow-card" data-i="${i}">
  <div class="flex flex-wrap gap-6">
    <div class="relative shrink-0">
      <a href="produk.html?id=${it.id}"><img src="${it.img}" alt="${it.nama}" class="h-[190px] w-[175px] rounded object-cover"></a>
    </div>

    <div class="min-w-[260px] flex-1">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 class="font-display text-[24px] font-medium text-ink">
            <a href="produk.html?id=${it.id}" class="transition hover:text-maroon">${it.nama}</a>
          </h2>
          <p class="mt-1 text-[14px] text-ink-muted">${it.ukuran}</p>
          <p class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink-muted">
            <span>Pembungkus: ${it.wrap || '—'}</span>
            <span>Pita: ${it.pita || '—'}</span>
          </p>
        </div>
        <button data-hapus aria-label="Hapus ${it.nama} dari keranjang"
                class="grid h-9 w-9 shrink-0 place-items-center rounded text-ink-muted transition hover:bg-blush hover:text-maroon">
          <svg class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" stroke-linecap="round"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>
        </button>
      </div>

      ${kotak}

      <div class="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div class="flex items-center rounded bg-cream-alt">
          <button data-qty="-1" class="qty-btn" aria-label="Kurangi jumlah ${it.nama}">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round"><path d="M6 12h12"/></svg>
          </button>
          <span class="w-10 text-center text-[16px] font-medium text-ink">${it.qty}</span>
          <button data-qty="1" class="qty-btn" aria-label="Tambah jumlah ${it.nama}">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg>
          </button>
        </div>
        <div class="text-right">
          <p class="eyebrow text-[11px] font-semibold uppercase text-ink-muted">Total Rangkaian</p>
          <p class="mt-1 text-[21px] font-bold text-maroon">${rp(C.hargaBaris(it))}</p>
        </div>
      </div>
    </div>
  </div>
</article>`;
  }

  /* ── Render ulang seluruh halaman ──────────────────────── */
  function render() {
    const cart = C.read();

    daftar.innerHTML = cart.map(kartu).join('');
    kosong.classList.toggle('hidden', cart.length > 0);

    const subtotal = cart.reduce((a, i) => a + i.harga * i.qty, 0);
    const addon    = cart.reduce((a, i) => a + (i.addons || []).reduce((s, x) => s + x.harga, 0) * i.qty, 0);
    const jumlah   = cart.reduce((a, i) => a + i.qty, 0);
    const total    = Math.max(0, subtotal + addon - voucher);

    document.querySelectorAll('[data-jumlah-item]').forEach(e => { e.textContent = jumlah; });
    document.querySelector('[data-ringkas-subtotal]').textContent = rp(subtotal);
    document.querySelector('[data-ringkas-addon]').textContent    = rp(addon);
    document.querySelector('[data-ringkas-total]').textContent    = rp(total);

    const lanjut = document.getElementById('btn-lanjut');
    lanjut.classList.toggle('pointer-events-none', cart.length === 0);
    lanjut.classList.toggle('opacity-40', cart.length === 0);

    pasangAksi();
  }

  /* ── Aksi pada kartu ───────────────────────────────────── */
  function pasangAksi() {
    daftar.querySelectorAll('[data-qty]').forEach(b => {
      b.addEventListener('click', () => {
        const i = Number(b.closest('[data-i]').dataset.i);
        const cart = C.read();
        cart[i].qty = Math.min(20, Math.max(1, cart[i].qty + Number(b.dataset.qty)));
        C.write(cart);
        render();
      });
    });

    daftar.querySelectorAll('[data-hapus]').forEach(b => {
      b.addEventListener('click', () => {
        const card = b.closest('[data-i]');
        const i = Number(card.dataset.i);
        card.style.transition = 'opacity .25s ease, transform .25s ease';
        card.style.opacity = '0';
        card.style.transform = 'translateY(-6px)';
        setTimeout(() => {
          const cart = C.read();
          cart.splice(i, 1);
          C.write(cart);
          render();
        }, 250);
      });
    });
  }

  /* ── Tambah add-on dari daftar pelengkap ───────────────── */
  document.querySelectorAll('[data-tambah-addon]').forEach(b => {
    b.addEventListener('click', () => {
      if (b.dataset.sudah === '1') return;
      const cart = C.read();
      if (!cart.length) return;
      b.dataset.sudah = '1';
      cart[0].addons = (cart[0].addons || []).concat([{ nama: b.dataset.nama, harga: Number(b.dataset.harga) }]);
      C.write(cart);
      b.textContent = '\u2713 Ditambahkan';
      b.classList.add('bg-mint', 'text-mint-deep');
      b.classList.remove('bg-cream-alt', 'text-ink', 'hover:bg-maroon', 'hover:text-white');
      render();
    });
  });

  /* ── Voucher ───────────────────────────────────────────── */
  const barisVoucher = document.querySelector('[data-baris-voucher]');
  const statusPromo  = document.getElementById('promo-status');

  function tampilkanVoucher(aktif, teks, warna) {
    barisVoucher.classList.toggle('hidden', !aktif);
    statusPromo.className = aktif ? 'mt-3 flex items-center justify-between gap-3' : 'mt-3';
    statusPromo.innerHTML = aktif
      ? '<p class="flex items-center gap-1.5 text-[13px] text-ink-muted"><svg class="h-3.5 w-3.5 text-mint-mid" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="m8.6 12.2 2.3 2.3 4.5-4.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' + teks + '</p>'
        + '<button type="button" data-hapus-promo class="text-[13px] text-ink-muted underline transition hover:text-maroon">Hapus</button>'
      : '<p class="text-[13px] ' + warna + '">' + teks + '</p>';

    const hp = statusPromo.querySelector('[data-hapus-promo]');
    if (hp) hp.addEventListener('click', () => {
      voucher = 0; kodeAktif = '';
      document.getElementById('kode').value = '';
      tampilkanVoucher(false, 'Voucher dihapus. Masukkan kode lain bila ada.', 'text-ink-muted');
      render();
    });
  }

  document.getElementById('promo').addEventListener('submit', e => {
    e.preventDefault();
    const kode = document.getElementById('kode').value.trim().toUpperCase();
    if (kode === 'FIRSTBLOOM') {
      voucher = 50000; kodeAktif = kode;
      tampilkanVoucher(true, 'Hemat Rp 50.000 untuk pesanan pertama', '');
    } else {
      voucher = 0; kodeAktif = '';
      tampilkanVoucher(false, 'Kode "' + kode + '" tidak dikenali. Coba FIRSTBLOOM.', 'text-maroon');
    }
    render();
  });

  /* Simpan voucher supaya checkout ikut membacanya */
  document.getElementById('btn-lanjut').addEventListener('click', () => {
    try { sessionStorage.setItem('floraco.voucher', String(voucher)); } catch (e) { /* abaikan */ }
  });

  tampilkanVoucher(true, 'Hemat Rp 50.000 untuk pesanan pertama', '');
  render();
})();
