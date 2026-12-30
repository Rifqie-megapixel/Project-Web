/* ============================================================
   Flora & Co — komponen & state bersama untuk semua halaman
   Navbar dan footer di-render dari sini supaya satu sumber saja.
   ============================================================ */
(() => {
  'use strict';

  const rp = n => 'Rp ' + n.toLocaleString('id-ID');
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  /* ── State keranjang (localStorage, aman kalau diblokir) ── */
  const STORE = 'Galerikko.cart.v2';

  /* Satu baris keranjang:
     { id, nama, img, ukuran, qty, harga, wrap, pita, pesan, addons:[{nama,harga}] } */
  const defaultCart = [
    { id:'blushing-rose', nama:'Blushing Rose Reverie', img:'assets/p-blushing-rose.jpg',
      ukuran:'Classic Standard (20 Batang Mawar Ekuador Grade A+)', qty:1, harga:485000,
      wrap:'Blush Petal Pink', pita:'Rose Pink Satin Silk',
      pesan:'Selamat ulang tahun bidadariku, semoga senyumanmu selalu merekah seindah mawar ini.',
      addons:[{ nama:'Cokelat Truffle Artisan (Isi 6)', harga:85000 }] },
    { id:'pastel-sunset', nama:'Pastel Sunset Bloom', img:'assets/p-pastel-sunset.jpg',
      ukuran:'Classic Standard (23 Tangkai)', qty:1, harga:645000,
      wrap:'Soft Beige', pita:'Golden Silk', pesan:'', addons:[] },
  ];

  function readCart() {
    try {
      const raw = localStorage.getItem(STORE);
      if (raw) {
        const c = JSON.parse(raw);
        if (Array.isArray(c)) return c;
      }
    } catch (e) { /* localStorage diblokir — pakai default */ }
    return JSON.parse(JSON.stringify(defaultCart));
  }

  function paintBadge() {
    const n = readCart().reduce((a, i) => a + (i.qty || 0), 0);
    document.querySelectorAll('[data-cart-badge]').forEach(b => { b.textContent = n; });
  }

  function writeCart(c) {
    try { localStorage.setItem(STORE, JSON.stringify(c)); } catch (e) { /* abaikan */ }
    paintBadge();
  }

  const cartCount = () => readCart().reduce((a, i) => a + (i.qty || 0), 0);

  /* Harga satu baris = (harga rangkaian + semua add-on) x qty */
  function hargaBaris(it) {
    const addon = (it.addons || []).reduce((a, x) => a + x.harga, 0);
    return (it.harga + addon) * it.qty;
  }

  /* Tambah ke keranjang; baris dengan id + ukuran sama digabung */
  function addToCart(item) {
    const cart = readCart();
    const sama = cart.find(i => i.id === item.id && i.ukuran === item.ukuran);
    if (sama) sama.qty += item.qty || 1;
    else cart.push(Object.assign({ qty: 1, addons: [], pesan: '' }, item));
    writeCart(cart);
    return cart;
  }

  window.FloraCart = {
    read: readCart, write: writeCart, count: cartCount,
    add: addToCart, hargaBaris, rp,
  };

  /* ── Ikon ──────────────────────────────────────────────── */
  const I = {
    search: '<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>',
    heart:  '<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.4 12 20 12 20Z" stroke-linejoin="round"/></svg>',
    cart:   '<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M6 8h12l-1 11H7L6 8Z" stroke-linejoin="round"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8" stroke-linecap="round"/></svg>',
    user:   '<svg class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.2"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" stroke-linecap="round"/></svg>',
    burger: '<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    wa:     '<svg class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.6a8.4 8.4 0 1 1 15.6-4.2Z" stroke-linejoin="round"/><path d="M9.2 9.1c.3-.7.6-.7.9-.7h.6c.2 0 .5 0 .7.6l.7 1.7c.1.2.1.4 0 .6l-.4.5c-.1.2-.3.4-.1.7a5.4 5.4 0 0 0 2.6 2.3c.3.1.5 0 .7-.2l.5-.6c.2-.2.4-.1.6 0l1.6.8c.5.2.5.5.5.7 0 .5-.5 1.4-1.4 1.5-.7.1-1.6.2-3.5-.6a8.8 8.8 0 0 1-3.9-4.1c-.4-.9-.5-1.7-.1-2.6Z" fill="currentColor" stroke="none"/></svg>',
    share:  '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="17" cy="6" r="2.5"/><circle cx="7" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="m9.2 10.8 5.6-3.3M9.2 13.2l5.6 3.3" stroke-linecap="round"/></svg>',
    mail:   '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 5.5L20 7" stroke-linecap="round"/></svg>',
    waSm:   '<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.6a8.4 8.4 0 1 1 15.6-4.2Z" stroke-linejoin="round"/></svg>',
  };
  window.FloraIcons = I;

  /* ── Navbar ────────────────────────────────────────────── */
  const NAV = [
    { href: 'index.html',   label: 'Beranda' },
    { href: 'katalog.html', label: 'Katalog Bunga', also: ['produk.html'] },
    { href: 'tentang.html', label: 'Tentang Kami' },
  ];

  function isActive(item) {
    if (item.href.indexOf('#') !== -1) return false;
    if (page === item.href) return true;
    return (item.also || []).indexOf(page) !== -1;
  }

  function navbarHTML() {
    const desk = NAV.map(n =>
      '<li><a href="' + n.href + '" data-nav class="nav-link' + (isActive(n) ? ' is-active' : '') + '">' + n.label + '</a></li>').join('');
    const mob = NAV.map(n =>
      '<li><a href="' + n.href + '" data-nav class="nav-link-m' + (isActive(n) ? ' is-active' : '') + '">' + n.label + '</a></li>').join('');

    return [
'  <div class="bg-maroon text-white">',
'    <div class="mx-auto flex max-w-content items-center justify-center gap-3 px-6 py-1.5 text-center lg:px-16">',
'      <p class="eyebrow text-[11px] font-bold uppercase leading-tight">',
'        Gratis pengiriman same-day untuk wilayah Jabodetabek',
'        <span class="mx-1.5 hidden opacity-60 sm:inline">&bull;</span>',
'        <span class="block sm:inline">Diskon 15% koleksi Valentine &amp; ulang tahun</span>',
'      </p>',
'    </div>',
'  </div>',
'  <nav class="mx-auto flex h-20 max-w-content items-center justify-between gap-6 px-6 lg:px-16">',
'    <a href="index.html" class="flex shrink-0 items-center gap-3">',
'      <img src="assets/logo.jpg" alt="Logo Galerikko" class="h-12 w-14 rounded-sm object-contain">',
'      <span class="font-display text-2xl font-bold leading-[0.95] text-maroon">Galerikko</span>',
'    </a>',
'    <ul class="hidden items-center gap-2 lg:flex">' + desk + '</ul>',
'    <div class="flex items-center gap-2">',
'      <a href="https://wa.me/622158924411" target="_blank" rel="noopener" class="mr-1 hidden items-center gap-2 rounded-lg border border-maroon/25 px-4 py-2.5 text-[14px] font-medium text-maroon transition hover:bg-maroon hover:text-white xl:inline-flex">' + I.wa + ' Pesan Custom</a>',
'      <button aria-label="Cari" class="grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-blush/50 hover:text-maroon">' + I.search + '</button>',
'      <button aria-label="Wishlist" class="relative grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-blush/50 hover:text-maroon">' + I.heart + '<span class="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-blush px-1 text-[10px] font-bold text-maroon">0</span></button>',
'      <a href="keranjang.html" aria-label="Keranjang" class="relative grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-blush/50 hover:text-maroon">' + I.cart + '<span data-cart-badge class="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-maroon px-1 text-[10px] font-bold text-white">0</span></a>',
'      <button aria-label="Akun" class="grid h-10 w-10 place-items-center rounded-full bg-maroon text-white transition hover:bg-maroon-dark">' + I.user + '</button>',
'      <button id="burger" aria-label="Menu" aria-expanded="false" class="ml-1 grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-blush/50 lg:hidden">' + I.burger + '</button>',
'    </div>',
'  </nav>',
'  <div id="mobile-menu" class="hidden border-t border-line bg-cream-nav lg:hidden">',
'    <ul class="mx-auto flex max-w-content flex-col gap-1 px-6 py-4">',
       mob,
'      <li><a href="https://wa.me/622158924411" target="_blank" rel="noopener" class="nav-link-m">Pesan Custom via WhatsApp</a></li>',
'    </ul>',
'  </div>'].join('\n');
  }

  /* ── Footer ────────────────────────────────────────────── */
  function footerHTML() {
    return [
'  <div class="mx-auto max-w-content px-6 lg:px-16">',
'    <div class="grid gap-12 pt-14 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">',
'      <div>',
'        <p class="font-display text-[28px] font-bold text-maroon">Galerikko</p>',
'        <p class="mt-5 max-w-[320px] text-[15px] leading-[1.75] text-ink-muted">Haute-couture floral atelier providing bespoke seasonal arrangements, luxury botanical gifting, and curated floral subscriptions in Jakarta.</p>',
'        <p class="eyebrow mt-8 text-[11px] font-bold uppercase text-ink-muted">Langganan Warta Botani</p>',
'        <form class="mt-3 flex max-w-[420px]" data-newsletter>',
'          <label for="footer-email" class="sr-only">Alamat email Anda</label>',
'          <input id="footer-email" type="email" required placeholder="Alamat email Anda" class="min-w-0 flex-1 rounded-l border border-r-0 border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft focus:border-maroon focus:outline-none focus:ring-1 focus:ring-maroon">',
'          <button type="submit" class="shrink-0 rounded-r bg-maroon px-6 py-3 text-[15px] font-medium text-white transition hover:bg-maroon-dark">Daftar</button>',
'        </form>',
'      </div>',
'      <div>',
'        <h3 class="text-[17px] font-semibold text-ink">Koleksi</h3>',
'        <ul class="mt-5 space-y-3 text-[15px] text-ink-muted">',
'          <li><a href="produk.html?id=blushing-rose" class="transition hover:text-maroon">Signature Bouquets</a></li>',
'          <li><a href="produk.html?id=angelic-ivory" class="transition hover:text-maroon">Vase Arrangements</a></li>',
'          <li><a href="keranjang.html" class="transition hover:text-maroon">Keranjang Belanja</a></li>',
'          <li><a href="checkout.html" class="transition hover:text-maroon">Proses Checkout</a></li>',
'          <li><a href="tentang.html#korporat" class="transition hover:text-maroon">Langganan Korporat</a></li>',
'        </ul>',
'      </div>',
'      <div>',
'        <h3 class="text-[17px] font-semibold text-ink">Bantuan &amp; Layanan</h3>',
'        <ul class="mt-5 space-y-3 text-[15px] text-ink-muted">',
'          <li><a href="tentang.html#bantuan" class="transition hover:text-maroon">Pusat Bantuan</a></li>',
'          <li><a href="konfirmasi.html" class="transition hover:text-maroon">Status Pesanan</a></li>',
'          <li><a href="katalog.html#faq" class="transition hover:text-maroon">Informasi Pengiriman</a></li>',
'          <li><a href="tentang.html#bantuan" class="transition hover:text-maroon">Kebijakan Pengembalian</a></li>',
'          <li><a href="katalog.html#faq" class="transition hover:text-maroon">FAQ</a></li>',
'        </ul>',
'      </div>',
'      <div>',
'        <h3 class="text-[17px] font-semibold text-ink">Atelier &amp; Kontak</h3>',
'        <div class="mt-5 space-y-3 text-[15px] leading-relaxed text-ink-muted">',
'          <p class="font-medium text-ink">Galerikko Atelier Jakarta</p>',
'          <p>Jl. H. Shibi 4 No.59, RT.13/RW.2, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12640</p>',
'          <p>Senin &ndash; Minggu: 08.00 &ndash; 20.00 WIB</p>',
'          <p><a href="mailto:concierge@galerikko.id" class="transition hover:text-maroon">concierge@galerikko.id</a></p>',
'          <p><a href="tel:0888-0961-1082" class="transition hover:text-maroon">+62 (21) 5892&ndash;4411</a></p>',
'        </div>',
'        <div class="mt-6 flex gap-2.5">',
'          <a href="tentang.html" aria-label="Tentang Galerikko" class="grid h-9 w-9 place-items-center rounded-full bg-line text-ink transition hover:bg-maroon hover:text-white">' + I.share + '</a>',
'          <a href="mailto:concierge@galerikko.id" aria-label="Email" class="grid h-9 w-9 place-items-center rounded-full bg-line text-ink transition hover:bg-maroon hover:text-white">' + I.mail + '</a>',
'          <a href="https://wa.me/6288809611082" target="_blank" rel="noopener" aria-label="WhatsApp" class="grid h-9 w-9 place-items-center rounded-full bg-line text-ink transition hover:bg-maroon hover:text-white">' + I.waSm + '</a>',
'        </div>',
'      </div>',
'    </div>',
'    <div class="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pb-10 pt-7">',
'      <p class="text-[14px] text-ink-muted">&copy; 2025 Galerikko Indonesia. Seluruh hak cipta dilindungi.</p>',
'      <div class="flex flex-wrap items-center gap-3">',
'        <span class="eyebrow text-[11px] font-semibold uppercase text-ink-muted">Metode Pembayaran Resmi</span>',
'        <span class="rounded border border-line bg-white px-3 py-1.5 text-[12px] font-medium text-ink">BCA</span>',
'        <span class="rounded border border-line bg-white px-3 py-1.5 text-[12px] font-medium text-ink">Mandiri</span>',
'        <span class="rounded border border-line bg-white px-3 py-1.5 text-[12px] font-medium text-ink">QRIS</span>',
'        <span class="rounded border border-line bg-white px-3 py-1.5 text-[12px] font-medium text-ink">Visa / Mastercard</span>',
'      </div>',
'    </div>',
'  </div>'].join('\n');
  }

  /* ── Pasang ke halaman ─────────────────────────────────── */
  function mount() {
    const header = document.querySelector('[data-site-header]');
    const footer = document.querySelector('[data-site-footer]');

    if (header) {
      header.className = 'sticky top-0 z-50 border-b border-line/70 bg-cream-nav/95 backdrop-blur';
      header.innerHTML = navbarHTML();
    }
    if (footer) {
      footer.className = 'bg-cream-alt';
      footer.innerHTML = footerHTML();
    }

    const burger = document.getElementById('burger');
    const menu   = document.getElementById('mobile-menu');
    if (burger && menu) {
      burger.addEventListener('click', () => {
        const open = !menu.classList.toggle('hidden');
        burger.setAttribute('aria-expanded', String(open));
      });
      menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        menu.classList.add('hidden');
        burger.setAttribute('aria-expanded', 'false');
      }));
    }

    document.querySelectorAll('[data-newsletter]').forEach(f => {
      f.addEventListener('submit', e => {
        e.preventDefault();
        f.reset();
        const b = f.querySelector('button');
        b.textContent = 'Terdaftar \u2713';
        b.disabled = true;
      });
    });

    paintBadge();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
