# Petunjuk situs Astara

Situs ini statis: tidak ada server, tidak perlu build. Buka `index.html` di browser untuk melihatnya.

## 1. Isi kontak (satu tempat)
Buka `assets/js/config.js` dan isi `whatsapp`, `email`, `instagram`.
Semua tombol WhatsApp, email, Instagram, dan bagian Kontak ikut terisi otomatis.
Selama masih kosong, tombol WhatsApp menuju bagian Kontak dan penanda kuning tetap tampil.
Tidak ada nomor palsu di situs ini.

## 2. Foto dan logo (cukup taruh berkas, tanpa edit kode)
Nama berkas harus persis seperti ini. Format `.jpg`, `.webp`, atau `.png` semua dikenali.

| Lokasi | Nama berkas | Rasio disarankan |
|---|---|---|
| `assets/img/` | `hero-1`, `hero-2`, `hero-3` | 4:5 (mis. 1200 x 1500 px) |
| `assets/img/produk/` | 16 nama di `DAFTAR-FOTO.txt` | 3:4 (mis. 900 x 1200 px) |
| `assets/img/klien/` | `klien-1` sampai `klien-7` | logo, latar transparan (.png) |

Kecilkan ukuran foto sebelum diunggah (idealnya di bawah 300 KB per foto) supaya situs cepat dibuka di HP.
Foto yang belum ada tetap tampil sebagai kotak abu-abu.

## 3. Logo Astara
Header dan footer saat ini memakai tulisan "Astara". Untuk memakai logo gambar, minta Claude memasangnya
(kirim berkas logo SVG atau PNG transparan). Ganti juga `assets/favicon.svg` dengan ikon logomu.

## 4. Font judul (Ranade)
Judul saat ini memakai Inter sebagai cadangan. Untuk memakai Ranade:
1. Cek lisensi Ranade di Fontshare, lalu unduh paket font-nya.
2. Ambil berkas `.woff2` yang bervariabel, ganti namanya menjadi `ranade-variable.woff2`.
3. Taruh di `assets/fonts/`. Selesai, tanpa edit kode.
Kalau paket Fontshare hanya berisi berkas per ketebalan, kabari Claude.

## 5. Teks yang masih `[isi: ...]`
Cari kata `[isi` di `index.html` dan ganti dengan jawaban asli:
keunggulan ke-4, contoh tampilan atau bahan (langkah 3 Cara pesan), minimal order, kisaran waktu,
bantuan desain dan biayanya, format file, contoh sebelum produksi, skema pembayaran.
Hapus juga kelas kuning (`bg-[#FFF1B8] ...`) pada teks yang sudah diisi, atau minta Claude merapikannya.

## 6. Sebelum diumumkan
- Pastikan tidak ada lagi `[isi` di halaman.
- Di `index.html`, hapus baris `<meta content="noindex, nofollow" name="robots">`.
- Di `robots.txt`, ganti isinya menjadi:
  ```
  User-agent: *
  Allow: /
  ```
- Uji di HP sungguhan.

## 7. Menambah atau mengubah tata letak
Gaya sudah dikompilasi ke `assets/css/site.css`. Mengubah teks dan mengganti berkas aman.
Menambah elemen dengan kelas Tailwind baru tidak akan tampil sampai CSS dikompilasi ulang, jadi minta Claude.
