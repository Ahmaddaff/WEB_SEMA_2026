# Catatan Perancangan Antarmuka — Catatan 2026-05-08 (Bagian 1)

Catatan internal proyek untuk tanggal 2026-05-08. Dokumen ini merangkum fokus pekerjaan,
hasil pengamatan, risiko, dan rencana tindak lanjut yang disepakati setelah diskusi ringkas
bersama tim.

| Atribut | Keterangan |
|---|---|
| Tanggal catatan | 2026-05-08 |
| Topik utama | Catatan Perancangan Antarmuka |
| Fokus bahasan | Konsistensi komponen visual, hierarki tipografi, dan kenyamanan navigasi |
| Nomor urut dokumen | JS-0012 |
| Status peninjauan | Tercatat dan ditinjau ulang |

## Latar Belakang

Tampilan antarmuka yang baik tidak hanya soal warna menarik, tetapi juga tentang bagaimana
pengguna menemukan tindakan utama tanpa berpikir panjang. Pada beberapa halaman, tombol
sekunder memiliki penekanan visual yang hampir sama kuat dengan tombol utama sehingga mata
pengguna kebingungan.

Kami meninjau ulang skala jarak antar elemen dan menemukan bahwa penggunaan satuan jarak
yang tidak konsisten membuat formulir terasa berantakan pada layar ponsel. Penyeragaman
jarak dasar menjadi langkah kecil dengan dampak besar terhadap keterbacaan.

Dari dua gambaran tersebut, langkah pertama yang dipilih adalah merapikan fondasi pencatatan
supaya semua keputusan punya jejak yang jelas. Pendekatan bertahap dipakai agar perubahan
dapat diuji satu per satu tanpa mengganggu bagian lain yang sudah stabil.

## Hasil Pengamatan Utama

1. **Poin 1.** Kontras teks pendukung terhadap latar terang perlu diuji ulang, terutama
untuk label berukuran kecil.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
2. **Poin 2.** Hierarki judul yang jelas mengurangi kebutuhan pengguna membaca seluruh
paragraf sebelum mengambil tindakan.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
3. **Poin 3.** Ukuran area sentuh di bawah 44 piksel menyulitkan pengguna ponsel dengan satu
tangan.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
4. **Poin 4.** Tombol aksi utama sebaiknya hanya ada satu yang dominan dalam satu kartu atau
satu bagian halaman.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.

### Penjelasan Tambahan

Tim juga memperhatikan bahwa komunikasi antar anggota lebih lancar ketika setiap keputusan
disertai alasan singkat dan contoh konkret. Dengan begitu diskusi tidak berputar pada asumsi
masing-masing.

Terkait poin pertama, pengamatan di lapangan memperlihatkan bahwa konsistensi kecil yang
dilakukan berulang jauh lebih efektif daripada perombakan besar yang jarang dilakukan. Pada
dokumen `JS-0012`, hal ini menjadi dasar penilaian.

Beberapa catatan tambahan dicatat agar dapat dibandingkan dengan hasil pada pekan
berikutnya, sehingga kita bisa menilai apakah perubahan yang dilakukan benar-benar membawa
perbaikan.

## Risiko dan Mitigasi

| Risiko | Tingkat | Langkah mitigasi |
|---|---|---|
| Regresi tampilan mobile | Sedang | Uji pada lebar layar 360 piksel dan 390 piksel sebelum rilis. |
| Perubahan gaya merusak halaman lama | Sedang | Terapkan token warna dan jarak secara bertahap per komponen. |
| Komponen tidak seragam antar halaman | Tinggi | Dokumentasikan varian tombol dan kartu dalam satu acuan bersama. |

## Jadwal Verifikasi Bertahap

| Tahap | Kegiatan pemeriksaan | Keluaran yang diharapkan |
|---|---|---|
| Penutupan | Merangkum temuan dan memperbarui petunjuk penggunaan | Dokumen acuan versi terbaru tersedia |
| Persiapan | Menyiapkan lingkungan uji dan salinan data contoh | Lingkungan uji siap tanpa mengganggu data utama |
| Pelaksanaan | Menerapkan perubahan pada satu bagian terbatas dahulu | Perubahan berjalan tanpa galat baru |
| Evaluasi | Membandingkan perilaku sebelum dan sesudah perubahan | Hasil pengamatan terdokumentasi dengan angka |

## Rencana Tindak Lanjut

- [ ] Merapikan kelas warna menjadi satu palet dasar dengan variasi terang-gelap yang
      terbatas.
- [ ] Menstandarkan tinggi tombol utama, tombol sekunder, dan tombol ikon.
- [ ] Menambahkan status fokus keyboard yang terlihat jelas pada semua elemen interaktif.
- [ ] Menyimpan contoh state kosong, state memuat, dan pesan galat sebagai referensi desain.
- [ ] Memeriksa rasio kontras teks pada badge dan label status.

## Catatan Penutup

Catatan ini disimpan sebagai rujukan supaya keputusan yang diambil tidak mudah terlupakan
ketika pekerjaan dilanjutkan beberapa hari kemudian.

Dokumen ini sengaja dibuat praktis agar bisa langsung dipakai sebagai checklist kerja tanpa
perlu penjelasan tambahan yang panjang.

Semua poin di atas masih bisa disesuaikan setelah ada masukan dari pengguna atau perubahan
prioritas pada tahap berikutnya.

Penerapan dilakukan secara bertahap dengan verifikasi kecil pada setiap langkah supaya
risiko perubahan besar dapat dihindari.
