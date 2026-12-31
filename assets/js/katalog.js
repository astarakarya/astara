/*
  Daftar produk. Menambah jenis baru cukup menambah satu baris di "produk".
  detail: true  = punya halaman detail
  ukuran, warna = isi nanti; selama kosong tidak ditampilkan
  Nama foto = slug, mis. assets/img/produk/totebag-kanvas.jpg
*/
window.ASTARA_KATALOG = {
  tas: {
    nama: 'Tas',
    tab: 'merchandise',
    deskripsi: 'Pilih jenis tas yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: ['Sablon DTF'],
    kelompok: [
      ['kanvas', 'Kanvas'], ['blacu', 'Blacu'], ['drill', 'Drill'],
      ['spunbond', 'Spunbond'], ['goni', 'Goni'], ['lipat', 'Lipat']
    ],
    produk: [
      { slug: 'totebag-kanvas', nama: 'Totebag Kanvas', kelompok: 'kanvas', detail: true, deskripsi: 'Totebag kanvas untuk kebutuhan kantor dan acara.' },
      { slug: 'totebag-kanvas-resleting', nama: 'Totebag Kanvas Resleting', kelompok: 'kanvas', detail: true, deskripsi: 'Totebag kanvas dengan penutup resleting.' },
      { slug: 'totebag-kanvas-landscape', nama: 'Totebag Kanvas Landscape', kelompok: 'kanvas', detail: true, deskripsi: 'Totebag kanvas berbentuk melebar.' },
      { slug: 'totebag-gusset-kanvas', nama: 'Totebag Gusset Kanvas', kelompok: 'kanvas', detail: true, deskripsi: 'Totebag kanvas dengan gusset sehingga ruangnya lebih lapang.' },
      { slug: 'tas-bekal-kanvas', nama: 'Tas Bekal Kanvas', kelompok: 'kanvas', detail: true, deskripsi: 'Tas kanvas untuk membawa bekal.' },
      { slug: 'pouch-kanvas', nama: 'Pouch Kanvas', kelompok: 'kanvas', detail: true, deskripsi: 'Pouch kanvas untuk perlengkapan kecil.' },

      { slug: 'totebag-blacu', nama: 'Totebag Blacu', kelompok: 'blacu', deskripsi: 'Totebag blacu dengan desain sesuai identitas Anda.' },
      { slug: 'tas-serut-blacu', nama: 'Tas Serut Blacu', kelompok: 'blacu', deskripsi: 'Tas blacu dengan tali serut.' },
      { slug: 'pouch-serut-blacu', nama: 'Pouch Serut Blacu', kelompok: 'blacu', deskripsi: 'Pouch blacu kecil dengan tali serut.' },

      { slug: 'totebag-drill', nama: 'Totebag Drill', kelompok: 'drill', deskripsi: 'Totebag drill dengan desain sesuai identitas Anda.' },
      { slug: 'tas-serut-drill', nama: 'Tas Serut Drill', kelompok: 'drill', deskripsi: 'Tas drill dengan tali serut.' },

      { slug: 'totebag-spunbond', nama: 'Totebag Spunbond', kelompok: 'spunbond', deskripsi: 'Totebag spunbond untuk acara dan promosi.' },
      { slug: 'tas-spunbond-oval', nama: 'Tas Spunbond Oval', kelompok: 'spunbond', deskripsi: 'Tas spunbond model oval.' },
      { slug: 'tas-spunbond-box', nama: 'Tas Spunbond Box', kelompok: 'spunbond', deskripsi: 'Tas spunbond model box.' },

      { slug: 'totebag-goni', nama: 'Totebag Goni', kelompok: 'goni', deskripsi: 'Totebag goni dengan desain sesuai identitas Anda.' },

      { slug: 'tas-lipat-belanja', nama: 'Tas Lipat Belanja', kelompok: 'lipat', deskripsi: 'Tas belanja yang bisa dilipat. Ukuran small, medium, atau large.' }
    ]
  }
};

