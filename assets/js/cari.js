/* Pencarian di halaman produk. Dipasang setelah katalog-halaman.js */
(function () {
  'use strict';

  var K = window.ASTARA_KATALOG || {};
  var P = window.ASTARA_PILIH;
  var akar = document.getElementById('produk');
  var buka = document.getElementById('cari-buka');
  var tutup = document.getElementById('cari-tutup');
  var input = document.getElementById('cari-input');
  var hasil = document.getElementById('cari-hasil');
  if (!akar || !buka || !tutup || !input || !hasil) return;
  var bar = akar.querySelector('.prod-nav');
  var grid = hasil.querySelector('.k-grid');
  var kosong = document.getElementById('cari-kosong');
  var info = document.getElementById('cari-info');
  var indeks = null;

  var WA = String((window.ASTARA || {}).whatsapp || '').replace(/\D/g, '');
  if (WA.charAt(0) === '0') WA = '62' + WA.slice(1);
  else if (WA.charAt(0) === '8') WA = '62' + WA;
  if (WA.length < 10 || WA.length > 15) WA = '';

  function setWa(a, pesan) {
    if (!WA) { a.href = '#kontak'; return; }
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(pesan);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }

  function kata(teks) {
    return String(teks).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  }

  function el(tag, kelas, teks) {
    var n = document.createElement(tag);
    if (kelas) n.className = kelas;
    if (teks) n.textContent = teks;
    return n;
  }

  function kartu(nama, deskripsi, slug, url) {
    var node = el('article', 'k-card');
    var foto = el('div', 'k-foto');
    var img = el('img');
    img.alt = nama;
    img.loading = 'lazy';
    img.setAttribute('data-base', 'assets/img/produk/' + slug);
    img.onerror = function () { window.imgNext(img); };
    img.src = 'assets/img/produk/' + slug + '.jpg';
    foto.appendChild(img);

    var judul = el('h2', 'k-nama');
    var aksi = el('div', 'k-aksi');
    var link = el('a', 'k-link', url ? 'Lihat detail' : 'Tanya produk ini');
    if (url) {
      var tutupFoto = el('a', 'k-cover');
      tutupFoto.href = url;
      tutupFoto.tabIndex = -1;
      tutupFoto.setAttribute('aria-hidden', 'true');
      foto.appendChild(tutupFoto);
      var a = el('a', '', nama);
      a.href = url;
      judul.appendChild(a);
      link.href = url;
    } else {
      judul.textContent = nama;
      setWa(link, 'Halo Astara, saya ingin tanya produk ' + nama);
    }
    link.setAttribute('aria-label', (url ? 'Lihat detail ' : 'Tanya produk ') + nama);
    aksi.appendChild(link);

    if (P) {
      var label = el('label', 'k-pilih');
      var cek = el('input');
      cek.type = 'checkbox';
      cek.setAttribute('aria-label', 'Pilih ' + nama);
      label.appendChild(cek);
      label.appendChild(document.createTextNode('Pilih'));
      aksi.appendChild(label);
      P.daftarkan(cek, nama);
    }

    [foto, judul, el('p', 'k-desk', deskripsi), aksi].forEach(function (x) { node.appendChild(x); });
    return node;
  }

  /* Kategori diambil dari kartu di halaman, jenisnya dari katalog.js */
  function susun() {
    indeks = [];
    var jenis = [];
    akar.querySelectorAll('.tab-panel h3').forEach(function (h) {
      var asal = h.closest('.flex.flex-col.flex-1').parentNode;
      var nama = h.textContent.trim();
      var img = asal.querySelector('img[data-base]');
      var slug = img ? img.getAttribute('data-base').split('/').pop()
        : nama.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      var key = Object.keys(K).filter(function (k) { return K[k].nama === nama; })[0];
      var kat = key && K[key];
      var teks = nama + ' ' + (kat && kat.judul || '');

      indeks.push({
        kata: kata(teks),
        node: kartu(nama, asal.querySelector('p').textContent.trim(), slug, key ? 'kategori.html?p=' + key : '')
      });

      if (!kat) return;
      kat.produk.forEach(function (p) {
        var kel = (kat.kelompok || []).filter(function (f) { return f[0] === p.kelompok; })[0];
        var warna = p.pilihanWarna || kat.warna || [];
        jenis.push({
          kata: kata([teks, p.nama, kel ? kel[1] : '', p.bahan || ''].join(' ')),
          node: kartu(p.nama, p.deskripsi || kat.deskripsiProduk || '',
            warna.length ? p.slug + '-' + warna[0][0] : p.slug,
            p.detail ? 'detail.html?k=' + key + '&p=' + p.slug : '')
        });
      });
    });
    indeks = indeks.concat(jenis);
    indeks.forEach(function (x) { grid.appendChild(x.node); });
    if (P) P.segarkan();
  }

  function keAtas() {
    var batas = 92 + bar.offsetHeight + 24;
    var atas = info.getBoundingClientRect().top;
    if (atas < batas) window.scrollBy(0, atas - batas);
  }

  function saring() {
    var q = kata(input.value);
    var n = 0;
    indeks.forEach(function (x) {
      /* setiap kata yang diketik harus menjadi awalan salah satu kata produk */
      var cocok = q.every(function (t) {
        return x.kata.some(function (k) { return k.indexOf(t) === 0; });
      });
      x.node.hidden = !cocok;
      if (cocok) n += 1;
    });
    var mengetik = q.length > 0;
    akar.classList.toggle('ada-kata', mengetik);
    hasil.hidden = !mengetik;
    kosong.hidden = n > 0;
    info.textContent = !mengetik ? '' : n ? n + ' produk ditemukan' : '';
    if (mengetik) {
      setWa(kosong.querySelector('a'), 'Halo Astara, saya mencari produk: ' + input.value.trim());
      keAtas();
    }
  }

  function mulai() {
    if (!indeks) susun();
    akar.classList.add('is-cari');
    input.focus({ preventScroll: true });
  }

  function selesai(fokus) {
    input.value = '';
    saring();
    akar.classList.remove('is-cari');
    if (fokus) buka.focus({ preventScroll: true });
  }

  buka.addEventListener('click', mulai);
  tutup.addEventListener('click', function () { selesai(true); });
  input.addEventListener('input', saring);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && akar.classList.contains('is-cari')) { e.preventDefault(); selesai(true); }
  });
  document.addEventListener('click', function (e) {
    if (akar.classList.contains('is-cari') && !input.value.trim() && !bar.contains(e.target)) selesai(false);
  });
})();
