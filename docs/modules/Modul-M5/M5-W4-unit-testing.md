# Modul Bulan 5 Minggu 4 — Pengenalan Unit Testing (Vitest)

> Menemani task `M5.W4.T2` di `TASKS.md`.
>
> Sepanjang Bulan 3-5 kamu sudah menulis cukup banyak logic penting (Pinia store, composable,
> validasi form) — tapi SEMUA pengujian sejauh ini dilakukan MANUAL lewat browser (klik-klik,
> lihat hasilnya). Minggu ini kamu belajar **unit testing**: cara menguji logic secara OTOMATIS
> lewat kode, supaya begitu ada perubahan di masa depan, kamu bisa langsung tahu kalau ada yang
> rusak TANPA harus klik ulang semuanya satu-satu.

---

## 1. Kenapa unit testing penting (bukan cuma formalitas)

Ingat kuis evaluasi `M5.W3` soal 3: "bayangkan kamu lupa panggil `simpanKeStorage()` di 1 action
baru — apa yang terjadi?" Itu adalah PERSIS jenis bug yang gampang lolos dari review manual
(kelihatan jalan normal di browser dalam 1 sesi, tapi hilang pas refresh) tapi akan LANGSUNG
ketahuan kalau ada 1 unit test kecil yang mengecek "setelah action dipanggil, data di localStorage
HARUS berubah".

Unit test bukan pengganti testing manual (kamu tetap perlu cek UI/UX seperti biasa), tapi
melengkapi — terutama untuk LOGIC BISNIS yang tidak ada hubungannya dengan tampilan (perhitungan,
validasi, perubahan state).

## 2. Setup Vitest

### `M5.W4.T2.1` — Pasang Vitest di project SIMASET

```bash
npm install -D vitest
```

Tambahkan script di `package.json`:
```json
"scripts": {
  "test": "vitest run",
  "test:watch": "vitest"
}
```

Buat 1 file test percobaan dulu (`src/stores/__tests__/contoh.test.js`) buat mastiin Vitest jalan:
```js
import { describe, it, expect } from 'vitest'

describe('contoh', () => {
  it('1 + 1 = 2', () => {
    expect(1 + 1).toBe(2)
  })
})
```
Jalankan `npm run test` — pastikan test itu PASS sebelum lanjut ke test sungguhan.

**Contoh entry log (format saja):**
```markdown
### Task: M5.W4.T2.1
- **Status:** done
- **Capaian:** [ceritakan setup Vitest, screenshot/output test contoh yang pass]
- **Kesulitan:** [jujur aja]
```

### `M5.W4.T2.2` — Tulis unit test untuk `asetStore.js`

Pinia store bisa ditest langsung tanpa component — buat file `src/stores/__tests__/asetStore.test.js`.
Setup dasar untuk Pinia di test (karena butuh instance Pinia aktif):

```js
import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach } from 'vitest'
import { useAsetStore } from '../asetStore'

beforeEach(() => {
  setActivePinia(createPinia())
  localStorage.clear() // reset supaya tiap test mulai dari kondisi bersih
})
```

Tulis MINIMAL 4 test case (silakan tambah lebih kalau mau), pikirkan dulu sebelum lihat contoh:
1. `buatIdOtomatis()` menghasilkan ID yang benar setelah ada beberapa aset (misal aset terakhir
   `AST-006`, harusnya hasil berikutnya `AST-007`).
2. `tambahAset()` menambah 1 aset baru ke `daftarAset`, DAN hasilnya tersimpan ke `localStorage`
   (cek `localStorage.getItem('simaset_aset')` setelah dipanggil).
3. `hapusAset()` benar-benar menghapus aset dengan ID yang dimaksud, dan TIDAK menghapus aset lain.
4. `jumlahTersedia`/`jumlahDipinjam`/`jumlahPerbaikan` (computed) menghitung dengan benar sesuai
   data yang ada.

**Contoh entry log (format saja):**
```markdown
### Task: M5.W4.T2.2
- **Status:** done
- **Capaian:** [daftar test case yang ditulis + hasil run (berapa pass)]
- **Kesulitan:** [jujur aja]
```

### `M5.W4.T2.3` — [Wajib Refleksi — PENTING] Buktikan test-mu BENAR-BENAR berguna

Ambil SALAH SATU test yang kamu tulis di `T2.2` yang kamu anggap paling penting. **Sengaja RUSAK**
dulu kode aslinya (contoh: di `tambahAset()`, hapus baris `simpanKeStorage()` — PERSIS skenario
kuis minggu lalu) — lalu jalankan test lagi.

**Isi log dengan menjawab (kata sendiri):**
1. Apakah test-mu GAGAL (merah) setelah kode dirusak? Kalau TIDAK gagal, berarti ada yang kurang di
   test-mu — perbaiki dulu sampai test itu benar-benar mendeteksi kerusakannya.
2. Kembalikan kode ke semula (jangan lupa!) dan pastikan test PASS lagi.
3. Jelaskan dengan kata sendiri: kenapa langkah "sengaja merusak kode lalu cek apakah test gagal"
   ini penting — apa risikonya kalau test ditulis tapi tidak pernah dibuktikan BISA mendeteksi bug
   (istilahnya: test yang "selalu hijau" tidak selalu berarti kodenya benar)?

**Contoh entry log (format saja):**
```markdown
### Task: M5.W4.T2.3
- **Status:** done
- **Capaian:** [ceritakan test mana yang dicoba, hasil sebelum/sesudah kode dirusak]
- **Kesulitan:** [jujur aja]
```

### `M5.W4.T2.4` — Tulis 1 unit test untuk `peminjamanStore.js`

Pilih 1 fungsi yang menurutmu PALING berisiko kalau salah (misal `catatPeminjaman` atau
`kembalikanAset` — ingat alur sinkronisasi status aset yang kamu bangun di `M5.W3.T4`). Tulis
MINIMAL 1 test yang membuktikan fungsi itu benar-benar mengubah status aset terkait di
`asetStore` (bukan cuma mengubah data di `peminjamanStore` sendiri) — ini test LINTAS STORE,
sedikit lebih rumit dari `T2.2`.

**Contoh entry log (format saja):**
```markdown
### Task: M5.W4.T2.4
- **Status:** done
- **Capaian:** [ceritakan test yang ditulis, kenapa pilih fungsi itu, hasil run]
- **Kesulitan:** [jujur aja]
```

---

## Referensi tambahan (opsional)

- Vitest — Getting Started: https://vitest.dev/guide/
- Testing Pinia stores (official guide): https://pinia.vuejs.org/cookbook/testing.html