/*
  Kaos. Warna: [id, nama, kode warna]. Foto warna = slug-id, mis. kaos-soft-hitam.jpg
  Size chart = slug-size.jpg. Menambah warna: tambah satu baris di "warna" dan taruh fotonya.
*/
window.ASTARA_KATALOG.kaos = {
  nama: 'Kaos',
  tab: 'konveksi',
  deskripsi: 'Pilih jenis kaos yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
  cetak: ['Sablon', 'DTF'],
  filter: false,
  warna: [
    ['putih', 'Putih', '#FFFFFF'],
    ['hitam', 'Hitam', '#1F1F1F'],
    ['abumisty', 'Abu Misty', '#7d7a7b'],
    ['abumuda', 'Abu Muda', '#9fa2ae'],
    ['abutua', 'Abu Tua', '#3d3d3d'],
    ['birubenhur', 'Biru Benhur', '#2C4A7C'],
    ['birumuda', 'Biru Muda', '#65a0cf'],
    ['metalblue', 'Metal Blue', '#425e84'],
    ['turkismuda', 'Turkis Muda', '#85c1d6'],
    ['turkistua', 'Turkis Tua', '#2b569b'],
    ['hijaustabilo', 'Hijau Stabilo', '#17a918'],
    ['hijausage', 'Hijau sage', '#778575'],
    ['hijaufuji', 'Hijau Fuji', '#206b30'],
    ['hijauforest', 'Hijau Forest', '#25544b'],
    ['hijauarmy', 'Hijau Army', '#4b543a'],
    ['kuningkenari', 'Kuning Kenari', '#e3ca15'],
    ['terracotta', 'Terracotta', '#a63f24'],
    ['mustard', 'mustard', '#bc9023'],
    ['orange', 'orange', '#e36e17'],
    ['kuningemas', 'Kuning Emas', '#cca418'],
    ['pink', 'Pink', '#e2b8cd'],
    ['ungumuda', 'Ungu Muda', '#cfaede'],
    ['ungutua', 'Ungu Tua', '#6e2277'],
    ['maroon', 'Maroon', '#802b3d'],
    ['fuchsia', 'Fuchsia', '#d33665'],
    ['khaki', 'Khaki', '#8f693d'],
    ['dustygreen', 'Dusty Green', '#587d7e'],
    ['darkolive', 'Dark Olive', '#6c603f'],
    ['cream', 'Cream', '#d0c6b3'],
    ['merahcabe', 'Merah Cabe', '#C0392B'],
    ['violet', 'Violet', '#342256'],
    ['taro', 'Taro', '#a4959f'],
    ['navy', 'Navy', '#263650'],
    ['toska', 'Toska', '#1b8078'],
    ['coklattua', 'Coklat Tua', '#4b3234'],
  ],
  kelompok: [['premium', 'Premium'], ['soft', 'Soft'], ['eco', 'Eco']],
  produk: [
    { slug: 'kaos-premium-lengan-pendek', nama: 'Kaos Premium Lengan Pendek', kelompok: 'premium', detail: true, bahan: 'Cotton Combed 20s', lengan: 'Pendek', deskripsi: 'Kaos premium lengan pendek dengan sablon atau DTF sesuai desain Anda.' },
    { slug: 'kaos-premium-lengan-panjang', nama: 'Kaos Premium Lengan Panjang', kelompok: 'premium', detail: true, bahan: 'Cotton Combed 20s', lengan: 'Panjang', deskripsi: 'Kaos premium lengan panjang dengan sablon atau DTF sesuai desain Anda.' },
    { slug: 'kaos-soft', nama: 'Kaos Soft', kelompok: 'soft', detail: true, bahan: 'Cotton Combed 30s', deskripsi: 'Kaos soft dengan sablon atau DTF sesuai desain Anda.' },
    { slug: 'kaos-eco', nama: 'Kaos Eco', kelompok: 'eco', detail: true, bahan: 'Cotton Combed 24s', deskripsi: 'Kaos eco dengan sablon atau DTF sesuai desain Anda.' }
  ]
};

