# Modul Bulan 6 Minggu 2 — Dari `localStorage` ke Database Sungguhan

> Menemani task `M6.W2.T2` - `M6.W2.T4` di `TASKS.md`.
>
> Dari Bulan 5 sampai sekarang, SIMASET sudah punya banyak fitur nyata: role-based access
> (`admin_aset`/`admin_pinjam`/`admin_karyawan`/`staff`), limit peminjaman, dashboard khusus,
> notifikasi kondisi barang, sampai alur perbaikan aset. Tapi SEMUA data itu masih hidup di
> `localStorage` browser. Ini topik besar berikutnya: **pindah ke database sungguhan.**
>
> Beda dari topik-topik sebelumnya, minggu ini **kamu yang pilih sendiri** database/layanan apa
> yang mau dipakai. Mentor cuma kasih pemahaman dasar + kriteria buat mempertimbangkan, bukan
> jawabannya. Jangan nunggu persetujuan mentor dulu sebelum memutuskan — baca modul ini, riset,
> lalu putuskan dan jelaskan alasannya di log.

---

## 1. Kenapa `localStorage` gak cukup buat aplikasi nyata

Coba pikirkan dulu sebelum baca lanjutannya — dari pengalaman bikin SIMASET, kira-kira masalah
apa aja yang bakal muncul kalau aplikasi ini beneran dipakai banyak orang di kantor?

Beberapa masalah nyata `localStorage`:

1. **Data cuma ada di 1 browser, di 1 device.** Kalau Admin Aset input data dari laptopnya,
   Admin Peminjaman di laptop lain gak akan lihat data itu sama sekali — padahal di dunia nyata
   mereka harus kerja di data yang SAMA.
2. **Gampang hilang.** Clear cache browser, ganti device, install ulang OS — data ikut hilang.
   Gak ada backup di server.
3. **Gak ada validasi/keamanan di sisi server.** Semua logic (limit peminjaman, role check) jalan
   di kode frontend yang bisa dibuka siapa aja lewat DevTools. Siapa pun yang paham JS bisa
   mengubah `localStorage` manual dan "menipu" aplikasi.
4. **Gak bisa diakses dari luar browser.** Gak ada API buat integrasi lain (misal nanti mau bikin
   laporan otomatis, notifikasi ke WhatsApp/email, dsb).

Ini **bukan berarti kerja kamu dari Bulan 5 sia-sia** — justru karena struktur Pinia store
(`asetStore`, `peminjamanStore`, dst) sudah rapi dan actions-nya jelas, migrasi ke database nanti
jadi jauh lebih gampang: yang berubah cuma "cara data disimpan", bukan seluruh arsitektur state.

## 2. SQL vs NoSQL (versi gampang)

Dua jenis database besar yang bakal sering kamu temui:

