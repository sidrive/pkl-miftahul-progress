# Modul Bulan 5 Minggu 3 — Fitur Inti: Auth/RBAC, Data Karyawan, Modul Aset & Peminjaman

> Menemani task `M5.W3.*` di `TASKS.md`, satu bagian per ID — isi `DAILY_LOG.md` setiap satu
> bagian selesai.
>
> Baca [`docs/PANDUAN_BELAJAR_DAN_AI.md`](../PANDUAN_BELAJAR_DAN_AI.md) — **Standar Kualitas
> Project Mandiri (termasuk Polish Pass wajib) diterapkan PENUH ke fitur sungguhan pertama kali
> minggu ini.**
>
> ## ⚠️ Catatan jadwal (kejadian ketiga, tolong diperhatikan)
>
> Senin (30 November) sudah kamu kerjakan duluan sebelum breakdown resmi ada, dengan ID placeholder
> `M5.W4` (salah — seharusnya `M5.W3`, ini kejadian KETIGA pola yang sama). **Perbaiki ID di entry
> `DAILY_LOG.md` tanggal 30 November** jadi `M5.W3.T1`/`M5.W3.T2` (pisahkan jadi 2 entry sesuai
> breakdown ini kalau isinya mencakup keduanya). Mulai minggu depan, **tunggu breakdown resmi dari
> mentor dulu di awal minggu** sebelum mulai kerja — supaya ID selalu benar sejak awal, bukan
> dikoreksi belakangan.
>
> ## Kenapa scope minggu ini membesar
>
> Di evaluasi `M5.W2.T4` (27 November), mentor minta tambahan modul yang tidak ada di requirement
> awal `M5.W1.T1.1`: Login + role-based access 3 tingkat (`superadmin`/`admin`/`staff`), modul Data
> Karyawan, dan perbaikan alur status pengembalian aset. Ini NORMAL di kerja nyata — requirement
> awal jarang final 100%, sering berkembang setelah demo/review. "Fitur inti #1" di roadmap asli
> sekarang berarti Autentikasi+RBAC+Data Karyawan, "fitur inti #2" berarti Modul Aset+Peminjaman.

---

## 1. Fitur Inti #1: Autentikasi, RBAC 3-Tier & Data Karyawan

### `M5.W3.T1` — Login + RBAC 3-tier

Sebagian sudah kamu kerjakan Senin — pastikan lengkap:
- `LoginView.vue` pakai `DsCard`/`DsInput`/`DsButton`, login via email ATAU kode karyawan.
- `AppLayout.vue` menampilkan profil & jabatan user aktif (dari `localStorage`) + tombol logout.
- Route guard (`router/index.js`) mendukung 3 tingkat role:
  - `superadmin` — akses SEMUA halaman.
  - `admin` — akses terbatas (misal tidak bisa hapus data karyawan, atau sesuai keputusanmu —
    JELASKAN batasannya di log).
  - `staff` — paling terbatas (cuma bisa lihat aset, ajukan peminjaman — sesuai requirement awal).

**Contoh entry log (format saja):**
```markdown
### Task: M5.W3.T1
- **Status:** done
- **Capaian:** [ceritakan implementasi login + RBAC 3-tier, batasan tiap role]
- **Kesulitan:** [jujur aja]
```

### `M5.W3.T2` — Modul Data Karyawan

Sebagian sudah kamu kerjakan Senin — pastikan lengkap:
- `DataKaryawanView.vue` — daftar karyawan (nama, kode, divisi, alamat).
- Modal tambah/edit karyawan pakai component `Ds*` (ingat jebakan `M4.W3.T2.3` — modal yang
  dipakai ulang untuk tambah DAN edit harus reset state dengan benar).
- Filter berdasarkan divisi.
- Fitur reset password default.
- Akses halaman ini dibatasi role sesuai RBAC `T1`.

**Contoh entry log (format saja):**
```markdown
### Task: M5.W3.T2
- **Status:** done
- **Capaian:** [ceritakan fitur Data Karyawan yang dibuat]
- **Kesulitan:** [jujur aja]
```

### `M5.W3.T2.1` — [Wajib Refleksi — PENTING] Polish Pass untuk `T1`+`T2`

**Ini pertama kali Standar Kualitas Project Mandiri diterapkan PENUH ke kode sungguhan.** Baca
ulang checklist lengkapnya di [`docs/PANDUAN_BELAJAR_DAN_AI.md`](../PANDUAN_BELAJAR_DAN_AI.md)
sebelum mulai. Cek & PERBAIKI satu per satu (jangan cuma dicek, kalau ada yang kurang, perbaiki):

1. **Edge case:**
   - Submit form login dengan email/password KOSONG — apa yang terjadi?
   - Masukkan kode karyawan yang SALAH/tidak ada — pesan error-nya jelas?
   - Filter divisi yang tidak punya karyawan — tampilannya apa?
2. **3 state (loading/empty/error):** operasi data karyawan (fetch list, submit form) harus punya
   loading yang BERARTI (bukan `setTimeout` kosong tanpa indikator visual), empty state yang
   informatif (ingat `C3` di kuis `M5.W1.T4`), dan error state yang jelas.