/*
  Tumbler dan botol. Satu baris = satu model: ['Nama model', [kapasitas dalam ml]].
  Model dengan dua kapasitas ditulis [650, 1200]; kapasitas jadi pilihan di halaman detail.
  Kelompok (Kecil, Sedang, Besar) dan urutan dihitung otomatis dari kapasitas.
  Foto: tumbler-nama-model-kapasitas.jpg (lihat DAFTAR-FOTO.txt). Foto tambahan (warna lain): tambah -2, -3, -4, -5.
  Opsi cetak khusus satu model: tambahkan cetak: ['UV DTF'] pada hasil, atau ubah di daftar "khusus" di bawah.
*/
(function () {
  var daftar = [
    ['Mug Coffee', [350]], ['Niagara', [450]], ['Owala', [480]], ['Sakura', [500]], ['Sakura LED', [500]],
    ['Set Sultan', [500]], ['Sport', [500]], ['Sport Jumbo', [1000]], ['Sport Tali', [500]], ['Tyeso', [600]],
    ['Yaku', [300]], ['Americano', [600]], ['Arizona', [500]], ['Bowling', [500]], ['Canteen', [500]],
    ['Classic', [600]], ['Egg', [380]], ['Elite', [500]], ['Flask Tali Kulit', [450]], ['Handle Silikon', [470]],
    ['Hook', [500]], ['Hydro', [650, 1200]], ['Jamur', [280]], ['Japan', [500]], ['Lino', [500]],
    ['Mass Action', [220]], ['Milky', [400]], ['Mini', [280]], ['Mug Coffee', [380]], ['Canteen S', [500]],
    ['Metalik Tali', [1000]], ['Pocket Mini', [150, 250]], ['Arizona Gagang', [750]], ['Lotus Bambu', [600]],
    ['Botol BP Klik', [800]], ['Botol BP Portable', [800]]
  ];
  var khusus = {}; /* contoh: 'tumbler-lotus-bambu-600': { cetak: ['UV DTF'] } */

  function kelompokDari(ml) { return ml <= 300 ? 'kecil' : ml <= 500 ? 'sedang' : 'besar'; }

  var produk = daftar.map(function (d, i) {
    var vol = d[1].slice().sort(function (a, b) { return a - b; });
    var maks = vol[vol.length - 1];
    var slug = 'tumbler-' + d[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + (vol.length === 1 ? '-' + vol[0] : '');
    var p = {
      slug: slug,
      nama: d[0] + ' ' + vol.join(' & ') + ' ml',
      kelompok: kelompokDari(maks),
      detail: true,
      volume: vol.map(function (v) { return v + ' ml'; }),
      _maks: maks, _urut: i
    };
    var x = khusus[slug];
    if (x) Object.keys(x).forEach(function (k) { p[k] = x[k]; });
    return p;
  }).sort(function (a, b) { return a._maks - b._maks || a._urut - b._urut; });

  window.ASTARA_KATALOG.tumbler = {
    nama: 'Tumbler',
    judul: 'Tumbler & Botol',
    tab: 'merchandise',
    deskripsi: 'Pilih model yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    deskripsiProduk: 'Dengan grafir atau UV DTF sesuai identitas Anda.',
    cetak: ['Grafir', 'UV DTF'],
    kelompokBahan: false,
    labelFilter: 'Filter kapasitas',
    catatanFilter: 'Kecil: sampai 300 ml. Sedang: 350 sampai 500 ml. Besar: 600 ml ke atas.',
    kelompok: [['kecil', 'Kecil'], ['sedang', 'Sedang'], ['besar', 'Besar']],
    produk: produk
  };
})();

/*
  Merchandise lain. Satu baris = satu jenis. Foto = slug.jpg, tambahan -2 sampai -5, size chart (ukuran dan warna) = slug-size.jpg.
  cetak: [] = tidak ada pilihan cetak di halaman detail.
*/
(function () {
  var tab = 'merchandise';
  function jenis(slug, nama, deskripsi, kelompok) {
    var p = { slug: slug, nama: nama, detail: true, deskripsi: deskripsi };
    if (kelompok) p.kelompok = kelompok;
    return p;
  }

  window.ASTARA_KATALOG.mug = {
    nama: 'Mug', tab: tab, filter: false,
    deskripsi: 'Pilih jenis mug yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: ['Sablon', 'Stiker UV DTF'],
    produk: [
      jenis('mug-custom-desain', 'Mug Custom Desain', 'Mug dengan desain sesuai keinginan Anda.'),
      jenis('mug-corel-custom-logo', 'Mug Corel Custom Logo', 'Mug model Corel dengan logo sesuai identitas Anda.'),
      jenis('mug-gelas-kulit-custom-logo', 'Mug Gelas Kulit Custom Logo', 'Mug dengan pelapis kulit dan logo sesuai identitas Anda.')
    ]
  };

  window.ASTARA_KATALOG.payung = {
    nama: 'Payung', tab: tab, filter: false,
    deskripsi: 'Pilih jenis payung yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: ['Sablon', 'DTF'],
    produk: [
      jenis('payung-lipat-sakura', 'Payung Lipat Sakura', 'Payung lipat model Sakura dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('payung-lipat-kapsul', 'Payung Lipat Kapsul', 'Payung lipat model Kapsul dengan logo atau desain sesuai kebutuhan Anda.')
    ]
  };

  window.ASTARA_KATALOG.gantungan = {
    nama: 'Gantungan Kunci', tab: tab, filter: false,
    deskripsi: 'Pilih jenis gantungan kunci yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: [],
    produk: [
      jenis('gantungan-kunci-uv-print', 'Gantungan Kunci UV Print', 'Gantungan kunci dengan cetak UV sesuai desain Anda.'),
      jenis('gantungan-kunci-insert-paper', 'Gantungan Kunci Insert Paper', 'Gantungan kunci dengan sisipan kertas desain sesuai identitas Anda.')
    ]
  };

  window.ASTARA_KATALOG.pulpen = {
    nama: 'Pulpen', tab: tab, filter: false,
    deskripsi: 'Pilih jenis pulpen yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: ['UV DTF', 'Grafir'],
    produk: [
      jenis('pulpen-metal', 'Pulpen Metal', 'Pulpen metal dengan logo atau nama sesuai kebutuhan Anda.'),
      jenis('pulpen-plastik-pp-17', 'Pulpen Plastik PP 17', 'Pulpen plastik model PP 17 dengan logo atau nama sesuai kebutuhan Anda.'),
      jenis('pulpen-plastik-hotel', 'Pulpen Plastik Hotel', 'Pulpen plastik model Hotel dengan logo atau nama sesuai kebutuhan Anda.'),
      jenis('pulpen-plastik-promosi', 'Pulpen Plastik Promosi', 'Pulpen plastik untuk kebutuhan promosi dengan logo atau nama Anda.')
    ]
  };

  window.ASTARA_KATALOG.lanyard = {
    nama: 'Lanyard & ID Card', tab: tab,
    deskripsi: 'Pilih lanyard atau case ID card yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: [],
    kelompokBahan: false,
    judulLainKelompok: true,
    labelFilter: 'Filter jenis',
    kelompok: [['lanyard', 'Lanyard'], ['case', 'Case ID Card']],
    produk: [
      jenis('lanyard-print-full-color', 'Lanyard Print Full Color', 'Lanyard dengan cetak full color sesuai desain Anda.', 'lanyard'),
      jenis('lanyard-polos', 'Lanyard Polos', 'Lanyard polos untuk kebutuhan acara dan kantor.', 'lanyard'),
      jenis('case-id-card-plastik-pvc', 'Case ID Card Plastik PVC', 'Case ID card dari plastik PVC.', 'case'),
      jenis('case-id-card-akrilik', 'Case ID Card Akrilik', 'Case ID card dari akrilik.', 'case'),
      jenis('case-id-card-kulit', 'Case ID Card Kulit', 'Case ID card dari kulit.', 'case'),
      jenis('case-id-card-mika-tebal', 'Case ID Card Mika Tebal', 'Case ID card dari mika tebal.', 'case')
    ]
  };
  
  window.ASTARA_KATALOG.plakat = {
  nama: 'Plakat', tab: 'merchandise', filter: false,
  deskripsi: 'Pilih jenis plakat yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
  cetak: [],
  produk: [
    { slug: 'plakat-template', nama: 'Plakat Template', detail: true, deskripsi: 'Plakat dengan template desain yang diisi nama dan tulisan sesuai kebutuhan Anda.' },
    { slug: 'plakat-blanko', nama: 'Plakat Blanko', detail: true, deskripsi: 'Plakat blanko yang bisa dicetak sesuai kebutuhan Anda.' },
    { slug: 'plakat-kayu-gravo', nama: 'Plakat Kayu Gravo', detail: true, deskripsi: 'Plakat kayu dengan tulisan gravo sesuai kebutuhan Anda.' }
  ]
};

/*
  Notebook. Satu baris = satu model. Foto = slug.jpg, tambahan -2 sampai -5, size chart (ukuran dan warna) = slug-size.jpg.
  Opsi cetak masih sementara, sesuaikan setelah detail dari mitra produksi ada.
*/
(function () {
  function jenis(slug, nama, deskripsi, kelompok) {
    return { slug: slug, nama: nama, detail: true, deskripsi: deskripsi, kelompok: kelompok };
  }

  window.ASTARA_KATALOG.notebook = {
    nama: 'Notebook', tab: 'percetakan',
    deskripsi: 'Pilih jenis notebook yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: ['Hot Print', 'Grafir', 'Emboss', 'Spot UV'],
    kelompokBahan: false,
    judulLainKelompok: true,
    labelFilter: 'Filter jenis',
    kelompok: [['kulit', 'Notebook Kulit'], ['buku', 'Buku Cetak'], ['agenda', 'Agenda Cetak'], ['memo', 'Memo & Sketchbook']],
    produk: [
      jenis('notebook-kulit-ag35', 'Notebook Kulit AG35', 'Notebook kulit dengan logo atau desain sesuai identitas Anda.', 'kulit'),
      jenis('notebook-kulit-ag08', 'Notebook Kulit AG08', 'Notebook kulit dengan logo atau desain sesuai identitas Anda.', 'kulit'),
      jenis('notebook-kulit-ag06', 'Notebook Kulit AG06', 'Notebook kulit dengan logo atau desain sesuai identitas Anda.', 'kulit'),
      jenis('notebook-kulit-ag07', 'Notebook Kulit AG07', 'Notebook kulit dengan logo atau desain sesuai identitas Anda.', 'kulit'),
      jenis('notebook-kulit-ag04', 'Notebook Kulit AG04', 'Notebook kulit dengan logo atau desain sesuai identitas Anda.', 'kulit'),

      jenis('buku-cetak-a4-bending-hardcover', 'Buku Cetak A4 Jilid Bending Hardcover', 'Buku cetak A4 dengan cover keras dan isi halaman sesuai kebutuhan Anda.', 'buku'),
      jenis('buku-cetak-a4-bending-softcover', 'Buku Cetak A4 Jilid Bending Softcover', 'Buku cetak A4 dengan cover lunak dan isi halaman sesuai kebutuhan Anda.', 'buku'),
      jenis('buku-cetak-a5-steples-softcover', 'Buku Cetak A5 Jilid Steples Softcover', 'Buku cetak A5 dengan cover lunak dan isi halaman sesuai kebutuhan Anda.', 'buku'),
      jenis('buku-saku-cetak-a6-spiral-softcover', 'Buku Saku Cetak A6 Jilid Spiral Softcover', 'Buku saku A6 dengan cover lunak dan isi halaman sesuai kebutuhan Anda.', 'buku'),

      jenis('agenda-cetak-a5-spiral-hardcover', 'Agenda Cetak A5 Jilid Spiral Hardcover', 'Agenda A5 dengan cover keras dan isi halaman sesuai kebutuhan Anda.', 'agenda'),
      jenis('agenda-cetak-a5-spiral-softcover', 'Agenda Cetak A5 Jilid Spiral Softcover', 'Agenda A5 dengan cover lunak dan isi halaman sesuai kebutuhan Anda.', 'agenda'),
      jenis('agenda-cetak-a5-bending-hardcover', 'Agenda Cetak A5 Jilid Bending Hardcover', 'Agenda A5 dengan cover keras dan isi halaman sesuai kebutuhan Anda.', 'agenda'),

      jenis('buku-memo-315', 'Buku Memo 315', 'Buku memo dengan cover sesuai desain Anda.', 'memo'),
      jenis('sketchbook-ekonomis', 'Sketchbook Ekonomis', 'Sketchbook ekonomis dengan cover sesuai desain Anda.', 'memo')
    ]
  };

  /*
  Konveksi lain: Topi, Rompi, Jaket, Kemeja. Satu baris = satu model.
  Foto = slug.jpg, tambahan -2 sampai -5, size chart (ukuran dan warna) = slug-size.jpg.
  cetak: [] = tidak ada pilihan cetak di halaman detail. Isi nanti setelah detail dari mitra produksi ada.
*/
(function () {
  var tab = 'konveksi';
  function jenis(slug, nama, deskripsi, lengan) {
    var p = { slug: slug, nama: nama, detail: true, deskripsi: deskripsi };
    if (lengan) p.lengan = lengan;
    return p;
  }

  window.ASTARA_KATALOG.topi = {
    nama: 'Topi', tab: tab, filter: false,
    deskripsi: 'Pilih jenis topi yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: [],
    produk: [
      jenis('topi-rimba-ripstop', 'Topi Rimba Ripstop', 'Topi rimba ripstop dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('topi-baseball-polos', 'Topi Baseball Polos', 'Topi baseball polos dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('topi-baseball-rapel', 'Topi Baseball Rapel', 'Topi baseball rapel dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('topi-baseball-jaring', 'Topi Baseball Jaring', 'Topi baseball jaring dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('topi-running-parasut', 'Topi Running Parasut', 'Topi running parasut dengan logo atau desain sesuai kebutuhan Anda.')
    ]
  };

  window.ASTARA_KATALOG.rompi = {
    nama: 'Rompi', tab: tab, filter: false,
    deskripsi: 'Pilih jenis rompi yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: [],
    produk: [
      jenis('rompi-kerah-parasut', 'Rompi Kerah Parasut', 'Rompi kerah parasut dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('rompi-kupluk-parasut', 'Rompi Kupluk Parasut', 'Rompi kupluk parasut dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('rompi-jeans', 'Rompi Jeans', 'Rompi jeans dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('rompi-ripstop', 'Rompi Ripstop', 'Rompi ripstop dengan logo atau desain sesuai kebutuhan Anda.')
    ]
  };

  window.ASTARA_KATALOG.jaket = {
    nama: 'Jaket', tab: tab, filter: false,
    deskripsi: 'Pilih jenis jaket yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: [],
    produk: [
      jenis('jaket-comfy', 'Jaket Comfy', 'Jaket Comfy dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('jaket-regen', 'Jaket Regen', 'Jaket Regen dengan logo atau desain sesuai kebutuhan Anda.'),
      jenis('jaket-wexzy', 'Jaket Wexzy', 'Jaket Wexzy dengan logo atau desain sesuai kebutuhan Anda.')
    ]
  };

  window.ASTARA_KATALOG.kemeja = {
    nama: 'Kemeja', tab: tab, filter: false,
    deskripsi: 'Pilih jenis kemeja yang Anda butuhkan, lalu minta penawaran lewat WhatsApp.',
    cetak: [],
    produk: [
      jenis('kemeja-lengan-pendek', 'Kemeja Lengan Pendek', 'Kemeja lengan pendek dengan logo atau desain sesuai kebutuhan Anda.', 'Pendek'),
      jenis('kemeja-lengan-panjang', 'Kemeja Lengan Panjang', 'Kemeja lengan panjang dengan logo atau desain sesuai kebutuhan Anda.', 'Panjang')
    ]
  };

})();
})();
})();