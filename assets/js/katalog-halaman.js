(function () {
  'use strict';

  var K = window.ASTARA_KATALOG || {};
  var C = window.ASTARA || {};
  var KUNCI = 'astara-pilihan';

  /* ---------- WhatsApp (nomor dari config.js) ---------- */
  var WA = String(C.whatsapp || '').replace(/\D/g, '');
  if (WA.charAt(0) === '0') WA = '62' + WA.slice(1);
  else if (WA.charAt(0) === '8') WA = '62' + WA;
  if (WA.length < 10 || WA.length > 15) WA = '';

  function setWa(a, pesan) {
    if (!WA) { a.href = '#kontak'; return; }
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(pesan);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }

  function el(tag, attr, isi) {
    var n = document.createElement(tag);
    Object.keys(attr || {}).forEach(function (k) { n.setAttribute(k, attr[k]); });
    [].concat(isi || []).forEach(function (c) {
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function foto(slug, alt) {
    var box = el('div', { 'class': 'k-foto' });
    var img = el('img', { alt: alt, 'data-base': 'assets/img/produk/' + slug });
    img.onerror = function () { window.imgNext(img); };
    img.src = 'assets/img/produk/' + slug + '.jpg';
    box.appendChild(img);
    return box;
  }

  /* Daftar warna yang valid. Baris yang salah ketik (mis. koma terlewat) dilewati dan dilaporkan di Console. */
  function daftarWarna(p, kat) {
    return (p.pilihanWarna || kat.warna || []).filter(function (w) {
      var ok = Array.isArray(w) && w.length >= 3;
      if (!ok && window.console) console.warn('Astara: ada baris warna yang salah di katalog.js (cek tanda koma di antara baris warna):', w);
      return ok;
    });
  }

  /* Foto kartu: kalau produk punya pilihan warna, pakai foto warna pertama */
  function fotoKartu(p, kat) {
    var w = daftarWarna(p, kat);
    return w.length ? p.slug + '-' + w[0][0] : p.slug;
  }

  /* Coba .jpg, .webp, .png berurutan. selesai(src) atau selesai(null) bila tidak ada. */
  function muat(dasar, selesai) {
    var ext = ['jpg', 'webp', 'png'];
    (function coba(n) {
      if (n >= ext.length) { selesai(null); return; }
      var t = new Image();
      t.onload = function () { selesai(t.src); };
      t.onerror = function () { coba(n + 1); };
      t.src = dasar + '.' + ext[n];
    })(0);
  }

  /*
    Galeri detail.
    Tanpa warna: slug.jpg, slug-2 sampai slug-5, lalu size chart slug-size (yang ada saja).
    Dengan warna: foto warna terpilih (slug-warna) + size chart (slug-size), tampil utuh.
    Gambar kecil hanya muncul bila ada lebih dari satu foto.
  */
  function galeri(p, adaWarna, warna0) {
    var dasar = 'assets/img/produk/';
    var utama = el('div', { 'class': 'k-foto' });
    var img = el('img', { alt: p.nama });
    img.style.visibility = 'hidden';
    utama.appendChild(img);
    var deret = el('div', { 'class': 'k-thumbs' });
    var bungkus = el('div', { 'class': 'k-galeri' }, [utama, deret]);
    var slot = adaWarna
      ? [{ dasar: dasar + p.slug + '-' + warna0[0] }, { dasar: dasar + p.slug + '-size', label: 'Size chart', penuh: true }]
      : [{ dasar: dasar + p.slug }, { dasar: dasar + p.slug + '-2' }, { dasar: dasar + p.slug + '-3' }, { dasar: dasar + p.slug + '-4' }, { dasar: dasar + p.slug + '-5' },
        { dasar: dasar + p.slug + '-size', label: 'Size chart', penuh: true }];
    var src = slot.map(function () { return null; });
    var tiket = slot.map(function () { return 0; });
    var aktif = 0;

    function nama(i) { return slot[i].label || 'Foto ' + (i + 1); }

    function tampil() {
      utama.classList.toggle('k-penuh', !!slot[aktif].penuh);
      if (src[aktif]) {
        img.src = src[aktif];
        img.alt = p.nama + (aktif ? ', ' + nama(aktif) : '');
        img.style.visibility = 'visible';
      } else {
        img.style.visibility = 'hidden';
        img.removeAttribute('src');
      }
    }

    function thumbs() {
      deret.textContent = '';
      var ada = src.filter(Boolean).length;
      if (!(ada >= 2 || src.slice(1).some(Boolean))) return;
      src.forEach(function (s, i) {
        if (!s) return;
        var b = el('button', { type: 'button', 'class': 'k-thumb', 'aria-label': nama(i) + ' ' + p.nama,
          'aria-pressed': i === aktif ? 'true' : 'false' }, el('img', { src: s, alt: '' }));
        b.addEventListener('click', function () { aktif = i; tampil(); thumbs(); });
        deret.appendChild(b);
      });
    }

    function isi(i) {
      var t = (tiket[i] += 1);
      muat(slot[i].dasar, function (s) {
        if (t !== tiket[i]) return;
        src[i] = s;
        if (i === aktif) tampil();
        thumbs();
      });
    }

    slot.forEach(function (_, i) { isi(i); });

    /* Dipanggil saat warna diganti */
    bungkus.ganti = function (dasarBaru) {
      slot[0].dasar = dasarBaru;
      src[0] = null;
      aktif = 0;
      tampil();
      thumbs();
      isi(0);
    };
    return bungkus;
  }

  /* ---------- Pilihan produk, tersimpan antar halaman ---------- */
  var memori = [];
  function baca() {
    try { var v = JSON.parse(sessionStorage.getItem(KUNCI)); if (Array.isArray(v)) return v; } catch (e) {}
    return memori.slice();
  }
  function simpan(v) {
    memori = v.slice();
    try { sessionStorage.setItem(KUNCI, JSON.stringify(v)); } catch (e) {}
    segarkan();
  }
  function ubah(nama, pilih) {
    var v = baca().filter(function (n) { return n !== nama; });
    if (pilih) v.push(nama);
    simpan(v);
  }

  var lama = document.getElementById('tray');
  if (lama) lama.parentNode.removeChild(lama);

  var jumlah = el('p', { 'class': 'k-tray-n' });
  var daftar = el('p', { 'class': 'k-tray-list' });
  var hapus = el('button', { type: 'button', 'class': 'k-tray-clear' }, 'Hapus pilihan');
  var kirim = el('a', { 'class': 'k-tray-send', href: '#kontak' }, 'Minta penawaran');
  var tray = el('div', { 'class': 'k-tray', role: 'region', 'aria-label': 'Produk terpilih' }, [
    el('div', { 'class': 'k-tray-info', 'aria-live': 'polite' }, [jumlah, daftar]),
    el('div', { 'class': 'k-tray-aksi' }, [hapus, kirim])
  ]);
  document.body.appendChild(tray);
  hapus.addEventListener('click', function () { simpan([]); });

  var kotak = [];  /* { input, nama } */
  var tombol = []; /* { btn, nama } */

  function segarkan() {
    var v = baca();
    tray.hidden = v.length === 0;
    document.body.classList.toggle('has-tray', v.length > 0);
    jumlah.textContent = v.length + ' produk dipilih';
    daftar.textContent = v.join(', ');
    setWa(kirim, 'Halo Astara, saya ingin minta penawaran untuk produk berikut:\n' +
      v.map(function (n) { return '- ' + n; }).join('\n'));
    kotak.forEach(function (k) { k.input.checked = v.indexOf(k.nama) > -1; });
    tombol.forEach(function (t) {
      var ada = v.indexOf(t.nama) > -1;
      t.btn.textContent = ada ? 'Hapus dari pilihan' : 'Tambah ke pilihan';
      t.btn.setAttribute('aria-pressed', ada ? 'true' : 'false');
    });
  }

  function daftarkan(input, nama) {
    kotak.push({ input: input, nama: nama });
    input.addEventListener('change', function () { ubah(nama, input.checked); });
  }

  /* ---------- Halaman beranda dan produk: centang + tautan ke kategori ---------- */
  document.querySelectorAll('.tab-panel input[type="checkbox"]').forEach(function (input) {
    var card = input.closest('.flex.flex-col.flex-1').parentNode;
    var h = card.querySelector('h3');
    var nama = h.textContent.trim();
    input.setAttribute('aria-label', 'Pilih ' + nama);
    daftarkan(input, nama);

    var key = Object.keys(K).filter(function (k) { return K[k].nama === nama; })[0];
    if (!key) return;
    var url = 'kategori.html?p=' + key;
    var box = card.querySelector('img') && card.querySelector('img').parentNode;
    if (box) box.appendChild(el('a', { 'class': 'k-cover', href: url, tabindex: '-1', 'aria-hidden': 'true' }));
    var judul = el('a', { href: url }, nama);
    h.textContent = '';
    h.appendChild(judul);
    var tanya = card.querySelector('a[data-wa]');
    var lihat = el('a', { 'class': tanya.className, href: url }, 'Lihat jenis ' + nama.toLowerCase());
    tanya.parentNode.replaceChild(lihat, tanya);
  });

  var q = new URLSearchParams(location.search).get('p') || '';
  var halaman = document.body.getAttribute('data-halaman');

  function remah(isi) {
    var nav = document.getElementById('k-remah');
  if (halaman === 'detail') {
    var induk = isi[isi.length - 2];
    nav.appendChild(el('a', { 'class': 'k-back', href: induk[1], 'aria-label': 'Kembali ke ' + induk[0] }));
}
    isi.forEach(function (x, i) {
      if (i) nav.appendChild(el('span', { 'aria-hidden': 'true' }, '/'));
      nav.appendChild(x[1] ? el('a', { href: x[1] }, x[0]) : el('span', { 'aria-current': 'page' }, x[0]));
    });
  }

  function kosong(judul) {
    document.getElementById('k-isi').appendChild(el('div', {}, [
      el('h1', { 'class': 'k-h1' }, judul),
      el('a', { 'class': 'k-link', href: 'produk.html' }, 'Lihat semua produk')
    ]));
  }

  /* ---------- Halaman kategori ---------- */
  if (halaman === 'kategori') {
    var kat = K[q || 'tas'];
    if (!kat) { kosong('Kategori belum tersedia'); segarkan(); return; }
    var key = q || 'tas';
    var judulKat = kat.judul || kat.nama;
    document.title = judulKat + ' - Astara';
    remah([['Produk', 'produk.html#' + kat.tab], [judulKat]]);

    var isi = document.getElementById('k-isi');
    isi.appendChild(el('div', { 'class': 'k-judul' }, [
      el('a', { 'class': 'k-back-judul', href: 'produk.html#' + kat.tab, 'aria-label': 'Kembali ke Produk' }),
      el('h1', { 'class': 'k-h1' }, judulKat)
    ]));
    isi.appendChild(el('p', { 'class': 'k-intro' }, kat.deskripsi));

    var bar = el('div', { 'class': 'k-filter', role: 'group', 'aria-label': kat.labelFilter || 'Filter bahan' });
    var grid = el('div', { 'class': 'k-grid' });
    var kartu = [];

    kat.produk.forEach(function (p) {
      var url = p.detail ? 'detail.html?k=' + key + '&p=' + p.slug : '';
      var gambar = foto(fotoKartu(p, kat), p.nama);
      if (url) gambar.appendChild(el('a', { 'class': 'k-cover', href: url, tabindex: '-1', 'aria-hidden': 'true' }));

      var aksi;
      if (url) aksi = el('a', { 'class': 'k-link', href: url, 'aria-label': 'Lihat detail ' + p.nama }, 'Lihat detail');
      else {
        aksi = el('a', { 'class': 'k-link', 'aria-label': 'Tanya produk ' + p.nama }, 'Tanya produk ini');
        setWa(aksi, 'Halo Astara, saya ingin tanya produk ' + p.nama);
      }
      var cek = el('input', { type: 'checkbox', 'aria-label': 'Pilih ' + p.nama });
      daftarkan(cek, p.nama);

      var node = el('article', { 'class': 'k-card' }, [
        gambar,
        el('h2', { 'class': 'k-nama' }, url ? el('a', { href: url }, p.nama) : p.nama),
        el('p', { 'class': 'k-desk' }, p.deskripsi || kat.deskripsiProduk || ''),
        el('div', { 'class': 'k-aksi' }, [aksi, el('label', { 'class': 'k-pilih' }, [cek, 'Pilih'])])
      ]);
      grid.appendChild(node);
      kartu.push({ node: node, kelompok: p.kelompok });
    });

    var pilihan = [['semua', 'Semua']].concat(kat.kelompok || []);
    var chips = {};
    function saring(id) {
      if (!chips[id]) id = 'semua';
      pilihan.forEach(function (f) { chips[f[0]].setAttribute('aria-pressed', f[0] === id ? 'true' : 'false'); });
      kartu.forEach(function (c) { c.node.hidden = id !== 'semua' && c.kelompok !== id; });
    }
    pilihan.forEach(function (f) {
      var n = f[0] === 'semua' ? kat.produk.length : kat.produk.filter(function (p) { return p.kelompok === f[0]; }).length;
      var b = el('button', { type: 'button', 'class': 'k-chip' }, f[1] + ' (' + n + ')');
      chips[f[0]] = b;
      b.addEventListener('click', function () {
        history.replaceState(null, '', location.pathname + location.search + (f[0] === 'semua' ? '' : '#' + f[0]));
        saring(f[0]);
      });
      bar.appendChild(b);
    });
    if (kat.filter !== false) isi.appendChild(bar);
    if (kat.filter !== false && kat.catatanFilter) isi.appendChild(el('p', { 'class': 'k-catatan' }, kat.catatanFilter));
    isi.appendChild(grid);
    function dariHash() { saring(kat.filter === false ? '' : location.hash.slice(1)); }
    dariHash();
    window.addEventListener('hashchange', dariHash);
  }

  /* ---------- Halaman detail ---------- */
  if (halaman === 'detail') {
    var kk = new URLSearchParams(location.search).get('k') || 'tas';
    var kt = K[kk];
    var p = kt && kt.produk.filter(function (x) { return x.slug === q && x.detail; })[0];
    if (!p) { kosong('Detail produk belum tersedia'); segarkan(); return; }
    var kel = (kt.kelompok || []).filter(function (f) { return f[0] === p.kelompok; })[0];
    var namaKel = kel ? kel[1] : '';
    var warnaDaftar = daftarWarna(p, kt);
    var warnaPilih = warnaDaftar[0] || null;
    var cetakDaftar = p.cetak || kt.cetak || [];
    var volume = p.volume || [];
    document.title = p.nama + ' - Astara';
    remah([['Produk', 'produk.html#' + kt.tab], [kt.judul || kt.nama, 'kategori.html?p=' + kk], [p.nama]]);

    var spek = el('dl', { 'class': 'k-spek' });
    [['Bahan', p.bahan || (kt.kelompokBahan === false ? '' : namaKel)], ['Lengan', p.lengan], ['Kapasitas', volume.length === 1 ? volume[0] : ''],
      ['Ukuran', p.ukuran], ['Warna', warnaDaftar.length ? '' : p.warna], ['Opsi cetak', cetakDaftar.length === 1 ? cetakDaftar[0] : '']]
      .forEach(function (r) {
        if (r[1]) spek.appendChild(el('div', {}, [el('dt', {}, r[0]), el('dd', {}, r[1])]));
      });

    var cetak = null;
    if (cetakDaftar.length > 1) {
      cetak = el('select', { id: 'k-cetak' }, cetakDaftar.map(function (c) { return el('option', {}, c); }));
    }
    var pilihVolume = null;
    if (volume.length > 1) {
      pilihVolume = el('select', { id: 'k-vol' }, volume.map(function (c) { return el('option', {}, c); }));
    }
    var qty = el('input', { id: 'k-qty', type: 'number', min: '1', step: '1', inputmode: 'numeric', placeholder: 'Contoh: 100' });
    var minta = el('a', { 'class': 'k-btn', href: '#kontak' }, 'Minta penawaran');
    var tambah = el('button', { type: 'button', 'class': 'k-btn k-btn-line' });
    tombol.push({ btn: tambah, nama: p.nama });
    tambah.addEventListener('click', function () { ubah(p.nama, baca().indexOf(p.nama) < 0); });

    var foto3 = galeri(p, warnaDaftar.length > 0, warnaPilih);

    function pesan() {
      var t = 'Halo Astara, saya ingin minta penawaran:\n- Produk: ' + p.nama;
      if (cetakDaftar.length) t += '\n- Opsi cetak: ' + (cetak ? cetak.value : cetakDaftar[0]);
      if (pilihVolume) t += '\n- Kapasitas: ' + pilihVolume.value;
      if (warnaPilih) t += '\n- Warna: ' + warnaPilih[1];
      var n = parseInt(qty.value, 10);
      if (n > 0) t += '\n- Jumlah: ' + n + ' pcs';
      setWa(minta, t);
    }
    qty.addEventListener('input', pesan);
    if (cetak) cetak.addEventListener('change', pesan);
    if (pilihVolume) pilihVolume.addEventListener('change', pesan);

    var form = [];
    if (pilihVolume) form.push(el('label', { 'for': 'k-vol' }, 'Kapasitas'), pilihVolume);
    if (cetak) form.push(el('label', { 'for': 'k-cetak' }, 'Opsi cetak'), cetak);

    if (warnaPilih) {
      var warnaNama = el('span', { 'aria-live': 'polite' }, warnaPilih[1]);
      var deretWarna = el('div', { 'class': 'k-swatches' });
      warnaDaftar.forEach(function (w) {
        var b = el('button', { type: 'button', 'class': 'k-sw', 'aria-label': w[1], title: w[1],
          'aria-pressed': w === warnaPilih ? 'true' : 'false' }, el('span', { style: 'background:' + w[2] }));
        b.addEventListener('click', function () {
          warnaPilih = w;
          warnaNama.textContent = w[1];
          [].forEach.call(deretWarna.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          foto3.ganti('assets/img/produk/' + p.slug + '-' + w[0]);
          pesan();
        });
        deretWarna.appendChild(b);
      });
      form.push(el('fieldset', { 'class': 'k-warna' }, [el('legend', {}, ['Warna: ', warnaNama]), deretWarna]));
    }

    form.push(el('label', { 'for': 'k-qty' }, 'Jumlah (pcs)'), qty);
    pesan();

    document.getElementById('k-isi').appendChild(el('div', { 'class': 'k-detail' }, [
      foto3,
      el('div', {}, [
        el('h1', { 'class': 'k-h1' }, p.nama),
        el('p', { 'class': 'k-intro' }, p.deskripsi || kt.deskripsiProduk || ''),
        spek,
        el('div', { 'class': 'k-form' }, form),
        el('div', { 'class': 'k-tombol' }, [minta, tambah])
      ])
    ]));

    /* Produk lain: satu kelompok bahan; kalau kategori tanpa filter, semua produk lain */
    var lain = el('div', { 'class': 'k-grid' });
    var judulLain = kt.filter === false ? kt.nama : (kt.kelompokBahan === false && !kt.judulLainKelompok ? 'Pilihan' : namaKel);
    kt.produk.filter(function (x) {
      return x.detail && x.slug !== p.slug && (kt.filter === false || x.kelompok === p.kelompok);
    }).slice(0, 4).forEach(function (x) {
      var url = 'detail.html?k=' + kk + '&p=' + x.slug;
      var g = foto(fotoKartu(x, kt), x.nama);
      g.appendChild(el('a', { 'class': 'k-cover', href: url, tabindex: '-1', 'aria-hidden': 'true' }));
      lain.appendChild(el('article', { 'class': 'k-card' }, [g, el('h3', { 'class': 'k-nama' }, el('a', { href: url }, x.nama))]));
    });
    if (lain.children.length) {
      document.getElementById('k-isi').appendChild(el('div', { 'class': 'k-lain' }, [el('h2', {}, judulLain + ' lainnya'), lain]));
    }
  }
  window.ASTARA_PILIH = { daftarkan: daftarkan, segarkan: segarkan };
  window.addEventListener('pageshow', segarkan);
  segarkan();
})();
