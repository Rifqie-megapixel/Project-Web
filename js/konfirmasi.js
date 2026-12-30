/* ============================================================
   Konfirmasi — menampilkan ringkasan pesanan terakhir
   ============================================================ */
(() => {
  'use strict';
  const rp = window.FloraCart.rp;

  let pesanan = null;
  try {
    const raw = sessionStorage.getItem('floraco.pesanan');
    if (raw) pesanan = JSON.parse(raw);
  } catch (e) { /* sessionStorage diblokir */ }

  const ada   = document.getElementById('ada-pesanan');
  const tanpa = document.getElementById('tanpa-pesanan');

  if (!pesanan || !pesanan.items || !pesanan.items.length) {
    tanpa.classList.remove('hidden');
    return;
  }

  ada.classList.remove('hidden');

  const set = (sel, teks) => { const e = document.querySelector(sel); if (e) e.textContent = teks || '—'; };

  set('[data-f="nomor"]', pesanan.nomor);
  set('[data-f="penerima"]', pesanan.penerima);
  set('[data-f="alamat"]', pesanan.alamat);
  set('[data-f="slot"]', pesanan.slot);
  set('[data-f="kurir"]', pesanan.kurir);
  set('[data-f="bayar"]', pesanan.bayar);
  set('[data-f="email"]', pesanan.email);
  set('[data-f="total"]', rp(pesanan.total));

  document.querySelector('[data-f="items"]').innerHTML = pesanan.items.map(it => {
    const addon = (it.addons || []).map(a => a.nama).join(', ');
    const baris = (it.harga + (it.addons || []).reduce((a, x) => a + x.harga, 0)) * it.qty;
    return `
    <article class="flex gap-4 border-b border-line pb-5 last:border-0 last:pb-0">
      <img src="${it.img}" alt="${it.nama}" class="h-[80px] w-[80px] shrink-0 rounded object-cover">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h3 class="text-[16px] font-semibold text-ink">${it.nama}</h3>
          <span class="text-[16px] font-bold text-maroon">${rp(baris)}</span>
        </div>
        <p class="mt-1 text-[13px] leading-snug text-ink-muted">${it.ukuran}${it.qty > 1 ? ' &bull; ' + it.qty + '\u00d7' : ''}</p>
        <p class="mt-1 text-[13px] text-ink-muted">Pembungkus ${it.wrap || '—'} &bull; Pita ${it.pita || '—'}</p>
        ${addon ? `<p class="mt-1.5 text-[12px] text-mint-mid">Termasuk ${addon}</p>` : ''}
        ${it.pesan ? `<p class="mt-2 border-l-2 border-blush pl-3 text-[13px] italic leading-relaxed text-ink-muted">"${it.pesan}"</p>` : ''}
      </div>
    </article>`;
  }).join('');
})();