3. **Responsive:** buka halaman Login dan Data Karyawan di lebar ~400px — ada yang kepotong/rusak?
4. **Checklist UI/UX:** hierarki visual (tombol submit vs batal), konsistensi (warna/spacing sama
   dengan halaman lain), feedback interaksi (klik tombol ada respons visual), affordance, form
   usability (label jelas, pesan error spesifik), aksesibilitas dasar (kontras, label terhubung).

**Isi log dengan APA yang kamu TEMUKAN & PERBAIKI** (bukan cuma "sudah dicek semua, aman") — kalau
memang tidak ketemu masalah di 1 poin, tulis jujur, tapi tunjukkan kamu benar-benar mengecek
(ceritakan caranya), bukan asumsi.

**Contoh entry log (format saja):**
```markdown
### Task: M5.W3.T2.1
- **Status:** done
- **Capaian:** [daftar temuan & perbaikan dari 4 poin checklist di atas]
- **Kesulitan:** [jujur aja]
```

---

## 2. Fitur Inti #2: Modul Aset & Alur Peminjaman/Pengembalian

### `M5.W3.T3` — Modul Aset terhubung Pinia beneran

Ganti skeleton kosong dari `M5.W2.T2.1` jadi fitur nyata, pakai Pinia store (ingat `M4.W1`):
- `DashboardView.vue` — ringkasan statistik (jumlah aset per status) dari Pinia store.
- `DaftarAsetView.vue` — list+filter+search dari store (bukan hardcode lagi).
- `DetailAsetView.vue` — info lengkap 1 aset.
- `FormAsetView.vue` — tambah/edit, **1 component di-reuse untuk kedua mode** (ingat jebakan
  `M4.W3.T2.3` — state tidak boleh nyangkut antara mode tambah dan edit).

**Contoh entry log (format saja):**
```markdown
### Task: M5.W3.T3
- **Status:** done
- **Capaian:** [ceritakan modul aset yang dibuat, struktur Pinia store-nya]
- **Kesulitan:** [jujur aja]
```

### `M5.W3.T4` — Alur Peminjaman & Pengembalian + perbaikan status

Sesuai feedback evaluasi `M5.W2.T4` poin 4 ("status dikembalikan/detail — perbaiki tampilan dan
sistemnya"):
- Tombol "Pinjam" di `DetailAsetView` — nonaktif kalau status bukan `Tersedia` (aturan bisnis
  `M5.W1.T1.1`).
- Alur tandai "Dikembalikan" — boleh lewat modal/popup ATAU halaman detail langsung, BEBAS sesuai
  keputusanmu — tapi JELASKAN alasan pilihanmu di log (kenapa itu lebih baik dari alternatifnya).
- `RiwayatPeminjamanView.vue` — terisi data transaksi nyata dari Pinia store (bukan skeleton lagi).

**Contoh entry log (format saja):**
```markdown
### Task: M5.W3.T4
- **Status:** done
- **Capaian:** [ceritakan alur peminjaman/pengembalian, alasan pilihan desainnya]
- **Kesulitan:** [jujur aja]
```

### `M5.W3.T4.1` — [Wajib Refleksi] Polish Pass untuk `T3`+`T4`

Sama seperti `T2.1`, checklist penuh — tapi kali ini ada 1 edge case KHUSUS yang WAJIB dicoba:

**Coba akses dari UI langsung (bukan baca kode):** buka aset yang statusnya BUKAN `Tersedia`,
coba klik tombol "Pinjam" — apakah BENAR-BENAR tercegah (bukan cuma kelihatan disabled tapi
ternyata masih bisa diklik lewat cara lain, atau logic di baliknya tidak benar-benar mengecek)?

Cek juga edge case lain: form tambah aset kosong/invalid, 3 state di operasi aset/peminjaman, dan
checklist UI/UX seperti biasa.

**Contoh entry log (format saja):**
```markdown
### Task: M5.W3.T4.1
- **Status:** done
- **Capaian:** [daftar temuan & perbaikan, termasuk hasil uji tombol Pinjam yang disabled]
- **Kesulitan:** [jujur aja]
```

---

## 3. Evaluasi (`M5.W3.T5`) — satu-satunya sesi bareng mentor minggu ini

Siapkan untuk mentor, demo ALUR END-TO-END:
1. Login sebagai tiap role (`superadmin`/`admin`/`staff`) — tunjukkan akses dibatasi sesuai RBAC.
2. Kelola data karyawan (tambah/edit/filter/reset password).
3. Kelola aset (tambah/edit/lihat detail/dashboard).
4. Pinjam aset → tandai dikembalikan → cek muncul di riwayat.

**Mentor terapkan standar kualitas penuh** — coba edge case yang BELUM disebut di modul ini (di
luar dugaan), cek responsive, cek konsistensi lintas SEMUA halaman (termasuk yang baru). **Mentor
minta minimal 1 revisi nyata** sebelum PR di-approve. **Retrospektif wajib.**

Setelah demo, isi entry log terakhir untuk minggu ini:
```markdown
### Task: M5.W3.T5
- **Status:** done
- **Capaian:** [ceritakan demo end-to-end, hasil revisi yang diminta mentor]
- **Kesulitan:** [jujur aja]
```

---

## Referensi tambahan (opsional)

- Vue Router — Navigation Guards & role-based access (lanjutan dari `M5.W2.T3.2`): https://router.vuejs.org/guide/advanced/navigation-guards.html
- Pinia — Core Concepts (recap `M4.W1`): https://pinia.vuejs.org/core-concepts/
