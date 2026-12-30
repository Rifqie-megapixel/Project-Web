/* ============================================================
   Checkout — ringkasan dari isi keranjang, validasi, konfirmasi
   ============================================================ */
(() => {
  'use strict';
  const C  = window.FloraCart;
  const rp = C.rp;

  const form  = document.getElementById('checkout');
  const pesan = document.getElementById('pesan-form');

  let voucher = 50000;
  try {
    const v = sessionStorage.getItem('floraco.voucher');
    if (v !== null) voucher = Number(v);
  } catch (e) { /* abaikan */ }

  /* ── Ringkasan item ────────────────────────────────────── */
  function renderRingkasan() {
    const cart = C.read();

    document.querySelector('[data-f="items"]').innerHTML = cart.map(it => {
      const addon = (it.addons || []).map(a => a.nama).join(', ');
      return `
      <article class="flex gap-4">
        <img src="${it.img}" alt="${it.nama}" class="h-[72px] w-[72px] shrink-0 rounded object-cover">
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="text-[16px] font-semibold text-ink">${it.nama}</h3>
            <span class="text-[16px] font-bold text-maroon">${rp(C.hargaBaris(it))}</span>
          </div>
          <p class="mt-1 text-[13px] leading-snug text-ink-muted">${it.ukuran}${it.qty > 1 ? ' &bull; ' + it.qty + '\u00d7' : ''}</p>
          ${addon ? `<p class="mt-1.5 flex items-start gap-1.5 text-[12px] text-mint-mid">
            <svg class="mt-0.5 h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="m8.6 12.2 2.3 2.3 4.5-4.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Termasuk ${addon}</p>` : ''}
        </div>
      </article>`;
    }).join('');

    // Kartu ucapan pertama yang terisi
    const dgnPesan = cart.find(i => i.pesan);
    const kartu = document.querySelector('[data-f="kartu-ucapan"]');
    if (dgnPesan) {
      kartu.classList.remove('hidden');
      kartu.querySelector('[data-f="isi-pesan"]').textContent = '"' + dgnPesan.pesan + '"';
      kartu.querySelector('[data-f="ubah-pesan"]').href = 'produk.html?id=' + dgnPesan.id;
    } else {
      kartu.classList.add('hidden');
    }

    const jumlah = cart.reduce((a, i) => a + i.qty, 0);
    document.querySelector('[data-f="jumlah"]').innerHTML = jumlah + ' Item<br>Flora';

    return cart;
  }

  /* ── Total ─────────────────────────────────────────────── */
  function hitung() {
    const cart = C.read();
    const subtotal = cart.reduce((a, i) => a + C.hargaBaris(i), 0);

    const kurir = form.querySelector('input[name="kurir"]:checked');
    const biaya = kurir ? Number(kurir.dataset.biaya) : 0;
    const total = Math.max(0, subtotal - voucher + biaya);

    document.querySelector('[data-f="subtotal"]').textContent = rp(subtotal);

    const barisV = document.querySelector('[data-f="baris-voucher"]');
    barisV.classList.toggle('hidden', voucher === 0);
    if (voucher > 0) document.querySelector('[data-f="voucher"]').textContent = '\u2013 ' + rp(voucher);

    const el = document.querySelector('[data-ongkir]');
    el.textContent = biaya === 0 ? 'GRATIS (Rp 0)' : '+' + rp(biaya);
    el.classList.toggle('text-mint-mid', biaya === 0);
    el.classList.toggle('text-ink', biaya !== 0);

    document.querySelector('[data-total]').textContent        = rp(total);
    document.querySelector('[data-total-tombol]').textContent = rp(total);
    return total;
  }

  form.querySelectorAll('input[name="kurir"]').forEach(r => r.addEventListener('change', hitung));

  /* ── Kirim ─────────────────────────────────────────────── */
  form.addEventListener('submit', e => {
    e.preventDefault();

    const cart = C.read();
    if (!cart.length) {
      pesan.className = 'mt-3 text-center text-[13px] text-maroon';
      pesan.classList.remove('hidden');
      pesan.textContent = 'Keranjang masih kosong. Pilih rangkaian dulu di katalog.';
      return;
    }

    const wajib = [...form.querySelectorAll('[required]')];
    let pertamaKosong = null;
    wajib.forEach(f => {
      const kosong = !f.value.trim();
      f.classList.toggle('border-maroon', kosong);
      f.classList.toggle('ring-1', kosong);
      f.classList.toggle('ring-maroon', kosong);
      if (kosong && !pertamaKosong) pertamaKosong = f;
    });

    pesan.classList.remove('hidden');

    if (pertamaKosong) {
      pesan.className = 'mt-3 text-center text-[13px] text-maroon';
      pesan.textContent = 'Lengkapi dulu kolom bertanda * sebelum melanjutkan.';
      pertamaKosong.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pertamaKosong.focus({ preventScroll: true });
      return;
    }

    /* Simpan ringkasan pesanan untuk halaman konfirmasi */
    const total = hitung();
    const kurir = form.querySelector('input[name="kurir"]:checked');
    const slot  = form.querySelector('input[name="slot"]:checked');
    const bayar = form.querySelector('input[name="bayar"]:checked');
    const nomor = 'FLR-' + String(Date.now()).slice(-8);

    const ringkasan = {
      nomor, total,
      nama: form.nama.value.trim(),
      email: form.email.value.trim(),
      penerima: form.penerima.value.trim(),
      alamat: form.alamat.value.trim(),
      slot: slot ? slot.closest('label').querySelector('.text-\\[19px\\]').textContent.trim() : '',
      kurir: kurir ? kurir.closest('label').querySelector('.text-\\[17px\\]').textContent.trim() : '',
      bayar: bayar ? bayar.closest('label').querySelector('.text-\\[17px\\]').textContent.trim() : '',
      items: C.read(),
    };
    try { sessionStorage.setItem('floraco.pesanan', JSON.stringify(ringkasan)); } catch (err) { /* abaikan */ }

    C.write([]);              // keranjang dikosongkan setelah pesanan dibuat
    location.href = 'konfirmasi.html';
  });

  form.querySelectorAll('[required]').forEach(f => {
    f.addEventListener('input', () => f.classList.remove('border-maroon', 'ring-1', 'ring-maroon'));
  });

  renderRingkasan();
  hitung();
})();