- **SQL / Relational** (contoh: PostgreSQL, MySQL, SQLite) — data disimpan dalam **tabel** dengan
  kolom & tipe data yang tetap (mirip spreadsheet), dan antar tabel bisa saling berelasi (misal
  tabel `peminjaman` punya kolom yang merujuk ke tabel `aset` dan `karyawan`). Cocok kalau data
  kamu sangat terstruktur dan sering butuh query gabungan ("tampilkan semua peminjaman aset milik
  divisi Operasional yang belum dikembalikan").
- **NoSQL / Document** (contoh: Firestore, MongoDB) — data disimpan sebagai **dokumen** (mirip
  objek JSON) yang bisa beda-beda strukturnya antar dokumen, dikelompokkan dalam **collection**.
  Lebih fleksibel di awal, cocok kalau struktur data masih sering berubah-ubah.

Gak ada yang "lebih benar" — keduanya dipakai luas di industri. Yang penting kamu paham data
SIMASET kamu sekarang (`daftarAset`, `daftarKaryawan`, riwayat `peminjaman`) itu sebenarnya sudah
cukup terstruktur dan berelasi (peminjaman merujuk ke aset + karyawan) — jadi masuk akal di
database jenis manapun, tinggal pilih yang paling nyaman buat kamu pelajari & pakai.

## 3. Opsi realistis (buat dipertimbangkan, bukan daftar wajib)

Karena SIMASET murni frontend (belum ada backend/server kamu sendiri), opsi paling masuk akal
adalah **BaaS (Backend-as-a-Service)** — layanan yang kasih database + API siap pakai tanpa kamu
perlu bikin & hosting server sendiri dulu. Beberapa yang umum dipakai:

| Opsi | Tipe | Auth bawaan | Kurva belajar | Catatan |
|---|---|---|---|---|
| **Firebase (Firestore)** | NoSQL (document) | Ya (Firebase Auth) | Sedang — SDK JS resmi, banyak tutorial Vue | Real-time listener bawaan, free tier (Spark plan) cukup besar buat latihan |
| **Supabase** | SQL (PostgreSQL) | Ya (Supabase Auth) | Sedang — ada UI "Table Editor" mirip spreadsheet, REST + SDK JS | Open-source, kalau mau belajar SQL beneran ini pilihan bagus |
| **PocketBase** | SQL (SQLite di dalamnya) | Ya | Lebih teknis — butuh jalankan 1 binary server (bisa lokal dulu buat belajar) | Ringan, realtime, tapi kamu yang urus hosting-nya sendiri nanti |
| **json-server / lowdb (lokal)** | Mock/JSON file | Tidak | Paling gampang | **Bukan database produksi sungguhan** — cuma cocok buat latihan super awal/prototipe, bukan tujuan akhir migrasi ini |

Silakan cari juga opsi lain kalau kamu nemu yang lebih cocok — tabel di atas bukan daftar
tertutup. Yang penting hasil akhirnya **database sungguhan** yang datanya persist di server, bisa
diakses lewat API/SDK dari kode Vue kamu, bukan sekadar file lokal.

## 4. Kriteria buat bandingin (pakai ini waktu riset)

Waktu baca dokumentasi tiap opsi, coba jawab pertanyaan ini buat masing-masing:

- Seberapa gampang setup-nya dari nol sampai bisa baca/tulis 1 data dari Vue? (jam? menit?)
- Apakah ada SDK/library resmi buat JS/Vue, atau cuma REST API mentah?
- Gimana cara dia handle struktur data SIMASET (aset, karyawan, peminjaman yang saling berelasi)?
- Apakah ada auth bawaan yang bisa gantiin sistem role (`admin_aset`, dst) yang sekarang masih
  disimulasikan di frontend? (gak perlu dipakai sekarang, tapi penting buat dipikirkan ke depan)
- Free tier-nya cukup buat latihan tanpa risiko kena biaya tak terduga?

## 5. Task breakdown

### `M6.W2.T2` — Baca modul ini sampai paham

Gak perlu nulis apa-apa khusus di log buat task ini kecuali ringkasan singkat kamu paham poin
mana yang paling penting (boleh digabung di entry `M6.W2.T3`).

### `M6.W2.T3` — Riset & bandingkan minimal 2-3 opsi

Pilih minimal 2-3 opsi (boleh dari tabel di atas, boleh juga opsi lain hasil riset kamu sendiri),
baca dokumentasi resminya masing-masing, lalu tulis perbandingan di log (boleh pakai tabel
markdown kayak di atas, atau bullet list rapi) — isi minimal: tipe (SQL/NoSQL), auth bawaan,
kemudahan setup, dan kecocokan sama kebutuhan SIMASET.

**Contoh entry log (format saja, isi riset beneran punya kamu):**
```markdown
### Task: M6.W2.T3
- **Status:** done
- **Capaian:** riset & perbandingan 3 opsi database: [isi perbandingan]
- **Kesulitan:** [jujur aja]
```

### `M6.W2.T4` — `[Wajib Refleksi]` Putuskan database yang akan dipakai

Berdasarkan riset `T3`, **putuskan sendiri** 1 opsi yang akan dipakai buat migrasi SIMASET.
Tulis di log: opsi yang dipilih + **alasan konkret** kenapa itu yang paling cocok (bukan cuma
"karena paling gampang", tapi kaitkan ke kebutuhan SIMASET yang sudah kamu list di `T3`).

Ini keputusan kamu — gak perlu japri mentor minta approval dulu sebelum nulis ini di log. Kalau
belakangan ternyata pilihannya kurang cocok pas mulai implementasi, itu wajar dan bisa diganti,
yang penting alasan awal kamu jelas supaya bisa dievaluasi bareng nanti.

### Setelah ini

Setup teknis awal (bikin project/account di layanan pilihan kamu, koneksi dasar dari Vue, migrasi
1 fitur kecil dulu sebagai pilot) akan jadi scope breakdown minggu berikutnya — gak perlu dikejar
minggu ini.
