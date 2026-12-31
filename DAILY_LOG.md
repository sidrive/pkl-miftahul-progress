# Daily Log

> **Cara pakai:** setiap hari kerja, tambahkan laporan di **paling bawah** file ini (append, jangan edit entry lama), lalu commit & push.
>
> Struktur: 1 heading tanggal (`## YYYY-MM-DD`), di bawahnya boleh ada 1 atau lebih blok task (kalau hari itu mengerjakan beberapa task). Setiap blok task **wajib** dibungkus `<!-- ENTRY START -->` ... `<!-- ENTRY END -->` — dipakai script otomatis untuk membaca log ini, jangan dihapus.
>
> Field `Task` **harus** memakai ID yang sama seperti di `TASKS.md` (contoh: `M1.W1.T1`). Field `Status` hanya boleh salah satu dari: `in-progress`, `done`, `blocked`.
>
> Format commit message yang disarankan: `log: 2026-07-13 - M1.W1.T1 done`

---

# Bulan 1

## 2026-07-13 // bulan 1 - minggu 1

<!-- ENTRY START -->

### Task: M1.W1.T1

- **Status:** done
- **Capaian:** Udah buat akun github dan aktifin fitur Two-Factor autentifcation (2FA).
- **Kesulitan:** Tidak ada opsi nomor indonesia di GitHub, tapi pakai aplikasi dari google jadi nya bisa.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T2.1

- **Status:** done
- **Capaian:** Sudah ada VS code dan sync sama github
- **Kesulitan:** tidak ada kendala yang terlalu berat.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T2.2

- **Status:** done
- **Capaian:** Sudah Install extensi ekstensi ESLint, Prettier, GitLens.
- **Kesulitan:** paling internet yang lelet.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T2.3

- **Status:** done
- **Capaian:** Saat pencet CTRL+S kode langsung rapi.
- **Kesulitan:** Agak bingung awal awal, cuma mencoba memahamin dan lumayan paham, jadi sekarang saat klik CTRL+S kode langsung rapi.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T3.1

- **Status:** Done
- **Capaian:** Sudah saya coba kerjain, kelihatan nya gampang, mungkin perlu latihan terus walau agak ribet
- **Kesulitan:** awal awal bingung, sekarang udah paham apa maksud dari path absolut dan relatif.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T3.2

- **Status:** Done
- **Capaian:** Beberapa gampang dilakukan, cuma konsep dasar agak susah di pahami, tapi saya tau maksudnya untuk melihat sedang di folder apa, isi folder dan sebagainya.
- **Kesulitan:** awal awal bingung ini apa, setelah saya pahamin saya jadi ngerti
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T3.3

- **Status:** Done
- **Capaian:** Saya berhasil saya lakukan, ada sediki eror tapi bisa dilakukan walau di bantu AI.
- **Kesulitan:** Agak susah dipahami karna pakai terminal, dibantu AI juga, tapi paham juga apa fungsi.
<!-- ENTRY END -->

---

## 2026-07-14

<!-- ENTRY START -->

### Task: M1.W1.T3.4

- **Status:** done
- **Capaian:** bisa membuat & merapikan struktur folder walau dibantu.
- **Kesulitan:** So far aman lah untuk ini, paling butuh penjelasan lebih detail aja.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T4.1

- **Status:** done
- **Capaian:** sudah install nvm lts versi 24.18.0.
- **Kesulitan:** sejauh ini install nya aman aja
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T4.2

- **Status:** done
- Berhasil melakukan verifikasi instalasi Node.js dan npm menggunakan perintah `node -v` dan `npm -v` setelah merestart terminal VS Code.
- **Kesulitan:** Sempat terkena eror command not recognized karena terminal VS Code lama belum membaca PATH baru, tetapi aman setelah VS Code dibuka ulang.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T4.3

- **Status:** done
- **Capaian:** Berhasil membuat dan menjalankan file `hello.js` menggunakan perintah node, menginisialisasi `package.json` melalui `npm init -y`, serta sukses memasang package eksternal via `npm install chalk`.
- **Kesulitan:** Sempat terhambat script execution policy Windows saat running npm init, namun sukses diatasi dengan mengubah policy via terminal.
<!-- ENTRY END -->

---

## 2026-07-15

<!-- ENTRY START -->

### Task: M1.W1.T4.3

- **Status:** done
- **Capaian:** Udah coba dan bisa jalanin ulang `npm init -y` untuk konfigurasi awal project. habis itu saya udah pasang package `chalk` via `npm install chalk` langsung dalam folder tujuan (`submissions/M1-W1/T4.3-node-npm/`).
- **Kesulitan:** Sempat terhambat kendala hak akses Script Execution Policy Windows di terminal baru, tapi dah berhasil selesaiin dengan mengubah policy via command scope process, jadi ada eror dikit tadi, cuma udah done.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T4.4

- **Status:** done
- **Capaian:** hmm saya sedikit udah paham konsepnya pake analogi Lego. file `package.json` kita anggap kertas instruksi atau urutan balok lego yang kita pakai, jadi wajib di-push ke Git biar orang lain tahu cara rakitnya. kalo folder `node_modules` itu harusnya kardus berisi balok plastik aslinya, jadi haram di-push biar gak bikin penuh repo yang saya pahamin. orang lain kalo mau rakit tinggal ketik `npm install`, nanti komputer otomatis ngambil balok sendiri dari internet sesuai kertas instruksi `package.json` tadi itu. folder berat ini keknya udah otomatis dikunci sama file `.gitignore` biar gak ikut ter-push.
- **Kesulitan:** ada eror sama kena mental dikit karna gak paham istilah robot codingan di awal, tapi setelah dijelaskan pakai analogi balok Lego baru paham dikit dikit maksudnya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T2.4

- **Status:** done
- **Capaian:** Yang saya lihat dan pahami ya, yang jelas Prettier itu biar kodingan jadi rapi yak contoh nya kalo huruf nya space terlalu jauh di rapikan, baris kode nya di rapihin biar ga mencong2. nah kalo ESLint yang saya tengok kayanya cari eror gitu, jadi kalo ada eror atau bug di logika kode lah, dia perbaiki/nyari, ya contoh nya nanti dia kek ngasih tau kalo ada cacat logika missal saya salah nulis rumus tanda `=` cuma satu di dalam baris `if` yang harusnya ditulis `===`.
- **Kesulitan:** Pertama nyoba bikin file baru baru minta la AI buatin kode, baru saya klik lah CTRL + S nah kode yang awalnya berantakan jadi rapi, nah untuk ESLint ini kurang keliatan ya tampilan nya, sedikit kurang paham juga cuma yang jelas ngasih tau cacat logika.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T3.5

- **Status:** done
- **Capaian:** saya udah mempraktikkan langsung tadi skenario terminal dari modul di folder submissions/M1-W1/tugas_T3.5 sesuai dengan modul, saya membuat folder_a, folder_b, dan folder_c. dan ini hasil nya:
  1. pas posisi di folder_c saya ketik command cd ../.. dan hasilnya terbukti jalur terminal saya langsung mundur dua tingkat keluar terlempar ke folder_a. sesuai prediksi saya.
  2. pas posisi di folder_b saya ketik command "ls", alamat yang ada di terminal itu folder_c karna cuma folder itu yang ada di dalam folder_b.
  3. tadi ada eror dikit pas awal karna typo ngetik cd folder a pakai spasi harusnya sesuai yang saya buat pakai tanda underscore "\_", tapi langsung paham jalurnya harus ditulis sesuai nama folder_a.
- **Kesulitan:** awalnya bingung sama maksud ramalan dan prediksi di modul, baru saya tanya AI maksud nya apa baru saya langsung bikin folder_a, \_b, \_c baru kelihatan jelas logikanya pas berpindah-pindah jalur.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T3.6

- **Status:** done
- **Capaian:** 1. bedanya gini kalo path absolut itu harus Panjang dia alamat nya (contoh cd C:\Users\spotg\Desktop\latihan*kuis\foto) jadi kalo kita berada di folder mana aja gampang pindah nya. nah sedangkan path relative itu pendek/singkat jadi kalo kita di folder latihan_kuis kita tinggal ketik "cd foto" untuk melihat isi folder latian_kuis. 2. CD [Koreksi setelah cek modul: Di Windows PowerShell bisa pakai `Get-Location` atau command universal `pwd` (print working directory)]\*. 3. "rm nama-file" itu arti kode "rm" itu remove atau menghapus jadi menghapus 1 file, nah sedangkan "rm -r nama-folder" fungsi nya itu menghapus folder serta isi isi nya, jadi kalo hapus folder tanpa "-r" windows akan nanya (praktek dikit tadi). 4. menurut saya kayanya ga bisa di kembalikan, setau saya ya system Recycle Bin itu dia ganti alamat nya sementara baru benar benar di hapus 5. kalo "ls" melihat isi folder tanpa harus masuk ke foldernya, nah kalo "ls -la" kurang tau. [Koreksi setelah tanya AI: ls biasa cuma nampilin nama file standar. Kalau `ls -la` itu buat ngebongkar file rahasia/gaib yang tersembunyi pakai tanda titik (seperti `.gitignore`) lengkap beserta tabel detail ukuran file dan tanggal modifikasinya]*.
- **Kesulitan:** Bingung dikit untuk soal no 5 tadi, cuma setelah di koreksi jadi paham
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W1.T3.7

- **Status:** done
- **Capaian:** sudah mengirim video dan voice note teach-back ke mentor (WA).
- **Kesulitan:** tidak ada kesulitan menjelaskan dan membuat video, paling agak slow resp mentor-nya — nunggu konfirmasi/feedback mentor dulu sebelum ditandai done.
<!-- ENTRY END -->

---

## 2026-07-16

<!-- ENTRY START -->

### Task: M1.W1.T5

- **Status:** done
- **Capaian:** saya menyelesaikan dan mengembangkan aplikasi CLI "Monitoring Tugas PKL" menjadi lebih interaktif. kode berhasil dipecah menjadi 2 file (index.js dan data.js) dengan folder submissions yang dibuat murni lewat terminal VS Code. di sini saya mengimplementasikan 2 package npm: "chalk" untuk pewarnaan teks terminal dan "cli-table3" untuk pencetakan tabel otomatis. selain itu, saya berinisiatif menambahkan fitur navigasi perintah di bagian paling atas tabel, fitur tambah data langsung dari argumen terminal (`node index.js tambah "Nama Tugas"`), serta fitur update status tugas (`node index.js status [ID] done/progress`). file README.md juga sudah diperbarui lengkap dengan instruksi menu baru tersebut.
- **Kesulitan:** awal awal saya tidak mengerti ya, baca modul kaya berbelit belit gitu, nah baru saya minta bantu AI untuk pengerjaan nya dan masih belum paham, baru setelah itu saya istirahat bentar dengerin music, buka youtube cari hiburan baru siap itu saya coba pahamin dan apa? yup belum paham juga wkwkwk, nah habis itu saya coba la kerjain di folder lain gitu, saya minta bantu AI juga ya kan, AI juga yang ngasih kode nya, saya kerjan lewat terminal di VS Code nya dan mengisi kode nya di VS Code nya juga, nah habis itu saya ikutin step step dari ai, mulai dari bikin folder baru siap itu pakai folder itu di terminal, habis itu buat beberapa file yang di perluka (index.js, data.js, package.json), nah setelah itu saya copy kodingan dari AI baru paste ke masing masing file sesuai kodingan. habis itu kan kalo install "npm" bakal ke blok, baru saya pakai "Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass" baru intall npm chalk nya, baru isi file nya, baru di terminal ketik "node index.js" udah deh bos. ya jujur aja walau di bantu AI cuma sekarang udah paham lah maksudnya apa dan gimana gimana nya.
<!-- ENTRY END -->

---

## 2026-07-17

<!-- ENTRY START -->

### Task: M1.W1.T6

- **Status:** done
- **Capaian:** Demo ke mentor sudah selesai, semua tools jalan normal, CLI tool berhasil didemo, pertanyaan variasi mentor terjawab.
- **Kesulitan:** sebelum meeting / evaluasi dengan mentor saya sudah persiapan, memahami apa yang saya kerjakan, mencoba beberapa perintah 'node.js", paham navigasi command line di terminal, tetapi waktu meeting semuanya agak lupa karna grogi, sedikit paham dengan kode yang di kerjakan tapi beneran lupa waktu meeting, mungkin masih tegang waktu meeting jadi semua nya blank, bagian yang berhubungan dengan java script saya kurang paham karna belum coba java script dan belum mempelajari, mungkin segini aja dulu.
<!-- ENTRY END -->

---

## 2026-07-20 // minggu 2

<!-- ENTRY START -->

### Task: M1.W2.T1.1

- **Status:** done
- **Capaian:** Berhasil memverifikasi pemasangan Git lewat terminal dan cek versi (`git --version`). Sudah konfigurasi identitas global untuk `user.name` dan `user.email`. Sekarang setiap commit sudah resmi tercatat atas nama saya sendiri serta sukses melakukan konfigurasi identitas global untuk user.name menjadi "M-AL-GAZI-H" dan user.email agar histori commit tercatat akurat.
- **Kesulitan:** Tidak ada.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T1.2

- **Status:** done
- **Capaian:** Berhasil membuat folder latihan `bulan1-minggu2`, menginisialisasi repository Git baru (`git init`), dan mempraktikkan / mencoba siklus dasar Git. Sukses membuat 3 commit terpisah dengan riwayat pesan yang jelas dan memverifikasinya melalui `git log`.
- **Kesulitan:** Sempat ada kendala perizinan Windows (`Access Denied`) awalnya, saat mencoba me-rename folder via terminal karena folder sedang dikunci oleh VS Code, namun berhasil diselesaikan dengan menutup VS Code terlebih dahulu dan mengubah namanya secara manual lewat File Explorer.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T1.3

- **Status:** done
- **Capaian:** Berhasil mempraktikkan konfigurasi `.gitignore` untuk menyembunyikan file `test.log` dan folder `data-rahasia/` agar tidak ikut ter-track oleh Git. File aturan `.gitignore` juga sudah berhasil di-commit dengan aman.
- **Kesulitan:** Sempat mengalami masalah di mana `.gitignore` tidak bekerja (file rahasia tetap muncul warna merah saat `git status`). Setelah dianalisis dan di perbaiki, ternyata perintah `echo` di Windows PowerShell otomatis membuat file dengan format encoding `UTF-16 LE` sehingga tidak terbaca oleh Git. Masalah selesai setelah format encoding diubah manual lewat VS Code menjadi `UTF-8`.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T1.4

- **Status:** done
- **Capaian:** Stagging area itu layak nya keranjang belanja atau meja tugas gitu, kita memilih file yang mau kita simpan atau tidak, staging area itu berguna supaya kita bisa memilih file mana yang udah siap disimpan. misalnya saya mengubah a.txt dan b.txt, tapi b.txt masih belum selesai. jadi saya cukup "git add a.txt" lalu git commit, sehingga yang tersimpan hanya a.txt. Menurut saya ini berguna supaya commit tidak berantakan dan file yang belum selesai tidak ikut masuk. dan kenapa Git punya tahap `add` sebelum `commit` (bukan langsung commit semua perubahan), menurut saya, Git memakai add sebelum commit supaya kita bisa memilih perubahan mana yang sudah siap disimpan. Jadi tidak semua perubahan langsung ikut ke commit. Kalau ada file yang masih belum selesai atau masih ada kesalahan, file itu bisa dibiarkan dulu dan baru di-commit nanti kalau sudah selesai.
- **Kesulitan:** --
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T1.5

- **Status:** done
- **Capaian:**

1. Apa fungsi `git status`?
   = fungsi git status itu seperti melihat daftar tugas atau mengecek isi keranjang belanja sebelum bayar.

2. Apa beda `git add <file>` dengan `git add .`?
   = kalo "git add <file>" itu cuma menambahkan file yang kita pilih aja (1 file aja / yang dipilih), sedangkan "git add ." itu menambahkan semua jenis file yang ada di folder.

3. Setelah `git commit`, apakah perubahan itu otomatis sudah ada di GitHub? Kenapa?
   = belum soalnya kalo "git commit" itu baru ke save di file local (pada pc kita doank), kalo mau ada di GitHub harus di git push dulu biar dia ke update/upload ke GitHub nya

4. Apa fungsi `git log`?
   = fungsi nya adalah melihat semua commit yang sudah kita buat, kita bisa mengetahui kapan commit dibuat, siapa yang membuatnya, dan pesan commit yang ditulis.

5. Kalau kamu lupa isi `.gitignore` dan sebuah file besar/sensitif terlanjur ter-commit, apa akibatnya (ingat pengalaman `node_modules` Minggu 1)?
   = kurang tau, tapi menurut pendapat saya akibat nya mungkin fatal kali ya, bisa bikin file jadi berat.
   (koreksi = Akibatnya fatal banget, repo lu bakal bengkak dan data rahasia lu bisa bocor.
   Bikin Berat & Lemot: File sampah yang gede (kayak folder node_modules waktu di Minggu 1) bakal ikut kefoto masuk ke Git. Efeknya, pas lu mau upload (git push) atau download (git pull) kodingan ke GitHub, prosesnya bakal lama banget dan ngabisin kuota internet karena filenya kegedean.
   Bahaya Diintip Orang: Kalau file rahasia (kayak password database atau token API) terlanjur masuk commit dan lu push ke GitHub publik, data itu bisa dilihat dan disalahgunakan sama orang lain di internet.)

- **Kesulitan:** --
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T2.1

- **Status:** done
- **Capaian:** jadi git diff itu perintah untuk melihat perubahan pada file yang belum di-git add. misalnya saya punya file catatan.txt, lalu saya menambahkan tulisan di dalamnya. setelah itu saya menjalankan git diff, maka Git akan menampilkan perubahan apa saja yang sudah saya buat tetapi belum masuk ke staging area (git add). Nah, kalau file tersebut sudah saya git add, maka perubahan itu tidak akan muncul lagi saat menjalankan git diff. Untuk melihat perubahan yang sudah di-git add tetapi belum di-commit, kita harus menggunakan perintah git diff --staged.
- **Kesulitan:** harus rubah encoding ke UTF-8
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T2.2

- **Status:** done
- **Capaian:** jadi perintah git restore (nama file) itu perintah untuk membatalkan gitu, jadi missal kita ada sebua file, misalnya catatan.txt, saya ga sengaja menghapus beberapa paragraph di dalam file nya, maka saya pakai perintah git restore biar dia Kembali lagi
- **Kesulitan:** Gak ada, lancar jaya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T2.3

- **Status:** done
- **Capaian:** Jadi git reset HEAD itu dipakai kalau kita sudah git add sebuah file, tapi ternyata tidak jadi memasukkan file itu ke staging area. Jadi perintah ini membatalkan git add, bukan menghapus isi file. Sedangkan git reset --soft HEAD~1 dipakai kalau kita sudah git commit (sudah membuat histori/riwayat commit), tapi ternyata commit itu tidak jadi atau masih ada yang ingin diperbaiki. Jadi commit terakhir dibatalkan, tapi semua perubahan di file tetap ada sehingga bisa diperbaiki lalu di-commit lagi.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T2.4

- **Status:** done
- **Capaian:** jadi perinta commit -amend itu untuk mengubah/membenar kan perintah commit yang salah, misalnya saya commit "ikan makan nasi" tapi terketik "ian makan nasi", jadi saya pakai perintah commit amend ini untuk membenar kan, jadi ga perlu menghapus commit nya. tinggal ubah aja, jadi ga perlu juga untuk membuat commit baru. dan misalnya saya lupa memasukkan file, contoh saya commit file index.html tapi lupa masukin file style.css, jadi tinggal gunakan perinta ini aja.
- **Kesulitan:** awalnya ga paham gimana cara pakai commit --amend ini, rupanya untuk menmabah / mengubah commit yang salah.
<!-- ENTRY END -->

---

## 2026-07-21

<!-- ENTRY START -->

### Task: M1.W2.T2.5

- **Status:** done
- **Capaian:** praktek dulu awal awal, setelah itu saya pahamin apa maksud dari git stash dkk, nah menurut saya git stash ini anggapan nya adalah perintah untuk menyimpan perubahan / menampung file sementara, jadi kita lagi buat suatu program, dan tiba tiba ada hal lain yang mendadak, jadi kita pakai git stash ini untuk menyimpan sementara program yang kita buat barusan. nah git stash list ini perintah untuk melihat file apa yang sedang kita stash, jadi disitu nanti muncul file apa yang kita stash, git stash pop itu perintah untuk mengeluarkan file yang di stash tadi, jadi dia un-stash, jadi muncul lagi file nya.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T2.6

- **Status:** done
- **Capaian:**

1. git log : menampilkan histori lengkap seperti author, tanggal, pesan commit, kode hash commit. jadi git log itu melihat semua histori ngapain aja,
2. git log --oneline : melihat histori commit dengan isi / pesan dari commit itu, jadi isinya singkat aja
   git log --graph --oneline : di bagian histori nya ada tambahan ( _ ) [koreksi= sama seperti git log --oneline, tetapi ditambah grafik sederhana menggunakan tanda _, |, dan \ untuk menunjukkan hubungan antar commit atau branch. Kalau repository masih memiliki satu branch, grafiknya akan terlihat lurus. Jika sudah memiliki beberapa branch, grafiknya akan bercabang.].
3. git log --stat : perintah ini menampilkan histori commit beserta ringkasan perubahan pada setiap commit, seperti file apa saja yang diubah, ditambah, atau dihapus, serta jumlah baris yang bertambah (+) atau berkurang (-).
4. git show <hash commit> : berfungsi untuk melihat detail lengkap dari satu commit tertentu berdasarkan hash commit. Informasi yang ditampilkan meliputi author, tanggal, pesan commit, serta perubahan isi file pada commit tersebut.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T2.7

- **Status:** done
- **Capaian:** 1. menurut saya, git revert lebih aman karena tidak menghapus histori commit yang sudah di-push ke GitHub. tapi dia cuma buat commit baru untuk membatalkan perubahan dari commit yang salah. jadi, teman saya yang sudah git pull tinggal melakukan git pull lagi agar mendapatkan commit hasil git revert, sehingga project kembali normal dan histori tetap sinkron. sedangkan kalau memakai git reset --hard + git push --force, commit yang salah akan dihapus seolah-olah tidak pernah ada. akibatnya histori di laptop teman saya berbeda dengan histori di GitHub, sehingga bisa terjadi konflik atau pekerjaan teman saya ikut bermasalah. 2. git revert itu gak cukup kalau commit yang sudah di push berisi data yang benar benar gak boleh ada, misalnya password, API key, token, atau data rahasia perusahaan. walaupun sudah di git revert, data tersebut masih ada di histori Git. jadi dalam kondisi seperti itu biasanya perlu pakai cara lain yang bisa menghapus histori commit itu, tapi harus dilakukan dengan sangat hati hati kaena bisa mempemengaruhi orang lain yang pakai / gunakan repository yang sama.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T3.1

- **Status:** done
- **Capaian:** repo lokal > berada didalam komputer. repo remote > berada di server GitHub.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T3.2

- **Status:** done
- **Capaian:** kalau git commit di laptop perubahan belum ada di GitHub karna belum di push, dan misalnya laptop saya rusak dan belum sempat push maka perubahan/file itu akan rusak/hilang total karna belum masuk ke server gihub. kejadian beda hasil push/pull itu terjadi karna perbedaan repo local dan remote, commit itu tersimpan di local dan belum tersimpan di server GitHub, jadi harus di push dulu baru masuk server sehingga kawan tim gak bisa lihat sebelum di `git push`, dan kita gak bisa update terbaru sebelum di `git pull`.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-07-22

<!-- ENTRY START -->

### Task: M1.W2.T4.1

- **Status:** done
- **Capaian:** udah buat repo baru di git dengan nama "Task-T4" dan sudah cek versi dan berhasil dan menampilkan "origin"
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T4.2

- **Status:** done
- **Capaian:** sudah push 3 commit ke repo GitHub, histori di lokal dan Github sesuai.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T4.3

- **Status:** done
- **Capaian:** sudah melakukan edit dilokal dan di git push tanpa -u 2 kali dan berhasil. note "-u" pada saat git push pertama kali berfungsi supaya Git mengingat kalau branch lokal kita terhubung dengan branch yang ada di GitHub. Jadi setelah hubungan itu tersimpan, kita tidak perlu lagi mengetik git push origin main, cukup git push saja karena Git sudah tahu branch lokal tersebut harus dikirim ke branch mana di GitHub.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T4.4

- **Status:** done
- **Capaian:** saya sudah melakukan simulasi eror, jadi saya edit file yang ada di repo github baru saya sace commit. habis itu saya edit file yang ada di lokal baru saya push, ada pesan eror di terminal, lalu itu tanda nya saya menimpa file yang ada di github, jadi saya harus ambil dulu file yang ada di github atau di pull, nanti akan muncul file merge gitu, di close aja. setelah itu lakukan push, jadi file di github dan lokal itu sama. hasil refleksi = 1. push saya di tolak karena di repo GitHub ada commit/perubahan baru yang belum ada di repositori lokal laptop saya. git nolak push untuk mencegah perubahan file yang tertimpa.

2. kalo di git pull dulu dia akan menarik commit/file dari repo GitHub lalu menggabungkannya atau merge secara aman dengan commit lokal. jadi file di GitHub dan local sama persis sehingga tidak ada bentrok. sedangkan jika pakai git push --force, file yang ada di local memaksa / menimpa GitHub untuk ambil file versi lokal dan menimpa/menghapus riwayat commit yang ada di GitHub. ini bahaya karna bisa menghilangkan kodingan lama atau pekerjaan orang lain.
3. jika terjadi eror saya akan git pull dulu, jadi menarik data yang ada di GitHub dulu biar sama / sinkron yang ada di local dan GitHub, baru saya push, dan saya tidak akan melakukan --force biar tidak ada bentrok.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T5

- **Status:** done
- **Capaian:** saya udah buar repo github untuk task T5 minggu 2 ini (https://github.com/GaziSyah/T5-minggu2), sesuai sama modul saya udah ikutin langkah langkah dan beberapa commit yang diminta (setup awal, data & struktur, logika CLI, README). saya juga coba pakai perintah `git commit --amend` untuk memperbaiki pesan commit. sempat kena skenario push ditolak & merge conflict pada README.md, lalu berhasil diselesaikan menggunakan `git pull origin main --no-rebase` tanpa `--force`.
- **Kesulitan:** awalnya saya hanya buat repo di github karna itu yang paling gampang, lalu saya copy folder proyek minggu 1 lalu saya ganti nama dengan "T5-minggu2". setelah itu saya ikutin langkah langkah atau tugas yang ada di modul, sejauh itu masih paham, nah baru tadi kan ada eror waktu simulasi ditolak, nah eror nya itu kan data nya nabrak yang dari lokal dan github. data yang ada berbeda karna tadi saya edit di lokal dan di github, nah baru kan konflik merge gitu, baru saya cari tau harus klik "Accept Both Change", bagian sini si sebenarnya yang sedikit membingungkan.
<!-- ENTRY END -->

---

## 2026-07-27 // minggu 3

### Task: M1.W2.T6

- **Status:** done
- **Capaian:** saya memilih project untuk membuat sebuah kalkulator CLI, saya buat struktur nya lewat terminal dengan nama "T6-TaskM2-kalkulator-cli" yang nanti nya akan di masukkan ke repo GitHub.
- **Kesulitan:** Awal bingung dengan kode dan cara kerja kalkulator nya, kemudian saya pahamin dan pelajari apa aja isi dari kode index.js nya. tapi sejauh ini aman untuk kalkulator cli nya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W2.T7

- **Status:** done
- **Capaian:** Sudah melakukan evaluasi dengan mentor, sebagian Git dasar dikuasai, repo latihan & repo T5 sudah ter-push, sudah presentasi mini-project T6, pertanyaan variasi mentor sudah di jawab.
- **Kesulitan:** Waktu evaluasi ada beberapa peintah git yang kurang dipahami, percobaan untuk .gitignore ada masalah sehingga tidak berjalan dengan baik. ada blank juga waktu evaluasi.
<!-- ENTRY END -->

---

## 2026-07-28

<!-- ENTRY START -->

### Task: M1.W3.T1.1

- **Status:** done
- **Capaian:** Pahami konsep dasar branch, kenapa butuh jalur terpisah buat kerja paralel (misal bikin fitur baru tanpa ngerusak kodingan stabil di main).
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T1.2 & M1.W3.T1.3

- **Status:** done
- **Capaian:** Sudah melakukan praktek git switch (main / branch lain). bikin branch `coba-tukar` pakai `git switch -c`, commit file `catatan.txt`, dan membuktikan filenya otomatis sembunyi/hilang saat switch balik ke `main`. dan berhasil praktik hapus branch aman pakai `git branch -d` untuk branch kosong, serta membuktikan `git branch -d` menolak menghapus branch berisikan commit yang belum di-merge sebelum akhirnya dipaksa hapus dengan `git branch -D`.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T1.4

- **Status:** done
- **Capaian:** Berhasil menjawab kuis refleksi mandiri konsep branching tanpa nanya AI.

1. kalo git switch -c <nama> membuat sebuah branch dan langsung menukar branch ke branch yang baru, kalo git branch (nama) di ketik di terminal dia eror [koreksi = git branch <nama> --> Cuma membuat branch baru, tapi posisi kamu masih tetap di branch lama (belum pindah).]
2. menurut saya biar perubahan itu tidak mempengaruhin/membuat eror branch yang lain
3. karena branch masih ada isinya dan tidak kosong

- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T2.2

- **Status:** done
- **Capaian:** Berhasil praktik Fast-Forward Merge dari branch `fast-merge` ke `main`. Terbukti pesan Git menampilkan "Fast-forward" dan `git log --graph` menunjukkan histori commit yang lurus sempurna.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T2.3

- **Status:** done
- **Capaian:** saya udah praktik dan berhasil melakukan 3-Way Merge dengan buat commit di main dan di branch lainnya (saya beri nama gitar-3jalan pelesetan fitur-3way) sebelum di merge, Git membuat auto-merge commit dan menampilkan jalur bercabang dua di terminal lalu menyatu.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T3.1

- **Status:** done
- **Capaian:** Saya praktek dan berhasil memahami konsep dan sengaja memicu Merge Conflict di file. Terbukti Git menghentikan proses auto-merge dan menampilkan peringatan CONFLICT (content).
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T3.2

- **Status:** done
- **Capaian:** Berhasil resolve conflict manual, pilih versi main, commit selesai tanpa penanda tersisa.
- **Kesulitan:** File sempat terdeteksi binary karena encoding PowerShell (UTF-16 LE), diatasi pakai Set-Content UTF-8
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T3.3

- **Status:** done
- **Capaian:** 1. Git ga bisa gabungin otomatis karna ada nya perubahan yang ada pada branch yang berbeda tapi sama sama mengubah isi file di baris yang sama dan dalam file yang sama, karna isinya beda, git ga bisa langsung me-merge, jadi git menyerahkan ke kita keputusan akhir nya.

2. sebelumnya belum tau apa itu merge conflict, dengar kata conflict kaya sesuatu yang fatal eror nya dan membingungkan juga. setelah saya pelajari dan memahami apa itu, saya jadi tau apa itu merge-conflict, itu rupanya bukan eror yang fatal, tapi mekanisme / kemananan dari git.

- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-07-29

<!-- ENTRY START -->

### Task: M1.W3.T4.1, M1.W3.T4.2

- **Status:** done
- **Capaian:** berhasil push branch bukan di main, berhasil buat pull request (PR) pertama.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T4.3

- **Status:** done
- **Capaian:** Berhasil mengeksekusi alur Merge Pull Request (PR) di GitHub secara mandiri. Memastikan seluruh checks aman, menyelesaikan alur merge ke branch `main` remote, lalu melakukan `git pull origin main` di lokal agar file tetap ter-sync.
- **Kesulitan:** belum coba untuk merge pull-request mini project nya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W3.T4.5

- **Status:** done
- **Capaian:** 1. Bug atau kodingan error, typo, file sampah, dan file rahasia yang gak sengaja ke-commit bisa ketahuan duluan sebelum ngerusak atau mengotori branch main.

2. Bisa banget, karena branch main bakal dikunci dari push langsung. Semua perubahan wajib lewat PR secara transparan, jadi riwayat kodingan aman dan gak bakal tertimpa.

- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-07-30

<!-- ENTRY START -->

### Task: M1.W3.T5

- **Status:** done
- **Capaian:** Menambahkan fitur pangkat pada kalkulator cli T6 minggu 2. fitur operator pangkat (^) ditambahkan lewat branch+PR:( https://github.com/GaziSyah/T6-minggu2-kalkulator-cli/pull/1 ). Sempat conflict asli di index.js pada bagian petunjuk console.log, berhasil resolve manual dengan memilih perbaikan dari branch fitur-pangkat. PR sudah dibuat dan siap direview.
- **Kesulitan:** pertama saya menbuat branch baru untuk ngerjain M3.T5 ini, setelah itu saya git add dan git commit juga, saya kan juga bertanya pada ai ngapain, saya git merge di branch lain bukan di main, nah kebuka file baru dan ada conflict gitu, nah kan saya bandingkan baru saya klik aja resolve merge conflict,
sempat bingung juga pas proses pemicuan conflict karena Git sempat auto-merge otomatis dan bingung pas tampilan VS Code muncul tanda coretan merah/hijau pas resolve conflict, tapi akhirnya paham cara beresinnya dengan di bantu dikit dikit.
<!-- ENTRY END -->

---

## 2026-07-31

<!-- ENTRY START -->

### Task: M1.W3.T6

- **Status:** done
- **Capaian:** sudah melakukan evaluasi untuk taks T6.
- **Kesulitan:** evaluasi berjalan dengan lancar, semua pertanyan berhasil dijawab dan di jelaskan dengan cukup baik.
<!-- ENTRY END -->

---

## 2026-08-03 // minggu 4

<!-- ENTRY START -->

### Task: M1.W4.T1.1

- **Status:** done
- **Capaian:** Siklus penuh berhasil dari ingatan. Yang lancar: init/add/commit/branch. Yang sempat ragu: urutan merge balik ke main.
- **Kesulitan:** Saat saya mencoba masih ingat semua perintah git seperti bikin branch baru, git merge, git commit dan dipush ke github dll tanpa kesusahan. yang masih ragu paling posisi di branch mana, jadi saya sering pakai "git branch"
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T1.2

- **Status:** done
- **Capaian:** : `git branch` = Saya pakai perintah ini sebelum melakukan git merge agar tidak salah posisi branch.
  `git merge <nama-branch>` = Saya pakai perintah ini untuk menggabungkan file yang ada di branch lain ke branch posisi saya sekarang.
- **Kesulitan:** Terkadang masih lupa posisi branch sebelum melakukan merge. jadi saya biasanya pakai perintah git branch dahulu.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T2.2

- **Status:** done
- **Capaian:** Berhasil praktik mengubah kode index.html yang banyak menggunakan div bisa menjadi div generik jadi header/main/footer menggunakan HTML semantik.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T2.3

- **Status:** done
- **Capaian:** 1. Kalau <div> itu kaya kotak kosong, jadi screen reader tidak bisa mengetahui nya. akibatnya, screen reader hanya membacakan isi halaman tanpa mengetahui mana navigasi, mana konten utama, atau mana footer nya. dengan elemen semantik seperti nav, main, header, dan footer, screen reader dapat melihat struktur pada halaman, jadi pengguna lebih mudah berpindah ke bagian yang diinginkan dan memahami isi halaman.

2. setelah saya pahami dan cari tau apa itu SEO, jadi elemen pada semnatik html seperti article dan section membantu SEO karna memberikan struktur pada isi halaman, jadi search engine lebih mudah memahami bagian bagian penting dari website dibanding jika semuanya hanya menggunakan div, yang tidak menjelaskan fungsi kontennya (karena div kotak kosong).

- **Kesulitan:** Awalnya saya belum memahami hubungan antara HTML semantik dengan SEO, tetapi setelah mempelajari materi dan mencari referensi, saya mulai memahami bahwa elemen semantik tidak hanya membantu screen reader, tetapi juga membantu search engine memahami struktur halaman website.
<!-- ENTRY END -->

---

## 2026-08-04

<!-- ENTRY START -->

### Task: M1.W4.T3.2

- **Status:** done
- **Capaian:** Berhasil bikin layout grid 3 kolom pakai grid-template-columns dan mencoba mengubah tampilan dan paham fungsi <fr>.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T3.4

- **Status:** done
- **Capaian:** Media query berhasil, galeri berubah dari 3 kolom jadi 1 kolom di bawah 600px (sudah dicoba resize langsung).
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T3.5

- **Status:** done
- **Capaian:** kita pakai flexbox saat ingin membuat sebuah navbar pada suatu website, nah navbar ini kan biasanya lurus aja 1 dimensi/garis lurus, jadi cocok menggunakan flexbox. contoh nyata saat ingin membuat sebuah navbar yang berisi tombol dan logo seperti pada T3.3. dan kita pake grid saat ingin membuat sebuah layout dengan banyak item/kolom. seperti kita membuat sebuah web produk, nah untuk pilihan produknya kita pakai grid biar rapi susunan nya. contoh nyata bikin galeri/pilihan produk pada web.
- **Kesulitan:** pada grid ada kode yang bertuliskan "grid-template-columns: repeat(3, 1fr);", nah disini saya bingung "fr" ini untuk apa, saya cari tau rupanya mirip dengan "vh".
<!-- ENTRY END -->

---

## 2026-08-05

<!-- ENTRY START -->

### Task: M1.W4.T4.1

- **Status:** done
- **Capaian:** saya sudah melihat dan mengaudit project To-Do List lama berbasis PHP/MySQL dan mencatat masalah :
  1. Index belum semantik: masih banyak pakai `<div>` tanpa semantik, dan pakai `<br>` untuk mengatur jarak form.
  2. tabel tidak responsive: tampilan tugas menggunakan `<table>` dengan 7 kolom dan lebar container dikunci di `800px`, menyebabkan layar jebol/overflow saat dibuka di HP / tampilan saat diperkecil.
  3. tidak ada Flexbox/Grid untuk layouting biar rapi dan belum ada `@media` query untuk tampilam fleksibel.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T4.3

- **Status:** done
- **Capaian:** udah rapihin tampilan CSS pake Flexbox di bagian form input dan filter status biar posisinya pas dan gak perlu pake tag `<br>` manual lagi, nambahin juga pembungkus tabel biar bisa di-scroll ke samping dan pake media query biar pas dibuka di layar HP tampilannya gak jebol atau berantakan.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T4.4

- **Status:** done
- **Capaian:** saya udah bandingin dan :

1. Before: Index masih banyak pakai `<div>` biasa dan banyak `<br>` berulang. tampilan jadi jebol/overflow pas dibuka di layar HP / persempit tampilan.

2. After: sekarang Index udah rapi dan semantik. tampilan pake Flexbox jadi rapi otomatis, dan udah responsive pakenya `@media` query buat layar kecil. tapi setelah pakai itu tampilannya sedikit mirip jika pakai bootstrap.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T5.2

- **Status:** done
- **Capaian:** saya membuat folder baru di (...\submissions\M1-W4\T5.2.todo>). saya membuat folder T5.2.todo yang isinya adalah project To Do List, saya juga udah buat branch baru dengan nama "revamp-todo-list".
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T5.3

- **Status:** done
- **Capaian:** PR [https://github.com/sidrive/pkl-miftahul-progress/pull/1] sudah dibuat & di-merge. Branch revamp-todo-list belum dihapus, nunggu dibahas bareng mentor pas evaluasi T7. udah di push juga dari branch lain
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T5.4

- **Status:** done
- **Capaian:** 1. orang lain dapat baca dan paham histori commit untuk project To Do List. semua perubahan di commit 1 per satu, jadi tiap perubahan ada catatan atau histori nya.

2. menurut saya ada beberapa pesan commit yang tidak jelas (contoh: 177beaf chekpoint tanggal 5 agustus, mau melakukan PR.harusnya: 5-agustus-2026 update daily log dan tasks M1.W4.T5). seharus nya commit yang jelas itu commit yang orang lain (bukan pembuat commit) bisa baca dan paham alur perubahan dari commit.

- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-08-06

<!-- ENTRY START -->

### Task: M1.W4.T6

- **Status:** done
- **Capaian:** saya membuat sebuah halaman galeri foto "Gallery G" yang berisi 3 halaman (index.html, galeri.html, kontak.html). saya menaruh folder tugasnya di ../submissions/M1-W4/T6-M4-project-skilss. pengerjaannya saya mulai dengan menyusun struktur HTML semantik pada tiga halaman utama, yaitu index.html, galeri.html, dan kontak.html. saya menggunakan flexbox pada bagian header agar memunahdan untuk membuat navbar dan tulisan logo dari web. saya pakai grid pada bagian tampilan foto, saya pakai biar tampilang foto jadi rapi dan tertata dengan bagus. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/2].
- **Kesulitan:** awalnya bagian footer ga menempel di paling bawah layar, untuk grid awalnya berantakan kali soalnya banyak eror juga ya dan penggunaan kode yang cukup asing bagi saya untuk beberapa bagian, nah untuk tampilan responsive saya jujur masih agak bingung cara pemakaian dan penyesuaian nya. sebelumnya saya kan buat web banyak pakai <div> dan saat pakai HTML semantik ini jujur awalnya agak kaget dan membingungkan, saya pelajari dan tanya ai katanya sebenarnya perubahan nya tidak terlalu banyak. seperti harus ada main, section dll nya, kurangin penggunaan <div>. boleh ada div tapi tidak sebanyak saat awal awal saya buat web. untuk halaman awal saya buat itu index.html, yang lalu saya copy dan ubah nama menjadi galeri.html dan kontak.html, dan saya ubah kode yang ada didalam nya, ga terlalu banyak berubah, cuma tampilan nya agak sedikit berbeda lah, ya mungkin segitu lah dulu.
<!-- ENTRY END -->

---

## 2026-08-07

<!-- ENTRY START -->

### Task: M1.W4.T1.4

- **Status:** done
- **Capaian:** Sudah teach-back ke mentor, alur branch-commit-push-PR-merge dijelaskan lancar.
- **Kesulitan:** sejauh ini masih aman, paling soal posisi git lagi dimana.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T7

- **Status:** done
- **Capaian:** Demo ke mentor selesai, HTML semantik/Flexbox/Grid/responsive dikuasai, git log & PR review ditunjukkan, command Git dari ingatan lancar, pertanyaan variasi mentor terjawab.
- **Kesulitan:** aman saat melakukan demo dan evaluasi dengan mentor, sejauh ini masih aman dan paling terkendala soal git branch yang sudah di bahas tadi.
<!-- ENTRY END -->

---

# Bulan 2

## 2026-08-10 // bulan 2 - minggu 1

<!-- ENTRY START -->

### Task: M1.W4.T1.2

- **Status:** done
- **Capaian:** menurut saya kenapa var bisa berbahaya karena dia bisa dipakai diluar tanda '{ }', jadi dia bisa keluar kebagian yang lain. yang bocor itu bisa menjadi bug karena misal kita membuat sebuah variabel 'status', nah kita kira variabel itu cuma dipakai di bagian tersebut, padahal kalo di program yang lebih besar pasti lebih banyak variabel yang mirip, makanya bisa terjadi bug.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T2.3

- **Status:** done
- **Capaian:** 1. menurut saya beda nya ada di 'this', jadi kalo pakai function, 'this' bisa menunjukkan ke object yang panggil function itu, nah kalau pakai arrow, dia ngga punya 'this' sendiri, jadi dia ambil dari tempat lain.

2. contohnya kalau saya buat object kucing yang punya nama dan method sapa, kalau method itu pakai arrow function, this.nama bisa ga mendapatkan nama dari object kucing, jadi hasilnya bisa eror dan program nggak berjalan.

- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-08-11

<!-- ENTRY START -->

### Task: M1.W4.T3.1

- **Status:** done
- **Capaian:** Berhasil ubah 3 baris kode dari concatenation jadi template literal di T3.1-M2-W1, di path [...\pkl-miftahul-progress-feature-mentor\submissions\M2.Taks].
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T3.2

- **Status:** done
- **Capaian:** menurut saya `+` masih bisa dipakai kalau cuma pakai teks dan variable yang dikit dan sederhana, contohnya `"halo " + nama`, karna masih gampang dibaca dan dipahami, nah kalau teksnya Panjang dan variable nya banyak, mending pakai template literal.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T4.2

- **Status:** done
- **Capaian:** Sudah mencoba destructuring object. Saya belajar mengambil property biasa, rename nama variabel, dan memakai default value kalau property-nya tidak ada.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T4.3

- **Status:** done
- **Capaian:** udah saya lihat dan bandingkan, kalau pakai destructuring kode untuk variabel jadi rapi dan gak berulang jika kita memanggil nya. nah, sebelum destructuring kita harus mengetik `contoh.nama`, `contoh.jurusan`, `contoh.umur` satu satu atau berulang. setelah pakai destructuring kita bisa langsung buat variabel misal `nama`, `jurusan`, `umur` dari object itu, menurut saya lebih enak dan rapi karna kodenya lebih singkat dan lebih gampang dibaca.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-08-12

<!-- ENTRY START -->

### Task: M1.W4.T5.1

- **Status:** done
- **Capaian:** jawaban :

1. `var` dan `let` itu bedanya, kalo `let` dia itu block scope, jadi cuma didalam kurung kurawal. nah sedangkan kalo `var` itu dia function scope, bisa aja bocor / keluar data / variable nya.

2. menurut saya boleh, soalnya const itu yang ngga boleh diganti variabelnya, bukan isi dari arraynya.

3. bedanya itu ada di this. kalua function biasa dia mengarah ke object yang di panggil. sedangkan arrow function ngga punya this sendiri dan mengambil this dari tempat dia dibuat. [Koreksi : Hampir benar. Yang lebih tepat, function biasa itu this mengarah ke object yang memanggil function tersebut, bukan object yang dipanggil.]

4. menurut saya pakai function biasa aja, biar this bisa langsung mengarah ke object.

5. const nama = "Gazi"
   const umur = 20
   console.log(`Halo, nama saya ${nama}, umur saya ${umur} tahun.`)

6. yang a isinya 1, b isinya 2, dan yang c kayanya ga ngikut/terambil karna di const cuma ambil a sama b.

7. kita pakai " = " (sama dengan), contoh : const { kota = "Batam" } = siswa. kalau kota ga ada, berarti isinya itu batam.

8. menurut saya kalau teks nya pendek dan variabel nya dikit, bisa pakai '+' karna gampang di baca.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M1.W4.T5.2

- **Status:** done
- **Capaian:** sudah mengerjakan dan menyelesaikan 6 soal latihan e6+. untuk soalnya saya taro di folder [../submissions/M2.Task]. Jawaban:

1.  [x] bedanya `let` dan `const`. itu kalo `let` dia itu block scope, jadi cuma didalam kurung kurawal. nah sedangkan kalo `const` itu untuk membuat sebuah variable block scope yang nilainya ga bisa diganti lagi.

2.  [x] (a,b) => a + b;

3.  [x] const nama = "Gazi";
        const umur = 20;

const isi = `Halo, nama saya ${nama}, umur saya ${umur} tahun.`;
console.log(isi);

4.  [x] biar jadi merah hijau output nya:
        const warna = ["merah", "hijau"];
        const [merah, hijau] = warna;

console.log(merah);
console.log(hijau);

5.  [x] const siswa = {
        nama: "Gazi",
        jurusan: "RPL",
        };

const { nama, jurusan } = siswa;

console.log(nama);
console.log(jurusan);

6. [y]
   karna pakai default value, jadi kalau property kota gak ada di object, JavaScript akan otomatis memakai nilai default yang kita kasih, yaitu "Batam". makanya outputnya jadi "Batam".

- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-08-13

<!-- ENTRY START -->

### Task: M1.W4.T6

- **Status:** done
- **Capaian:** saya sudah merefactor pada script profil diri pada (Task T3.1) jadi fitur ES6+ yang saya taro di path ../submissions/M2.Task. saya mengubah variabel ke `const`/`let` sesuai dengan task, terus saya juga menerapkan object destructuring, template literal (single & multi-line), dan arrow function di fungsi hitungSisaTugas. tapi untuk method getSummary() di dalam object profilSiswa, saya sengaja pakai function biasa karna method itu butuh this buat ngambil data dari object seperti this.nama, this.peran, dan lainnya. kalau pakai arrow function, this nya jadi gak bisa ngarah ke object tersebut jadi hasilnya bisa undefined. untuk pengerjaan saya lakukan di branch T6-refactor-es6 dan sudah 5 commit bertahap, lalu udah saya merge link github: [https://github.com/sidrive/pkl-miftahul-progress/pull/3]
- **Kesulitan:** waktu saya kerjain task T6 ini sempat ada kesalahan alur Git, file pengerjaan masuk ke branch `main` yang harusnya di kerjain di branch lain dan commit rename folder, jadi harus reset commit dan membersihan staging biar commit pengerjaan Task 6 bisa rapi. pada saat ngerjain masih dibantu untuk kodenya, tapi tidak semuanya, sebelum minta bantuin saya buat dulu semampu dan seingat saya, kalo buntu baru minta bantuin.
<!-- ENTRY END -->

---

## 2026-08-14

<!-- ENTRY START -->

### Task: M1.W4.T7

- **Status:** done
- **Capaian:** Demo ke mentor selesai, ES6+ dikuasai (termasuk beda this arrow vs function), PR dibahas, pertanyaan variasi mentor terjawab.
- **Kesulitan:** ada sedikit melihat modul untuk mengerjakan soal live dari mentor, masih lama untuk menjawab / menemukan bug atau eror pada program.
<!-- ENTRY END -->

---

## 2026-08-18 // minggu 2

<!-- ENTRY START -->

### Task: M2.W2.T1.1

- **Status:** done
- **Capaian:** praktek penggunaan map untuk mentransformasi array of object (data siswa) menjadi array string berisi nama aja, serta perhitungan nya.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T1.2

- **Status:** done
- **Capaian:** Berhasil praktik map & filter, termasuk kombinasi keduanya untuk ambil nama siswa nilai <75.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T1.3

- **Status:** done
- **Capaian:** :
  1. karna dia pakai prinsip _immutability_ (datanya gak diubah secara langsung). jadi tujuannya untuk menjaga keutuhan data asli (sumber data utama) biar gak rusak/terubah waktu diolah di bagian kode lain. map dan filter ini dia otomatis mengalokasikan memori/wadah baru untuk menampung hasil olahan.
  2. perbandingan kode `for` loop vs `map`/`filter`=

  ```js
  versi for loop manual (untuk filter siswa lulus):
  const siswaLulus = [];
  for (let i = 0; i < siswa.length; i++) {
  if (siswa[i].nilai >= 75) {
  siswaLulus.push(siswa[i]);
  }
  }

  versi filter modern:
  const siswaLulus = siswa.filter((s) => s.nilai >= 75);
  ```

  untuk `filter` dia lebih mudah dibaca dan dipahami karna kodenya deklaratif (langsung menyatakan _apa_ yang ingin dicapai, bukan _bagaimana_ alur perulangannya diatur). jadi kita gak perlu buat array penampung yang kosong `[]` secara manual.

- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T2.2

- **Status:** done
- **Capaian:** Berhasil praktik find, dan reduce untuk 3 kasus (total, max, rekap object) dengan data sendiri.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T2.3

- **Status:** done
- **Capaian:** =

1. bedanya antara for dan reduce itu kalo for loop itu alat kontrol perulangan tingkat rendah (imperative). jadi kita harus menyiapkan variabel penampung di luar perulangan (misal let total = 0), mengatur indeks (let i = 0), mengelola mutasi nilai penampung manual (total += ...), dan menjaga alur perulangannya sendiri. sedangkan untuk reduce itu pola pengerjaan berkonsep accumulator (deklaratif). reduce dia secara otomatis mengoper nilai akumulasi (accumulator) dari satu elemen ke elemen berikutnya dalam satu alur tertutup, tanpa perlu variabel penampung luar atau pengelolaan indeks.

2. kita pakai reduce lebih pas kalo pakai map + filter, array diproses 2 kali perulangan (di-filter dulu bikin array baru, lalu di-map lagi bikin array baru). contoh: dari array transaksi belanja, kita cuma mau hitung total pengeluaran untuk kategori "makanan". kalua kita pakai `filter` lalu dihitung, JavaScript harus iterasi 2 kali (bikin array baru hasil filter dulu, baru dihitung). nah kalau pakai `reduce()`, cukup 1 kali iterasi: di dalam `reduce`, jika `item.kategori === "makanan"`, langsung tambahkan ke `acc`.

- **Kesulitan:** masih bingung dikit ya beberapa kode yang ada didalam nya, cuma saya pelajari dan pahamin lagi.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T3.1

- **Status:** done
- **Capaian:** ambil elemen dari HTML menggunakan querySelector dan querySelectorAll, dan membandingkannya dengan getElementById. pengambilan elemen DOM menggunakan cara modern (`querySelector`, `querySelectorAll`) dan cara lama (`getElementById`, `getElementsByClassName`). memahami kalo `querySelector(".deskripsi")` hanya ambil 1 elemen pertama, sedangkan `querySelectorAll(".deskripsi")` mengembalikan kumpulan elemen berbentuk `NodeList`.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T3.2

- **Status:** done
- **Capaian:** Berhasil render list siswa ke DOM secara dinamis pakai createElement + appendChild.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T3.3

- **Status:** done
- **Capaian:** coba praktek perbedaan `textContent` dan `innerHTML` pakai string `"Siswa Lulus: <b>Laila</b> (Nilai: 85)"`. pada `textContent`, tag `<b>` ditampilkan polos jadi teks biasa. sedangkan pada `innerHTML`, tag `<b>` langsung dieksekusi browser sehingga kata "Laila" dicetak tebal. untuk awal awal memahami kode nya emang agak rumit ya karna pertama kali ngetik kode JS.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-08-19

<!-- ENTRY START -->

### Task: M2.W2.T3.4

- **Status:** done
- **Capaian:** =

1. menurut saya `innerHTML` bisa bahaya kalau isinya dari input user atau data dari luar, karna browser menganggap itu sebagai HTML dan langsung menjalankannya. jadi kalau ada orang yang iseng masukin kode HTML atau script, itu bisa ikut jalan. makanya kalau datanya dari user, lebih aman pakai `textContent` karena cuma ditampilkan sebagai teks biasa.
2. textContent pilihan yang lebih aman kalau kita cuma mau nampilkan teks murni (missal nya: nama user, komentar, isi obrolan chat, angka nilai). contohnya kalau kita buat form untuk nama pengguna, terus nama yang diinput mau ditampilin lagi di halaman. menurut saya lebih aman pakai `textContent`, karna kalau ada orang yang iseng masukin tag HTML atau script, itu cuma bakal tampil jadi tulisan dan gak dijalankan sama browser.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T3.5

- **Status:** done
- **Capaian:** Ulangi render DOM dari nol pakai data produk toko (bukan data siswa). udah buat dan jalan kan juga pakai kode yang simpel aja.
- **Kesulitan:** saya udah buat untuk task T3.5, ada beberapa bagaian yang terkendala, seperti memanggil variabel yang salah / salah ketik variabel nya. sempat salah kode juga untuk membuat perulangan. masih macet macet juga.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T3.6

- **Status:** done
- **Capaian:** =

1. bedanya antara querySelector dan queryselectorAll itu, kalo querySelector itu cuma ngambil 1 element pertama yang cocok sama selector. nah kalau querySelectorAll ngambil semua element yang cocok, jadi hasilnya bisa lebih dari satu.

2. menurut saya awalnya di HTML cuma ada <ul id="daftar"></ul>. terus setelah kode dijalankan, JavaScript bikin element <li>, yang isi tulisan "Halo", lalu dimasukin ke dalam <ul>. nah jadi hasil akhirnya itu:
//=========
<ul id="daftar">
  <li>Halo</li>
</ul>
//=========

3. kalau dimasukin ke textContent, yang tampil cuma tulisan <script>alert(1)</script> dan gak dijalankan. tapi kalau dimasukin ke innerHTML, browser nganggap itu HTML, jadi script atau tag HTML bisa ikut dijalan.

4. setAttribute dipakai buat nambah atau ngubah attribute HTML, misalnya id, href, src, atau title. nah sedangkan classList.add dipakai khusus buat nambah class ke element. jadi kalau mau ngasih class pakai classList.add, kalau mau ngubah attribute lain pakai setAttribute.

5. menurut saya lebih enak itu isi textContent dulu, baru di appendChild, jadi pas element masuk ke halaman isinya udah lengkap. tapi sebenarnya urutannya gak terlalu masalah lah. jadi kalau appendChild dulu baru isi textContent, hasilnya tetap sama, cuma biasanya lebih rapi kalau diisi dulu baru dimasukin ke HTML.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T4.1

- **Status:** done
- **Capaian:** udah saya buat untuk task T4.1, putaran 1 (form nama) & putaran 2 (form angka + validasi) berhasil, preventDefault dipraktikkan dengan-dan-tanpa untuk lihat bedanya.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T4.2

- **Status:** done
- **Capaian:** Berhasil bedakan event.target vs currentTarget, praktik tangkap klik item tertentu di 2 list berbeda (siswa & produk toko).
- **Kesulitan:** agak susah emang untuk memahami kode untuk task ini, butuh analogi yang jelas untuk membuat program nya, saya kesusahan sedikit sih.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T4.3

- **Status:** done
- **Capaian:** Putaran 1 (list siswa) & putaran 2 (list barang) berhasil praktik event delegation, buktikan item baru yang ditambah dinamis tetap kena listener di kedua list.
- **Kesulitan:** ada kesalahan ketik dan kode untuk pengerjaan putaran 2 (daftar barang).
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T4.4

- **Status:** done
- **Capaian:** menurut saya keuntungan menggunakan event delegation kalau kita pasang listener satu-satu di <li>, elemen baru yang ditambah belakangan pakai createElement gak bakal jalan pas diklik karena pas listener dibuat elemen itu belum ada. tapi kalau kita pakai event delegation (listener dipasang di parent <ul>), elemen <li> baru kaya pas nambah siswa/barang di T4.3 otomatis langsung bisa diklik tanpa perlu bikin listener lagi. keuntungan lain nya yaitu lebih hemat memori browser. dari pada kita buat banyak listener terpisah buat tiap elemen anak / lainnya, kita cuma butuh 1 listener aja di elemen nya
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-08-20

<!-- ENTRY START -->

### Task: M2.W2.T2.1

- **Status:** done
- **Capaian:** Putaran 1 (siswa): find berhasil, cariGagal = undefined. Putaran 2 (produk barang): ulangi find + kasus tidak ketemu, hasilnya sama-sama sesuai ekspektasi. bedanya pakai filter dan find itu output filter pakai [], sedangkan find {}.
- **Kesulitan:** -
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T2.4

- **Status:** done
- **Capaian:** Berhasil menulis ulang find() dan 2 variasi reduce() (total stok & cari barang termahal).
- **Kesulitan:** kurang paham dan kesalahan dalam penggunaan 'acc', curr, max.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T2.5

- **Status:** done
- **Capaian:** saya sudah coba `console.log` di tiap iterasi `reduce`, jadi kalau `acc` awalnya dari nilai `0`, lalu tiap putaran ditambah sama `stok` data yang lagi diproses. milai hasil nya di `return` dan dipakai lagi di putaran berikutnya sampai total akhir `27`.
- **Kesulitan:** awalnya masih bingung alur `acc`, tapi setelah lihat hasil `console.log` tiap putaran jadi sedikit lebih paham, jadi tiap putaran nambah nilainya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T2.6

- **Status:** done
- **Capaian:** =

1. menurut saya find itu buat cari 1 data pertama yang cocok sama kondisi, jadi hasilnya langsung object atau nilainya, kalau filter bakal ngembaliin array, walaupun yang cocok cuma 1 data. [Koreksi: Tambahin sedikit kalau find akan berhenti saat ketemu data pertama yang cocok, sedangkan filter tetap mengecek semua data sampai selesai.]

2. menurut saya nilai awal di reduce itu sebagai nilai pertama untuk acc. misalnya 0 kalau mau jumlahin angka, kalau nilai awal dihilangkan JavaScript bakal pakai elemen pertama sebagai acc, tapi kalau array kosong, bakal error 'TypeError: Reduce of empty array with no initial value' karna gak ada data yang bisa dijadikan nilai awal nya.

3. hasil akhirnya adalah 48 [
   acc awal = 1
   1 × 2 = 2
   2 × 4 = 8
   8 × 6 = 48
   Jadi hasil akhirnya 48.]

4. karna map cuma ngubah isi array dan hasilnya tetap array, jadi filter juga cuma menyaring data, kalau mau ngumpulin semua data jadi 1 object atau 1 hasil akhir, lebih cocok pakai reduce aja.

5. reduce itu susah di baca kalau isinya terlalu banyak logika dalam satu function, jadi supaya lebih gampang dibaca, kita harus kasih nama variabel yang jelas, pisahin prosesnya kalau butuh, habis itu tambahin komentar kalau ada bagian yang penting.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T4.5

- **Status:** done
- **Capaian:** saya coba dan berhasil mengulangi event delegation dari nol pakai topik daftar game random, dan ada fitur tombol hapus yang dikontrol penuh oleh 1 listener pada elemen parent (`<ul>`).
- **Kesulitan:** ada kesalahan dalam mengetik dan menggunakan kode, salah pasang variabel
<!-- ENTRY END -->

---

## 2026-08-21

<!-- ENTRY START -->

### Task: M2.W2.T4.6

- **Status:** done
- **Capaian:** =

1. bedanya itu kalau event.target: elemen yang di klik langsung dari kursor user (misalnya: tombol "hapus" yang ada di dalam elemen <li>). nah sedangkan event.currentTarget: elemen penampung yang dipasangin event listener (misalnya: elemen <ul> parent nya).

2. even.preventDefault() dibutuhkan untuk mencegah aksi/fitur bawaan browser yang otomatis reload/refresh halaman saat form di submit/kirim, jadi data input dari user bisa ditangkap dan diolah dulu menggunakan JavaScript tanpa kehilangan state halamannya.

3. menurut saya listener cuma dipasang ke <li> yang udah ada waktu kodenya dijalankan, yaitu ani dan budi, nah jadi citra dibuat belakangan, jadi dia gak punya listener, makanya waktu dia diklik, gak terjadi apa apa. [koreksi: Lebih tepatnya Citra tetap bisa diklik secara fisik, tapi tidak menjalankan kode listener karena listener memang tidak pernah dipasang ke Citra.]

4. event delegation bisa lebih baik karna jauhh lebih hemat RAM. browser cuma perlu nampung 1 listener doang di parent (<ul>), bukan bikin 1000 listener terpisah yang bikin berat memori, kalau ada item baru yang ditambahin belakangan, item itu langsung otomatis bisa diklik tanpa perlu kita pasang listener ulang satu-satu.

5. caranya kita pasang 1 event listener di <ul> induknya, habis itu cek e.target. kalau yang diklik punya class btn-hapus, berarti yang diklik tombol hapus, jadi <li> nya dihapus, kalau bukan tombol hapus, berarti yang diklik nama game, jadi kita tampilkan nama gamenya.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T5

- **Status:** done
- **Capaian:** saya buat alat manajemen barang bengkel (sparepart), bagian yang lancar dan paling gampang yaitu membuat variabel `const` dan file html dan isinya.
- **Kesulitan:** agak lama untuk membuat kode js nya, karna minggu ini jujur materi yang menurut saya cukup berat dari minggu minggu sebelum nya karna kurang nya pengalaman saya menggunakan javascript. saya belum kelar dengan ini, walau pun keliatan sudah siap cuma masih saya pahamin fungsi dan cara ngetik kode nya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W2.T7

- **Status:** done
- **Capaian:** Demo ke mentor selesai, array methods (map/filter/reduce/find) dll beberapa dikuasai, beberapa live request dari mentor dapat di kerjakan dengan cukup baik, untuk T5 dan T6 belum selesai, PR juga belum selesai.
- **Kesulitan:** evaluasi berjalan cukup baik, jadi evaluasi dengan mentor memberikan live soal req.
<!-- ENTRY END -->

---

## 2026-08-24 // Minggu 3

<!-- ENTRY START -->

### Task: M2.W2.T6

- **Status:** done
- **Capaian:** saya buat mini app komponen robotic dengan file HTML dan JS aja.

1. `reduce`: saya tempatkan di `updateRingkasan` untuk menghitung total biaya inventaris karna butuh 1 angka hasil akumulasi dari seluruh harga komponen.
2. `map`: ditempatkan di `updateRingkasan` untuk ngambil daftar ringkas nama komponen karna butuh mengubah array object jadi array string.
3. `filter`: di di event listener `filterKategori` untuk nyaring data berdasarkan kategori (Microcontroller, Sensor, Actuator) karna menghasilkan array baru yang isinya lebih dikit.
4. `find`: tempatkan di fitur pencarian detail untuk ambil 1 objek komponen pertama yang namanya cocok dengan input user.
5. Event delegation dibutuhkan di parent `<tbody>` biat tombol hapus tetap berfungsi pada baris tabel baru yang dibuat secara dinamis tanpa harus memasang listener satu per satu per elemen. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/4].

- **Kesulitan:** masih sedikit kesulitan untuk mengetik kode js nya, ada banyak eror pada saat awal awal membuat program nya. salah ngetik kode yang dibutuhkan, terkadang harus melihat kode apa yang dibutuhkan/sesuai dengan program, susunan kode yang salah juga tadi waktu buat kodenya.
<!-- ENTRY END -->

---

## 2026-08-26

<!-- ENTRY START -->

### Task: M2.W3.T1.1

- **Status:** done
- **Capaian:** saya menyelesaikan proyek komponen robot di task T6 minggu 2, dan udah nambahin komentar alasan pemilihan kode / fungsi nya.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T1.2

- **Status:** done
- **Capaian:** pada hari senin tanggal 24 agustus 2026 saya udah push ke repo github dan udah buat PR nya.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T1.3

- **Status:** done
- **Capaian:** =

1. perubahan yang ada pada kedua kode ini yaitu yang berubah itu cara bikin tombol hapus. di T4.5 saya pakai innerHTML, jadi langsung bikin isi <li> sekaligus tombol Hapus dalam satu baris. nah T5 saya bikin tombolnya satu satu pakai createElement(), kasih tulisan, kasih class, baru dimasukin ke dalam <li>.

2. alasan kenapa T5 itu lebih aman karna gak pakai innerHTML buat masukin input dari user. di T4.5, isi input user langsung dimasukin ke innerHTML, jadi kalau ada orang yang iseng masukin tag HTML atau script, bisa bahaya. kalo di T5 saya pakai textContent, jadi apapun itu yang diketik user cuma dianggap sebagai teks biasa dan gak bisa dijalankan sama browser. ini sama kaya yang saya pahamin dan pelajarin di T3.4 tentang risiko innerHTML.

3. awal awal waktu ketik T5 saya belum terlalu tau kalau cara itu lebih aman. saya cuma ngikutin materi dan contoh yang saya pelajari. baru pas membandingkan T4.5 sama T5 sekarang, saya jadi paham dan tau kenapa di T5 pakai createElement() dan textContent, ternyata emang lebih aman dari pada langsung pakai innerHTML.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T1.4

- **Status:** done
- **Capaian:** untuk pengisian log yang masih kosong, saya akan isi berdasaran tanggal / minggu / urutan task itu berasal agar rapi untuk log nya. task: M2.W2.T1.1, M2.W2.T3.1, dan M2.W2.T3.3.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T2

- **Status:** done
- **Capaian:** Selesai dalam `48 menit 39 detik 24 milidetik` [48.39.24] menit (target 30 menit). Topik: [saya udah buat sebuah miniapp daftar buku, buat mini app ini dari nol. di dalamnya saya pakai `map` untuk nampilkan daftar judul, `filter` untuk menyaring buku berdasarkan kategori, `reduce` untuk menghitung total harga buku, `find` (`findIndex`) untuk mencari data yang akan dihapus, render ke DOM, dan event delegation untuk tombol hapus.]. pakai map+filter+reduce, render DOM, event delegation.
- **Kesulitan:** saya udah tau gambaran kira kira gimana dari mini app nya, tapi pada saat ngetik kode JS nya masih ada beberapa kesalahan ketik dan kesalahan fungsi dari kode nya, penempatan kode yang salah juga.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T3.1

- **Status:** done
- **Capaian:** saua berhasil praktekkan Promise dasar dalam 2 putaran skenario berbeda (cek koneksi & cek stok barang). paham 3 state Promise (pending, fulfilled, rejected) serta penggunaan .then() untuk menangani resolve dan .catch() untuk menangani reject.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T3.2

- **Status:** done
- **Capaian:** =

1. Promise awalnya ada di state pending (masih nunggu). kalau prosesnya berhasil, Promise pindah ke fulfilled saat resolve() dipanggil. nah kalau prosesnya gagal, Promise dia pindah ke rejected saat reject() dipanggil.
2. kalau kita ga nulis `.catch()` pada saat dia panggil dia akan muncul eror `UnhandledPromiseRejection`. soalnya Promise yang gagal itu gak ada yang urusin, jadi Node.js ngasih tahu kalau ada error yang belum ditangkap. makanya kalau pakai Promise, bagusnya kita tambahin `.catch()` biar error bisa ditangani dengan benar.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T4.1

- **Status:** done
- **Capaian:** saya coba praktek untuk ngubah Promise `.then()` dan `.catch()` menjadi `async`/`await` pada 2 skenario, yaitu cek koneksi dan cek stok barang. udah coba kondisi berhasil (`resolve`) dan gagal (`reject`). menurut saya cara kerja Promise nya tetap sama, yang berubah cuma cara nulis kodenya jadi lebih rapi dan gampang dibaca.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-08-27

<!-- ENTRY START -->

### Task: M2.W3.T4.2

- **Status:** done
- **Capaian:** Jalankan contoh(true) -> output console: `"LOG di TRY (Berhasil): eskrim sampai dengan selamat di tujuan"`. Jalankan contoh(false) -> output console: `"LOG di CATCH (Gagal): es krim tidak selamat bos"`. Simpulan: jadi kalau Promise berhasil (`resolve`), kodenya setelah `await` di dalam `try` tetap jalan. tapi kalau Promise gagal (`reject`), kode setelah `await` di `try` langsung berhenti dan program pindah ke blok `catch`.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T4.3

- **Status:** done
- **Capaian:** =

1. awal awal emang keliatan mirip ini 2 fungsi tapi menurut saya `async`/`await` itu bukan berarti JavaScript dia jadi sinkron, `await` cuma bikin bagian kode itu nunggu Promise selesai dulu, tapi JavaScript masih bisa ngerjain proses lain di belakang. beda sama `for` loop biasa yang memang jalan satu satu dan harus nunggu putaran sebelumnya selesai dulu sebelum lanjut ke putaran berikutnya. yang saya pelajari kaya gitu si.
2. contohnya misal saya mau ambil data user sama data produk. dua data itu sebenarnya gak saling butuh hasil, jadi bisa jalan bareng. tapi kalau saya pakai `await` satu satu, program jadi nunggu yang pertama selesai dulu baru jalan yang kedua, akhirnya lebih lambat padahal bisa aja dikerjain bersamaan.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T4.4

- **Status:** done
- **Capaian:** Ulangi Promise+async/await+try/catch dari nol pakai skenario baru: [`saya buat skenario download game yang berhasil / download game gagal karna sinyal jelek, skenario download file (downloadFile). menangani dua kasus (sinyal bagus/resolve dan sinyal jelek/reject).`].
- **Kesulitan:** bagian yang lancar itu bagian membuat function dan bagian buat console.log("--- pengujian 1: Sinyal bagus Bos (Resolve) ---"); sampai `setTimeout` dibawah nya pada path file [..\M2.M3\T4.4-M2-W3.js]. bagian yang macet waktu saya mau buat async function nya, sempat salah penggunaan kode nya dan salah penyebutan variabel nya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T5.1

- **Status:** done
- **Capaian:** putaran 1 (/users/octocat) dan putaran 2 (/repos) berhasil fetch pakai .then, kenapa perlu 2 `.then()`. `.then()` jadi pertama untuk ngubah response mentah jadi JSON (`response.json()`), nah sedangkan `.then()` kedua untuk mengambil dan pakai data JSON yang sudah siap.
- **Kesulitan:** jadi wifi / jaringan yang ada di kantor batam itu punya filtering wifi jadi,Endpoint jsonplaceholder diblokir jaringan kantor olsera, jadi saya ggunakan GitHub API sebagai pengganti agar tetap bisa mencoba `fetch()` ini.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T5.2

- **Status:** done
- **Capaian:** Berhasil ulangi fetch untuk kedua endpoint (users & repo github) pakai async/await. Menurut saya versi [yang lama T5.1 .then() ] lebih gampang dibaca karena kodenya lebih pendek dan lebih enak juga untuk di pahamin, apa lagi seperti saya yang baru pakai JS, tapi emang lebih banyak pakai .then nya juga. nah untuk yang T5.2 ini kan dia sama seperti materi T4 kalo ga salah, jadi juga enak si, tapi kalo untuk bikin function saya pilih pakai yang Y5.2 / versi async/await lebih gampang dibaca karena alur kodenya dari atas ke bawah. ya plus minus lah.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T5.3

- **Status:** done
- **Capaian:** Berhasil render data users & posts ke DOM pakai createElement+textContent, ada loading state, dan coba URL salah untuk buktikan error state jalan. menampilkan loading state sebelum data muncul. saya juga sengaja pakai URL yang salah untuk putaran kedua dan dia menampilkan pesan error ke user, jadi halaman gak kosong waktu fetch gagal.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T5.4

- **Status:** done
- **Capaian:** =

1. menurut saya gak ada bedanya kalo dari tulisan doank, tapi kalo secara fungsi dia berbeda, dua duanya tetap ngambil data yang sama dari API. yang beda cuma cara nulis kodenya, kalau .then() kita pakai rantai .then(), kalau async/await ditulis lebih berurutan dari atas ke bawah. [`koreksi:` tidak ada bedanya dari segi hasil atau fungsi. Dua-duanya tetap mengambil data yang sama dari API. Yang berbeda hanya cara penulisan kodenya. .then() menggunakan rantai .then(), sedangkan async/await ditulis lebih berurutan dari atas ke bawah.]

2. setelah saya coba lagi dan liat lagi kalau kita lupa pakai await, isi variabelnya bukan data dari API, tapi masih Promise yang belum selesai.

3. karna fetch() cuma ngambil response mentah dari server, belum langsung jadi JSON. habis itu baru response.json() ngubah response itu jadi data JSON yang bisa di pakai JavaScript.

4. biar user langsung tau kalau data yang mau diambil. kalau ditaruh setelah await fetch(), tulisan Loading baru muncul setelah data selesai diambil, jadi gak ada gunanya. [`koreksi:` Biar user langsung tahu kalau data sedang diambil. Kalau ditaruh setelah await fetch(), tulisan "Loading..." baru muncul setelah proses fetch selesai, jadi tidak ada gunanya karena datanya sudah selesai diambil.]

5. kalau dia gagal kode yang di ambil itu kode setelah await fetch(...) di dalam try gak dijalankan lagi. program nya langsung masuk ke catch, lalu catch nerima informasi tentang error tersebut.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T5.5

- **Status:** done
- **Capaian:** saya udah ulangi fetch + async/await + render DOM + loading + error state dari nol pakai endpoint `/quotes`. sempat lupa beberapa penulisan kode dan ada salah ketik, misalnya harusnya pakai kode A malah kepakai kode B, tapi waktu dicek lagi akhirnya bisa jalan. semalam waktu dicoba pakai WiFi di rumah hasil sukses dan error state nya berjalan sesuai. tapi pas saya coba lagi di kantor, dua duanya masuk ke error state karna WiFi di kantor pakai filtering, jadi request ke API nya gak bisa diakses.
- **Kesulitan:** masih suka ketuker penulisan beberapa kode waktu bikin dari nol, wifi yang punya filtering jadi ga bisa akses API / buat API sendiri, kec pakai yang bebas dari filtering misalnya github.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T6

- **Status:** done
- **Capaian:** saya membuat mini-app "Cari Pengguna GitHub" menggunakan API dari github `https://api.github.com/users`. data diambil pakai `fetch()` dengan `async/await` dan `try/catch`, habis diolah menggunakan `map` dan `filter`. data dirender ke DOM pakai `createElement` dan `textContent`, selain udah nerapkan loading state dan error state. saya juga buat alur Git mulai dari buat branch, commit bertahap, membuat Pull Request, sampai merge ke branch `main`. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/5].
- **Kesulitan:** tadi waktu ngerjain sempat salah ngatur path/folder karna seharusnya dilakukan di branch `main`, tapi malah dikerjakan di branch `T6-M2-W3`. selain itu sempat ada beberapa file lain juga yang ikut ter commit di branch T6-M2-W3 sebelum akhirnya dirapikan. saat pengujian di kantor juga API GitHub gak bisa diakses karena WiFi kantor pakai filtering.

<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W3.T7

- **Status:** done
- **Capaian:** review PR untuk T6 minggu 2 udah selesai, mentor memberikan soal live dan dapat di kerjakan walau agak lama. udah menunjukkan daily log yang kosong untuk minggu 2. review T6 untuk minggu ini belum karena saya belum siap mengerjakan nya, pada saat tadi evaluasi mentor memberikan soal live dan saya bisa menjawab / mengerjakan nya walau sedikit lama mencari bug nya.
- **Kesulitan:** pada saat mentor memberikan soal live dapat di kerjakan cuma masih ada salah beberapa dan salah ketikan.
<!-- ENTRY END -->

---

## 2026-08-31 // minggu 4

<!-- ENTRY START -->

### Task: M2.W4.T1.1

- **Status:** done
- **Capaian:** saya udah npm init -y dan udah ada package.json.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T1.2

- **Status:** done
- **Capaian:** saya udah coba live-server, dan hasil nya muncul saat dijalankan
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T1.3

- **Status:** done
- **Capaian:** saya udah menginstall paket `live-server` sebagai dev-dependency (`--save-dev`) dan mengonfigurasi custom script `npm run start` pada file `package.json`. Berhasil menjalankan local web server di `http://127.0.0.1:8080` (localhost) untuk menyajikan aplikasi To-Do List, serta memahami perbedaannya dengan membuka file HTML secara langsung via protokol `file://`.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T1.4

- **Status:** done
- **Capaian:** =

1. menurut saya bedanya ada di kegunaannya, jadi `dependencies` itu berisi library yang emang dibutuhkan supaya aplikasi bisa berjalan saat dipakai oleh pengguna. sedangkan `devDependencies` berisi library yang cuma dipakai selama proses ngoding atau mengembangkan aplikasi, jadi gak dibutuhkan lagi kalau project sudah jadi.

2. karna `live-server` cuma dipakai waktu proses membuat dan nyoba project di komputer sendiri. jadi fungsinya supaya tiap ada perubahan kode, browser bisa langsung refresh otomatis. kalau project udah di upload ke hosting atau server, `live-server` udah gak dipakai lagi, jadi lebih cocok masuk ke `devDependencies`.

3. karna `localhost` itu menjalankan project lewat server, jadi cara kerjanya lebih mirip kaya website yang udah online. beberapa fitur browser, seperti `fetch` atau request ke file lain, bisa jalan normal. nah kalau dibuka lewat `file://`, ada beberapa fitur yang bisa dibatasi atau hasilnya beda.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T2.1

- **Status:** done
- **Capaian:** saya udah buat T2.1 render list, udah saya commit juga dan udah push juga ke github. link PR: [https://github.com/sidrive/pkl-miftahul-progress/pull/6]
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T2.2

- **Status:** done
- **Capaian:** Fitur tambah task berhasil, branch fitur/tambah-task, PR dibuat. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/7].
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T2.3

- **Status:** done
- **Capaian:** toggle selesai udah saya tambahin, cara pakai nya dengan di klik task mana yang sekira nya udah selesai. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/8]
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-01

<!-- ENTRY START -->

### Task: M2.W4.T2.4

- **Status:** done
- **Capaian:** saya udah nambahan tombol hapus tiap tiap task, jadi task udah bisa di hapus, udah saya PR juga ke GitHub. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/9]
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T2.5

- **Status:** done
- **Capaian:** saya udah tambahin fitur persistensi data berhasil diimplementasikan pakai localStorage (JSON.stringify dan JSON.parse), branch fitur/persist-localstorage, PR udah di merge. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/10]
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T2.6

- **Status:** done
- **Capaian:** =

1. kalo gak pakai JSON.stringify, nilai yang tersimpan jadi "[object Object],[object Object]" karna JS otomatis manggil .toString() pada array/object.

2. karna localStorage emang dirancang cuma buat nyimpan data dalam bentuk string, jadi kalau mau nyimpan array atau object harus diubah dulu pakai JSON.stringify().

3. karna waktu kita nyimpan array atau object ke localStorage, kelihatannya seperti berhasil dan gak ada muncul error. padahal data yang tersimpan bukan isi aslinya, tapi cuma "[object Object]", jadi baru ketahuan ada masalah saat data itu dibaca lagi.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T2.7

- **Status:** done
- **Capaian:** Berhasil tangani localStorage kosong & data rusak (try/catch), sudah dicoba manual lewat DevTools. saya coba dan menangani dua edge case localStorage: saat data null (kembali ke default/array kosong) dan saat data corrupt/invalid JSON menggunakan blok try...catch. Sudah diuji manual lewat DevTools.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-02

<!-- ENTRY START -->

### Task: M2.W4.T2.8

- **Status:** done
- **Capaian:** saya bikin ulang project dari nol dengan topik catatan, bukan todo list. catatan ini udah bisa simpan data dan tetap ada walaupun halaman kita refresh, dan tambah pengecekan biar kalau datanya kosong atau rusak, dia tetap bisa jalan. saya tambahin sedikit style biar tampilan nya enak kalo di liat.
- **Kesulitan:** sempat ada beberapa salah ketik waktu ngoding. awalnya juga kepikiran mau bikin fitur catatan selesai kaya to-do, tapi kayanya gak butuh karna cuma catatan. yang agak bikin macet pas bikin bagian buat nampilin data ke halaman sama bagian waktu tombol hapus ditekan.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T3.1

- **Status:** done
- **Capaian:** karna kalau kita bikin 1 branch untuk 1 fitur itu menurut saya bisa bikin kita mengurangi kesalahan kode dan commit di stage, kerja jadi lebih fokus dan rapi, jadi kita bisa kerjain satu fitur di branch itu, jadi lebih gampang untuk ngecek file apa aja yang emang berhubungan sama fitur, dengan adanya branch yang berbeda beda, kemungkinan ada file atau kode yang gak berhubungan ikut ke commit jadi lebih kecil. selain itu, riwayat commit atau log juga jadi lebih rapi dan gampang dipahami.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W4.T4

- **Status:** done
- **Capaian:** udah saya tambahkan fitur pencarian task (search bar) secara pada To-Do List. udah tambahin juga komentar penjelas alur pada kode index.js. Link PR: [https://github.com/sidrive/pkl-miftahul-progress/pull/11]
- **Kesulitan:** seperti biasanya, ya kadang ada salah ketik, salah manggil variabel, waktu mau buat komentar juga salah memberikan komentar cuma udah dibenerin juga. agak macet dikit lah waktu mau nambahin fungsi cari task nya.
<!-- ENTRY END -->

---

## 2026-09-04

<!-- ENTRY START -->

### Task: M2.W4.T5

- **Status:** done
- **Capaian:** Demo to-do list selesai (localStorage terverifikasi), PR #5 minggu lalu & PR minggu ini dibahas, soal localStorage terjawab, modifikasi dadakan berhasil dikerjakan.
- **Kesulitan:** pada waktu mengerjakan tugas dadakan dari mentor udah selesai cuma masih eror, setelah di cari ketemu sebab nya karena pada bagian `function renderBelanja(data) {` saya kurang menambahkan `data` didalam kurung nya sehingga daftar barang tidak nampil.
<!-- ENTRY END -->

---

## 2026-09-07 - Minggu 5

<!-- ENTRY START -->

### Task: M2.W5.T1.1

- **Status:** done
- **Capaian:** saya udah coba bebrapa contoh error yang ada di modul `Cannot read properties of undefined`, `ReferenceError`, `TypeError`, `SyntaxError`, dan `UnhandledPromiseRejection`. saya sengaja bikin error satu satu, terus saya jalanin di terminal buat lihat pesan errornya dan baris mana yang ditunjuk. jadi sekarang saya lebih paham arti dari masing masing error dan penyebabnya apa
- **Kesulitan:** awalnya masih agak bingung bedanya `undefined` sama `not defined`, tapi setelah dicoba langsung, jadi lebih ngerti kalau `undefined` itu variabelnya ada tapi belum ada nilainya, sedangkan `not defined` itu variabelnya memang belum pernah dibuat.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W5.T1.2

- **Status:** done
- **Capaian:** saya udah coba dua teknik debugging pada fungsi `submit` dan `click` (hapus) project To-Do List di folder `T1.2`:
  1. **Breakpoint (`debugger;`)**: saya coba pasang `debugger;` di dalam kode, terus buka DevTools bagian **Sources**, pas program jalan dan kena baris yang ada `debugger;`, program langsung pause. sari situ saya bisa lihat isi variabel yang lagi dipakai lewat panel **Scope**, jadi lebih gampang buat cek apakah nilainya udah benar atau belum.
  2. **Bisection (`console.log`)**: saya pasang satu `console.log()` di tengah fungsi hapus buat lihat nilai `id` yang mau dihapus sama jumlah task sebelum dihapus. nah saya tau kalau teknik bisection dipakai buat mempersempit area pencarian bug, jadi gak perlu baca semua kode dari atas sampai bawah.
- **Kesulitan:** awalnya saya bingung kenapa `debugger;` di tombol hapus gak jalan. ternyata karena tombol hapus pakai **event delegation**, jadi `debugger;` harus ditaruh di dalam `if (target.classList.contains("btn-hapus"))`. setelah dipindah ke situ baru program mau pause pas tombol hapus diklik.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W5.T1.3

- **Status:** done
- **Capaian:** menurut saya breakpoint sama bisection bisa lebih cepat buat nyari bug dari pada baca ulang semua kode dari awal. soalnya breakpoint bisa langsung berhenti di baris yang kita mau, jadi kita bisa lihat isi variabelnya. nah kalau bisection tinggal taruh satu `console.log()` di tengah fungsi buat ngecek hasilnya, jadi gak perlu nebak nebak bug ada di mana.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W5.T2.1

- **Status:** ---
- **Capaian:** Bug ditemukan dalam [`37 menit`]: [gejalanya program tetap jalan tapi hasil totalnya salah, salahnya harusnya output nya itu 50000 tapi yang keluar itu 65000 -> cara saya melacak nya dengan mengotak atik kodenya, mencoba merubah kode, cari variabel dll nya tapi masih jalan, dan saya lihat kode kode yang lain dan salahnya ada di tanda `=` yang cuma 1 -> saya perbaiki dengan menambahkan `===` dan output dari kodenya sudah benar menjadi 50000]. Jawaban 5 soal:

1. let dengan const itu sama-sama buat nyimpan data di variabel. bedanya kalau let nilainya masih bisa diubah lagi setelah dibuat, sedangkan const nilainya gak bisa diganti lagi. jadi kalau datanya memang dari awal sampai akhir gak berubah, saya lebih pilih pakai const, tapi kalau memang nanti nilainya bakal berubah saya pakai let.
2. menurut saya bedanya paling penting itu ada di this. kalau function biasa, nilai this tergantung siapa yang manggil fungsi itu. nah kalau arrow function, dia gak punya this sendiri, jadi dia ngikut this dari tempat dia dibuat. jadi gak semua kondisi bisa pakai arrow function
3. kita pakai map kalau mau mengubah semua isi array jadi bentuk baru. kalau filter kita pakai waktu mau nyaring data sesuai kondisi tertentu. nah kalau find saya pakai waktu cuma butuh mencari satu data pertama yang cocok
4. karna reduce bukan cuma for loop yang ditulis lebih ribet, karna tujuan utamanya buat gabungin banyak data jadi satu hasil. misalnya menjumlahkan semua angka, menghitung total harga, atau bikin object baru. semua itu emang bisa pakai for, tapi reduce udah memang dibuat khusus buat seperti itu jadi lebih jelas tujuannya
5. contohnya kalau saya punya object user yang isinya nama, umur, sama email. dari pada nulis user.nama, user.umur, user.email berkali kali, lebih enak pakai destructuring. jadi cukup ambil data yang dibutuhin sekali aja, habis itu tinggal pakai nama variabelnya langsung. menurut saya jadi lebih rapi dan lebih gampang dibaca.

- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-08

<!-- ENTRY START -->

### Task: M2.W5.T2.2

- **Status:** done
- **Capaian:** Bug ditemukan dalam [`32 menit`]: [ gejala: gejalanya data yang diambil dari `localStorage` yang masih string jadi belum bisa langsung dipakai jadi object/array. -> cara melacak: awalnya saya coba jalankan kode dan tidak ada hasil nya, saya cari dengan coba isi `localStorage`, habis itu cek hasil yang dikembalikan fungsi `muat()`, ternyata tipenya masih string -> perbaikan, untuk kedua bug: cara perbaikinya saya tambahkan `JSON.parse()`. bug kedua ada di event delegation, gejalanya saat klik `<li>` event gak masuk ke dalam `if`. saya cari pakai `console.log(event.target.tagName)` hasilnya `LI`, bukan `li`. perbaikannya saya ganti pengecek jadi `"LI"` (atau bisa pakai `.toLowerCase()` supaya lebih fleksibel).]. jawaban 5 soal:

1. keuntungan nya adalah event delegation lebih enak karna kita cukup pasang satu event listener di parent aja, jadi gak perlu pasang listener di setiap elemen satu satu. kalau nanti ada elemen baru yang dibuat secara dinamis, event nya tetap bisa jalan tanpa harus nambah listener lagi

2. karna async dan await itu cuma bikin kodenya lebih rapi dan gampang dibaca. walaupun kelihatannya jalan satu satu, sebenarnya JavaScript tetap bisa ngerjain proses lain. yang nunggu cuma baris yang pakai await, bukan semua program berhenti

3. kalau lupa pakai await, isi variabelnya bukan data dari API, tapi masih berupa Promise yang belum selesai. jadi datanya belum bisa langsung dipakai sebelum Promise itu selesai

4. karna localStorage cuma bisa nyimpan data dalam yang bentuk string. jadi sebelum disimpan, object / array harus diubah dulu jadi string pakai JSON.stringify(). nah pas diambil lagi, string itu harus diubah balik jadi object atau array pakai JSON.parse() supaya bisa dipakai lagi di JavaScript. istilahnya kaya di convert lah

5. textContent lebih aman karna dia cuma nampilin isi teks apa adanya. kalau pakai innerHTML, data dari user atau API dia bisa dianggap sebagai kode HTML dan dijalankan, jadi lebih berisiko kalau ada data yang gak aman masuk

- **Kesulitan:** untuk T2.2 ini sedikit lebih lama di bandingkan dengan T2.1, lama karna ini kan 2 kode juga, nah untuk di T2.1 kan bug atau kesalahan nya itu ada di tanda `=`, karna itu dia kayanya perbandingan jadi kita pakai `===`, nah untuk T2.2 ini harus ngubah data string menjadi array/object
<!-- ENTRY END -->

---

## 2026-09-09

<!-- ENTRY START -->

### Task: M2.W5.T3

- **Status:** done
- **Capaian:** Pilih opsi [a]: [saya menambahkan fitur baru ke project To-Do List. saya nambah fitur Edit Task, jadi task yang udah dibuat sekarang bisa diubah tanpa harus dihapus dulu. pengerjaannya saya buat di branch baru (fitur/edit-task), commit sesuai progres, terus buat Pull Request, dan udah di merge ke branch `main`.] [https://github.com/sidrive/pkl-miftahul-progress/pull/12]. untuk opsi [b] iseng saya cobain di folder lain, dan sedikit memahami isi setelah instal vue nya, ga terlalu banyak paham tapi udah ada gambaran untuk vue nya, dan iseng juga coba coba buat tampilan web sederhana aja.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-10

<!-- ENTRY START -->

### Task: ---

- **Status:** done
- **Capaian:** saya belajar memahami dan mengeksplor apa aja yang ada di vue, coba bikin web simpel dll nya.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-11

<!-- ENTRY START -->

### Task: M2.W5.T4

- **Status:** done
- **Capaian:** Bug suntikan mentor ditemukan, bug pertama di temukan dalam [`-+ 5 menit`] dan bug kedua di temukan dalam waktu [`-+ 9 menit`]. Soal review terjawab. Refleksi Bulan 2 & T3 diceritakan. menunjukkan hasil nya juga
- **Kesulitan:** semua tugas minggu ini udah saya kerjain dan pelajarin, bug suntikan dari mentor udah di cari dan di selesaikan dengan baik.
<!-- ENTRY END -->

---

# Bulan 3

## 2026-09-14 // Bulan 3 - Minggu 1

<!-- ENTRY START -->

### Task: M2.W5.T1.1

- **Status:** done
- **Capaian:** saya buat folder baru / install ulang di folder [submissions/M3.Task/M3.W1/CobaVue-M3], saya install ulang biar sejalan dan tetap sesuai sama bulan dan minggu ini, jadi gak perlu lihat folder minggu lalu. percobaan pada minggu sebelum nya juga udah saya pindahkan ke Vude minggu ini. dan saya cek lagi fungsi dari `main.js`, `App.vue`, `vite.config.js`, dan `package.json`. `main.js` buat mulai jalankan Vue, `App.vue` itu komponen utama, `vite.config.js` buat pengaturan Vite, dan `package.json` buat informasi project, script, sama package yang dipakai. saya juga tau bedanya `dependencies` sama `devDependencies`, dimana `vue` masuk dependencies karna dibutuhkan waktu aplikasi jalan, sedangkan `vite` masuk devDependencies karena dipakai saat development.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W5.T1.2

- **Status:** done
- **Capaian:** saya cek struktur App.vue dan Tentang.vue, masing masing punya 3 bagian yaitu `<template>` buat tampilan, `<script setup>` buat JavaScript/logic, dan `<style scoped>` buat CSS komponen. saya juga udah coba tambah `h2 { color: blue; }` di Tentang.vue, hasilnya cuma h2 di Tentang yang berubah dan App.vue gak ikut berubah. jadi fungsi scoped itu buat batasin CSS biar gak mengaruhi komponen lain.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W5.T1.3

- **Status:** done
- **Capaian:** =

1. Vue itu menggabungkan HTML, JS, dan CSS dalam satu file `.vue` biar bagian dari satu komponen lebih gampang diatur dan gak perlu bolak balik buka 3 file seperti. jadi semua yang berhubungan dengan satu komponen bisa ada di satu tempat.
2. untungnya jadi lebih rapi dan gampang nyari kode yang berhubungan sama komponen tertentu. apalagi kalau project udah banyak komponen. ruginya kalau komponennya terlalu besar, file `.vue` juga bisa jadi panjang dan agak susah dibaca.
3. kalau di CSS biasa, kita harus lebih hati hati bikin nama class supaya gak bentrok sama elemen lain, atau bisa pakai selector yang lebih spesifik. kalau pakai Vue dan `scoped`, lebih gampang karena CSS nya langsung dibatasi ke komponen itu saja, jadi gak perlu terlalu takut CSS nya memengaruhi komponen lain.

- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M2.W5.T2.1

- **Status:** done
- **Capaian:** saya coba lagi `ref()` yang sebelumnya udah dipakai di `halamanAktif`, lalu saya tambah `jumlahKlik` untuk buat counter. waktu tombol diklik, jumlah klik bisa bertambah otomatis tanpa perlu `render()` manual. setelah itu saya coba `ref()` dengan tipe data array menggunakan `daftarNama`, lalu nampilkannya pakai `v-for`. dari percobaan ini saya tau kalau `ref()` bisa dipakai untuk berbagai tipe data seperti string, number, dan array. dan `<script>` harus pakai `.value` saat mengakses atau ngubah isi `ref`, sedangkan di `<template>` gak perlu `.value` karna Vue otomatis membacanya
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W1.T2.2

- **Status:** done
- **Capaian:** Tambah halaman ke-3 (kontak), sekarang ada v-if/v-else-if/v-else lengkap.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-15

<!-- ENTRY START -->

### Task: M3.W1.T2.3

- **Status:** done
- **Capaian:** saya udah buat `v-for` 3 putaran dengan data game, film, dan HP. di putaran ketiga saya gabungkan `v-for` dengan `v-if` dan `v-else` untuk nampilkan data atau tulisan kalau data kosong.
- **Kesulitan:** sempat salah menaruh `v-for` di dalam `v-if` yang mengecek data kosong, jadi saat data masih ada malah gak muncul. Setelah diperbaiki saya paham cara kerja kondisinya. pada putaran ke 3 sempat salah juga tadi penggunaan kode nya juga
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W1.T2.4

- **Status:** done
- **Capaian:** =
1. kalau tanpa `:key`, awalnya list masih normal. tapi pas waktu list berubah, misalnya tambah game di depan, isi input yang udah kita ubah bisa gak ngikutin game yang benar, kalua kita pakai `:key`, input tetap ngikutin game yang sesuai walaupun posisi gamenya berubah.
2. karna `:key` dipakai Vue buat mengenali setiap item di list. jadi Vue tau mana item yang sama, mana yang baru, dan mana yang berubah. makanya waktu list berubah, Vue bisa ngatur elemennya dengan benar.
3. karna `index` cuma menunjukkin posisi, bukan identitas data. misalnya GTA awalnya di posisi 0, lalu kita tambah game baru di paling depan, posisi GTA berubah jadi 1. kalau pakai `index`, Vue bisa anggap posisi itu masih item yang sama dan bisa buat masalah kaya input yang salah ngikutin data. makanya lebih aman pakai `id` yang tetap.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W1.T2.5

- **Status:** done
- **Capaian:** =
1. karna kalau kita pakai ref(), data yang dibuat sebernarnya di simpan di dalam .value, jadi kalau di `<script>` mau ambil atau ngubah isi ref, kita harus pakai .value. sedangkan di `<template>`, Vue udah otomatis membaca isi .value, jadi kita cukup tulis nama variabelnya aja.

2. v-if itu dipakai untuk mengecek kondisi pertama, nah kalau kondisi v-if ternyata gak terpenuhi, baru Vue bisa lanjut mengecek v-else-if. jadi v-else-if biasanya dipakai buat kondisi berikutnya kalau kita punya lebih dari satu kemungkinan.

3. kalau kita pakai `v-for` tanpa `:key` awalnya mungkin kaya keliatan normal aja, tapi waktu data berubah atau urutannya berubah, Vue bisa salah mencocokkan elemen sama datanya. contohnya input yang ada di tiap list bisa tetap di posisi lama atau ketukar dengan data lain.

4. karna kalau kita pakai `:key="item.id"` ini dia nyimpan didalam id item, id itu dia unik dan sifatnya permanen nempel di data tersebut. kalau pakai index dia cuma penanda urutan posisi array yang bisa berubah ubah pas ada data ditambah di depan atau dihapus.

5. kita bisa pakai v-if untuk kondisi pertama, habis itu v-else-if untuk kondisi kedua, dan v-else sebagai kondisi terakhir kalau dua kondisi sebelumnya gak terpenuhi.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W1.T3.1

- **Status:** done
- **Capaian:** saya udah buat dan coba, hasil nya putaran 1 (ulangi @click.prevent), putaran 2 (@input di form baru), putaran 3 (@keyup.enter) berhasil. sedikit note:
1. Putaran 1 (`@click.prevent`): berhasil mencegah aksi default link dan menjalankan fungsi alert.
2. Putaran 2 (`@input`): berhasil mendeteksi perubahan isi kolom input secara real-time via console.
3. Putaran 3 (`@keyup.enter`): berhasil memicu event khusus hanya saat tombol Enter ditekan.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-16

<!-- ENTRY START -->

### Task: M3.W1.T3.2
- **Status:** done
- **Capaian:** Putaran 1 (toggle selesai), putaran 2 (kondisi lain) dengan tambahan jika di klik maka akan bewarna, putaran 3 (2 class kondisional sekaligus) berhasil.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W1.T3.3
- **Status:** done
- **Capaian:** Putaran 1 (KartuSiswa + v-for), putaran 2 (komponen baru, props berbeda), putaran 3 (komponen dengan 3+ props campuran tipe) berhasil. file nya saya taro dalam folder ../components/T3.3-W1/ biar rapi untuk isi susunan file nya.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W1.T3.4
- **Status:** done
- **Capaian:** =
1. data di Vue itu ngalir satu arah dari parent ke child. jadi App.vue yang jadi parent yang megang data daftarSiswa, habis itu dia lempar data nama dan nilainya ke komponen anak KartuSiswa.vue lewat atribut :nama dan :nilai. di sisi KartuSiswa.vue, data itu ditangkap pakai `defineProps (['nama', 'nilai'])` cuma buat ditampilkan di templatenya pakai {{ nama }} dan {{ nilai }}.
2. yang bakal terjadi kalau tanpa titik dua (nama="Ani"), Vue ngebaca isinya sebagai string biasa atau teks mentah. tapi kalau kita pakai titik dua (:nilai="80"), Vue ngebaca isinya jadi JavaScript asli, makanya 80 dibaca sebagai tipe data Number. kalau kita tulis nilai="80" tanpa titik dua, angkanya berubah jadi String "80", yang bikin operasi matematika di child bakal berantakan, misalnya kalau nilai + 10, bukannya jadi 90 tapi malah gabungin teks jadi "8010".
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-17

<!-- ENTRY START -->

### Task: M3.W1.T4
- **Status:** done
- **Capaian:** saya udah migrasi TodoList Vanilla ke Vue, state data udah pakai `ref([])` sama fitur cari task pakai `computed`. item todo nya juga udah di split jadi child component (`TodoList.vue`) terus dihubungin ke parent (`MainTodo.vue`) pakai `props` sama `$emit`. udah di import juga ke `App.vue`. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/13]
- **Kesulitan:** awal awal bingung harus ngapain, tapi saya buat aja folder dulu di dalam folder [../components]. setelah itu yang agak bingung itu nyesuain kode Js Vanilla nya ke Vue, tapi waktu udah di ketik rupanya ga terlalu beda lah, sekarang TodoList udah bisa di jalan kan
<!-- ENTRY END -->

---

## 2026-09-18

<!-- ENTRY START -->

### Task: M3.W1.T5
- **Status:** done
- **Capaian:** Demo migrasi to-do list Vue selesai, ref/v-for/:key dijelaskan, PR dibahas, modifikasi dadakan berhasil dikerjakan.
- **Kesulitan:** selama evaluasi aman semua pada bagian kode bisa dijelaskan, dijawab dengan cukup lancar.
<!-- ENTRY END -->

---

## 2026-09-21 // Minggu 2

<!-- ENTRY START -->

### Task: M3.W2.T1.1
- **Status:** done
- **Capaian:** saya perbaiki dan rapihin path folder untuk tugas bulan ke 3 ini, sekarang pada folder [../src/components/] udah ada 2 folder yaitu `Task.M3-W1` dan `Task.M3-W2`, saya buat gini biar pengerjaan mudah dan susunan folder rapi. dan saya udah buat 3 putaran reactive(). putaran 1 pakai object `profil`, putaran 2 pakai object `produk`, dan putaran 3 saya pakai array `daftarProduk` yang berisi beberapa object. saya juga udah coba ubah, nambah, dan hapus data secara langsung tanpa `.value`.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W2.T1.2
- **Status:** done
- **Capaian:** saya coba destructuring property `nama` dari object `reactive()`. waktu `nama` diubah lewat destructuring biasa, `profil.nama` gak ikut berubah. waktu ubah lewat `profil.nama`, data di object ikut berubah. disini saya tau kalo destructuring biasa dapat membuat hubungan reactive terputus. saya juga coba `toRefs()` supaya property hasil destructuring tetap terhubung dengan object reactive. jawaban soal =
1. nama diubah lewat hasil destructuring biasa, yang berubah itu variabel nama, sedangkan profil.nama tetap gak berubah. watu ubah langsung lewat profil.nama, data di dalam object profil berubah dan tetap terhubung dengan reactive.

2. karna waktu saat property diambil pakai destructuring biasa, yang didapat itu nilainya aja, bukan hubungan reactive dari property tersebut. jadi variabel nama jadi seperti data terpisah dari profil.nama.

3. bisa pakai toRefs() pada object reactive(). dengan toRefs(), property yang di destructure tetap terhubung dengan property aslinya, jadi Waktu nilainya diubah, object profil juga ikut berubah.
- **Kesulitan:** awal awal waktu lihat hasil nya di devtools / inspect kaya sama aja ga ada perubahan, dan setelah saya pahamin dan cari tau juga ada perbedaan nya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W2.T1.3
- **Status:** done
- **Capaian:** jawaban:
1. saya rasa saya bakal pakai ref() kalau datanya bertipe primitif atau tunggal kayak jumlahKlik (number) atau halamanAktif (string) dari tugas Minggu kemarin.  nah kalau reactive() bakal saya pilih kalau datanya berupa satu kesatuan object atau data kompleks kayak profil (nama, umur, status) atau produk (nama, harga, stok) di Minggu ini, karna penulisannya di <script> jadi lebih ringkas ga perlu nulis .value berulang kali.

2. menurut saya bisa, pakai ref() buat object atau array (kayak ref([])) itu tetap jalan normal. tapi reactive() tetap ada jadi opsi terpisah biar penulisan kodenya lebih bersih aja, jadi gak perlu ribet ngetik .value berulang kali di <script> pas lagi ngolah data object atau array.

3. enggak bisa. karna soalnya reactive() emang didesain khusus cuma buat data non primitif kayak object atau array. kalau dipaksa masukin data tunggal kayak angka 18 atau string 'Gazi' langsung ke reactive(), Vue bakal error karna reactive() butuh struktur key-value buat pasang sistem reaktifnya.
- **Kesulitan:** ada beberapa kali sempat bingung bedain kapan pakai salah satu, tapi saya pelajari dan pahamin jadi nya lumayan paham.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W2.T1.4
- **Status:** ---
- **Capaian:** jawaban =
1. kalau pakai ref(), nilai di dalam `<script>` diakses menggunakan .value, misalnya `nama.value`. sedangkan kalau pakai `reactive()`, property dari object bisa langsung diakses tanpa .value, misalnya profil.nama.

2. `reactive()` ga dipakai untuk nyimpan data tunggal karna `reactive()` lebih digunakan untuk buat object atau array jadi reactive. kalau datanya cuma satu nilai kaya string atau number, lebih cocok pakai ref() karna memang ref() bisa digunakan untuk nyimpan berbagai jenis nilai, termasuk nilai tunggal.

3. yang bakal terjadi itu variabel hasil destructure bisa berubah, tapi perubahan itu gak ngubah property pada object reactive() aslinya. ini terjadi karna variabel hasil destructure udah gak terhubung secara reactive dengan property.

4. karna lebih pas pakai reactive([]), kita bisa langsung olah method arraynya kayak .push(), .splice(), atau ngubah properti di dalam itemnya tanpa perlu nulis .value berulang kali.

5. ref() dipakai buat simpan status halaman yang lagi aktif (contoh: halamanAktif = ref('beranda') di TaskW2.vue). kalau reactive() dipake buat nampung data form profil user atau daftar produk cafe yang isinya banyak properti.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-22

<!-- ENTRY START -->

### Task: M3.W2.T2.1
- **Status:** done
- **Capaian:** saya udah buat payload dengan 3 putaran, putaran pertama emit object utuh ({ id, teksBaru }) dari anak ke induk. putaran ke 2 emit data dinamis dari form input saat di-submit. putaran ke 3  bikin multi-event (tombol 'simpan' pake payload & tombol 'batal' tanpa payload).
- **Kesulitan:** ada beberapa kendala kecil seperti *typo* penamaan fungsi dan tampilan bawah yang mepet akibat `display: contents` udah diselesaikan dan di rapihkan. ada eror waktu saya mau tes kode yang udah jadi, saya selesaikan juga.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W2.T2.2
- **Status:** done
- **Capaian:** saya buat tiga putaran validasi props pakai object syntax. di putaran pertama saya mereset komponen KartuSiswa pakai tipe String dengan required dan tipe number dengan nilai default. putaran kedua saya tambahkan props bertipe Boolean untuk status toko serta Array pakai factory function untuk daftar menu. di putaran ketiga saya buat komponen produk mandiri dari nol pakai tiga campuran tipe props tervalidasi, salah satunya required tanpa nilai default.
- **Kesulitan:** ada sempat kena eror sintaks karna lupa menaruh tanda koma di dalam objek defineProps dan posisi komponen bagian bawah yang sempat mepet, tapi udah di fix kan dan berjalan dengan benar.
<!-- ENTRY END -->

---

## 2026-09-23

<!-- ENTRY START -->

### Task: M3.W2.T2.3
- **Status:** done
- **Capaian:** saya udah melakukan percobaan dan hasil nya saya gabungkan aja pada soal :
1. untuk percobaan pertama pesan yang muncul itu 
      [Vue warn]: Missing required prop: "namaProduk" 
         at <T2.2.M3W2.P3 harga=250000 stokTersedia=true > 
         at <TaskW2> 
         at <App>
   nah percobaan ke 2 pesan yang muncul itu ada 3 :
      - [Vue warn] Set operation on key "namaProduk" failed: target is readonly. Proxy(Object) {namaProduk: 'Sepatu Running'}
      - [Vue warn]: Property "harga" was accessed during render but is not defined on instance. 
      at <T2.2.M3W2.P3 namaProduk="Sepatu Running" harga=250000 stokTersedia=true > 
      at <TaskW2> 
      at <App>
      - [Vue warn]: Property "stokTersedia" was accessed during render but is not defined on instance. 
      at <T2.2.M3W2.P3 namaProduk="Sepatu Running" harga=250000 stokTersedia=true > 
      at <TaskW2> 
      at <App>

2. Vue anggap `props` itu read-only karna dia itu berasal dari parent dan child hanya menerima data. kalau child ngubah props secara langsung, data dari parent bisa ikut berubah dari tempat yang bukan pemilik datanya dan alur data jadi susah dikontrol. jadi Vue buat props jadi read-only dari sisi child.

3. Child gak boleh ngubah props secara langsung. kalau mau minta perubahan data, child bisa gunakan emit() untuk mengirim event dan data ke parent. habis itu parent yang ngubah data aslinya, lalu mengirim data yang udah berubah kembali ke child melalui props
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W2.T2.4
- **Status:** done
- **Capaian:** jawaban =
1. bedanya kalau `defineProps([nama])` dia mendefinisikan kalau component punya prop bernama nama, tapi gak kasih tau informasi tentang tipe datanya. kalau object syntax bisa kasih validasi seperti type, required, dan default. jadi object syntax lebih lengkap untuk melakukan validasi props.

2. aplikasi gak bakal langsung crash atau mati total, tapi bakal nampilin peringatan kaya warning merah/kuning di console browser ([Vue warn]: Missing required prop kaya percobaan T2.3).

3. menurut saya karna props itu berasal dari parent dan child hanya menerima data tersebut. kalau child ngubah langsung, alur data jadi gak jelas karena child mengubah data yang sebenarnya dimiliki oleh parent. jadi props dibuat read-only dari sisi child.

4. bisa ngirim beberapa argumen lewat emit(), atau menggabungkan beberapa data menjadi satu object, contohnya:
===========
```js
emit('simpan', {
  id: 1,
  teksBaru: 'Belajar Vue'
})
```
=========== 
Jadi parent akan menerima object yang berisi lebih dari satu data tersebut.

5. caranya dengan sisi parent, kita tinggal pasang dua event listener sekaligus pakai atribut @ di tag komponen anak tersebut. contoh: 
`<KomponenAnak @simpan="handleSimpan" @batal="handleBatal" />`
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-24

<!-- ENTRY START -->

### Task: M3.W2.T3
- **Status:** ---
- **Capaian:** oke file untuk TodoList nya udah saya gandakan dan saya pindahkan ke folder untuk minggu 2 ini. saya udah kerjain task mandiri M3.W2.T3 dengan mengimplementasikan fitur Filter Kategori di TodoList, saya pilih opsi A. awal nya saya buat branch baru `fitur/filter-kategori`, lalu fitur ini saya pisah jadi tiga komponen di folder `T3-M3-W2`. State filter saya buat pakai `reactive()` di `MainTodo.vue`, habis itu daftar kategori dan kategori yang sedang aktif dikirim ke `FilterBar.vue` lewat props yang udah divalidasi. waktu kategori dipilih, `FilterBar.vue` ngirim nama kategori ke parent lewat emit dengan payload, lalu daftar tugas disaring pakai `computed()`. pada filter kategori udah saya tambahin fitur edit nama dan kategori task, tombol reset filter, serta merapikan tampilan dan navigasi di `TaskW2.vue`. semua fitur udah coba dan berjalan sesuai yang diharapkan. pengerjaan commit rapi dan masing masing udah di commit. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/14]
- **Kesulitan:** sempet rada pusing waktu nyesuiin style CSS nya biar list nya pas di tengah tapi tetep rata kiri, sama sempet lupa pasang listener @edit di MainTodo makanya tombol editnya sempet gak responsif. Ttpi selebihnya aman waktu siap didebug satu satu. pengerjaan bisa di bilang agak mudah karna saya ambil file kode pada minggu lalu dan saya tempel pada folder minggu ini, perubahan file lumayan agak rumit menurut saya karna harus di sesuaikan lagi, tapi saya ubah aja beberapa kode nya. dan sekarang program udah berjalan dengan normal.
<!-- ENTRY END -->

---

## 2026-09-25

<!-- ENTRY START -->

### Task: M3.W2.T4
- **Status:** done
- **Capaian:** udah menunjukan hasil dari task mandiri T3, dan dibahas diminggu ke 3 tanggal `2026-10-02` digabungkan dengan evaluasi minggu 3, udah menunjukkan hasil dari TodoList nya juga
- **Kesulitan:** selama menjelaskan hasil dari T3 aman aja.
<!-- ENTRY END -->

---

## 2026-09-28 // Minggu 3

<!-- ENTRY START -->

### Task: M3.W3.T1.1
- **Status:** done
- **Capaian:** saya recap lagi konsep computed() dari todoTersaring, kenapa lebih cocok pakai computed() daripada function biasa karna hasilnya bisa di-cache dan gak perlu dihitung ulang terus kalau ada data yang dipakai gak berubah. habis itu saya juga buat computed() baru untuk ngehitung total harga dari list barang (Putaran 2). terakhir saya buat writable computed pakai get dan set untuk fitur nama lengkap, jadi saat nama lengkap diubah, nilainya bisa dipecah lagi ke nama depan dan nama belakang dan state aslinya tetap reaktif (Putaran 3).
- **Kesulitan:** awalnya saya sempat mengalamin kesalahan soal penamaan file dan struktur navigasi komponen anak di TaskW3.vue. tapi udah disesuaikan dengan struktur yang benar, akhirnya bisa jalan dan gak ada kendala lagi.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T1.2
- **Status:** done
- **Capaian:** nyobain eksperimen bedain method biasa sama computed pakai pemicu tombol counter terpisah di console kalau method biasa dipanggil berulang kali tiap kali komponen re-render (diklik 12x ya dipanggil 12x), kalau computed cuma dipanggil 1x karena ada fitur caching selama dependency data belanjaannya gak berubah. jadi tau kalau computed gak cocok buat data non-reaktif kaya `Date.now()` atau `Math.random()`. jawaban:
1. bedanya itu Method biasa lebih sering dipanggil, karna setiap komponen melakukan re-render, function yang dipanggil langsung di template akan dijalankan lagi. sedangkan kalau `computed()` gak ikut dihitung ulang kalau data yang menjadi dependency nya gak berubah, jadi hasil sebelumnya bisa dipakai lagi dari cache.

2. yang di lakukan nya itu `computed()` nyimpan hasil perhitungannya dan tahu data apa aja yang dipakai di dalam perhitungannya. kalau dependency nya belum berubah, Vue gak perlu ngitung ulang, kalau dependency nya berubah, baru `computed()` dihitung lagi dan cache nya diperbarui. sedangkan method biasa gak punya sistem cache kaya gitu, jadi waktu dipanggil ya langsung menjalankan logic nya lagi.
 
3. Cache itu bisa jadi masalah kalau kita emang butuh nilai yang selalu dihitung ulang tiap kali function dipanggil atau setiap render. misalnya ada function yang ngambil data atau menghasilkan nilai yang emang harus selalu diperbarui setiap kali dipanggil. kalau pakai `computed()`, hasil sebelumnya bisa tetap dipakai selama dependency yang terdeteksi gak berubah, jadi gak cocok untuk kasus yang memang butuh proses baru setiap kali dijalankan.
- **Kesulitan:** ada eror bentar karna ada kode yang terduplikat di file T1.2-W3.vue sama typo nama impor di TaskW3.vue, tapi langsung aman setelah dirapiin. dan paham lah `computed()` ini.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T1.3
- **Status:** done
- **Capaian:** Jabawan 5 soal:
1. bedanya itu `computed()` biasa cuma bisa membaca atau menghasilkan nilai dari dependency. kalau writable computed punya get dan set, jadi nilainya juga bisa diubah dan perubahan itu bisa diteruskan ke state aslinya.

2. kita butuh pas kita punya 1 field gabungan di UI `(contoh: input nama lengkap)` yang kalau diubah nilainya, isinya mau otomatis dipecah dan disimpan ke beberapa state terpisah (nama depan & nama belakang).

3. menurut saya ga di hitung ulang. karna Vue punya fitur caching, jadi selama data yang jadi dependency nya gak berubah, Vue bakal pakai hasil cache sebelumnya tanpa ngitung ulang walau ada state lain yang bikin komponen re-render.

4. kerugian nya itu `Method` bisa dipanggil ulang setiap kali komponen re-render, walaupun data yang dihitung sebenarnya gak berubah. kalau perhitungannya banyak, ini bisa bikin proses jadi lebih boros.

5. sas kita butuh ngahasilkan nilai turunan baru untuk langsung ditampilkan di template, contohnya ngitung total harga belanjaan atau nyaring list task. ini lebih cocok pakai `computed()` karna kita cuma butuh hasil dari data itu, bukan menjalankan efek samping seperti console.log atau manggil API.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T2.1
- **Status:** done
- **Capaian:** saya udah buat watch() 3 putaran. `Putaran 1` bikin watch() buat mantau perubahan kataKunci dan nampilin perubahan nilai di console. `Putaran 2` mantau jumlahBarang, lalu otomatis ngubah statusStok kalau jumlah barang berubah jadi 0 atau lebih. `Putaran 3` nyobain watch() dengan 2 sumber sekaligus yaitu namaDepan dan namaBelakang, lalu perubahan keduanya ditampilkan lewat logMultiSource. saya tau kalau `watch()` bisa mantau lebih dari 1 sumber sekaligus dan bisa menjalankan efek samping saat data yang dipantau berubah.
- **Kesulitan:** ada kesalahan nama state di Putaran 2, jadi statusStok gak muncul sesuai yang diharapkan, tapi waktu udah di perbaiki nama state dirapiin langsung jalan. di Putaran 3 juga sempat perlu memahami cara mengambil nilai baru dan nilai lama dari 2 sumber sekaligus, tapi setelah dicoba akhirnya paham.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T2.2
- **Status:** done
- **Capaian:** Hasil Percobaan"
   Percobaan 1 — reactive() object
      waktu menggunakan `watch(() => profil)` tanpa `deep: true`, perubahan pada property seperti profil.nama dan `profil.umur` gak memicu callback `watch()`. waktu udah ditambahkan `{ deep: true }` perubahan property di dalam profil berhasil terdeteksi dan callback muncul di DevTools.
   Percobaan 2 — ref() berisi array of object
      waktu `watch(daftarHobi)` digunakan tanpa `deep: true`, perubahan property `item.aktif` di dalam object array gak memicu callback. tapi waktu udah ditambahkan `{ deep: true }`, perubahan `item.aktif` berhasil terdeteksi dan callback muncul di DevTools.

1. setelah saya melakukan percobaan, tanpa `deep: true`, perubahan property yang ada di dalam object atau item array gak terdeteksi oleh `watch()`. setelah ditambah `deep: true`, perubahan property di dalamnya langsung terdeteksi dan callback `watch()` muncul di DevTools.

2. dari percobaan saya, saat `reactive()` dipantau lewat `getter () => profil`, tanpa `deep: true` yang diperhatikan cuma hasil reference dari object itu. jadi walaupun `profil.nama` atau `profil.umur` berubah, reference object profil masih sama dan callback gak terpanggil. `deep: true` membuat `watch()` ikut masuk dan memantau property yang ada di dalam object.

3. iya perlu, dari percobaan saya perlu `deep: true` kalau mau mendeteksi perubahan property di dalam item array. contohnya waktu `item.aktif` diubah, tanpa `deep: true` callback gak terpanggil, sedangkan setelah pakai `deep: true` perubahan tersebut langsung terdeteksi.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-09-29

<!-- ENTRY START -->

### Task: M3.W3.T2.3
- **Status:** done
- **Capaian:** udah coba `watchEffect()` 3 putaran kasus yang berbeda. di Putaran 1 saya lihat `watchEffect()` langsung jalan 1x di awal secara otomatis tanpa perlu sebutin nama sumbernya. di Putaran 2 saya nyobain `multi-source` otomatis pakai `cpuUsage` sama `ramUsage` buat ngubah status peringatan sistem tanpa perlu dibungkus array kaya `watch()`. dan di Putaran 3 saya coba buktiin batas tracking, di mana `stateSync` yang dibaca secara sinkron berhasil tertrack, sedangkan `stateAsync` yang dibaca di dalam `setTimeout()` gak ikut ter-track sama `watchEffect()` karna pembacaannya terjadi setelah proses tracking awal selesai.
- **Kesulitan:** awalnya agak bingung kenapa di putaran 3 karna `stateAsync` tetap bisa menampilkan nilai terbaru di console, tapi perubahan `stateAsync` sendiri gak membuat `watchEffect()` jalan ulang. tapi diperhatikan, ternyata yang terjadi adalah `setTimeout()` baru membaca `stateAsync` setelah proses tracking `watchEffect()` selesai, jadi `stateAsync` gak masuk ke dependency yang di-track.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T2.4
- **Status:** done
- **Capaian:** jawaban: 
1. dari ketiganya yang menghasilkan nilai baru itu `Computed()` karna `computed()` ini yang dia menghasilkan nilai baru dan hasilnya bisa langsung dipakai di template, contohnya waktu kita bikin hasil filter todo dan total harga. sedangkan `watch()` dan `watchEffect()` lebih dipakai buat menjalankan efek samping waktu ada perubahan data, kaya waktu di T2.1 kita pakai `watch()` buat lihat perubahan data dan di T2.3 `watchEffect()` buat menjalankan pengecekan `cpuUsage` dan `ramUsage`.

2. bedanya itu kalau `watch()`, kita harus menentukan sendiri sumber yang mau dipantau, seperti waktu T2.1 pakai `watch(kataKunci, ...)` dan `watch([namaDepan, namaBelakang], ...)`. nah sedangkan `watchEffect()`, kita gak perlu sebutin nama sumbernya sama sekali karena Vue otomatis melacak variabel reaktif apa aja yang dipanggil di dalam fungsinya, plus `watchEffect()` langsung otomatis jalan 1 kali di awal secara sinkron saat komponen dimuat.

3. saya bakal pilih `computed()` kalau saya butuh buat nilai baru dari data yang udah ada dan hasilnya mau ditampilkan di template, misalnya daftar todo yang udah difilter berdasarkan kategori. kalau `watch()` saya pilih saat ada data tertentu yang mau saya pantau perubahan jumlah barang spesifik buat ngubah status stok jadi 'Stok Kosong' atau saat butuh akses nilai lama vs nilai baru dan saya ingin melakukan sesuatu ketika data itu berubah, seperti memantau kata kunci pencarian. sedangkan `watchEffect()` saya pilih waktu ada beberapa reactive data yang dipakai dalam satu proses dan saya mau Vue otomatis men-track data itu, kaya percobaan `cpuUsage` dan `ramUsage` di T2.3.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T2.5
- **Status:** done
- **Capaian:** jawaban: 
1. yang terjadi itu dia ga bakal muncul di devtools untuk hasil nya dan dia gak bakal terpicu sama sekali, karna secara default Vue cuma mantau reference atau alamat memori dari objek itu, bukan isi property di dalamnya.

2. bedanya `watch()` kita harus menentukan sumber yang mau di pantau, nah kalau `watchEffect` kita gak perlu nentuin sumber nya karna dia udah otomatis melacak variable reaktif yang dibaca di dalam function-nya, jadi kita gak perlu nyebutin sumbernya satu satu.

3. iya dia langsung jalan sekali di awal saat pertama dibuat pada saat komponen pertamanya dibuat, tanpa harus nunggu ada perubahan data dulu.

4. dipakai dalam kasus kalau butuh mantau perubahan dari 2 atau lebih sumber reaktif sekaligus dalam satu fungsi callback, contohnya kaya memantau `hargaBarang` dan `jumlahBeli` sekaligus buat ngitung total belanjaan atau kombinasi filter pencarian.

5. kita pakai `computed` untuk menampilkan template, ini cocok buat menghasilkan nilai baru yang mau langsung ditampilkan di template, kalau watch() cocok buat menjalankan efek samping (side effects) kaya console.log, ngubah status state lain, atau panggil API saat data yang dipantau berubah.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T3.1
- **Status:** done
- **Capaian:** saya udah buat `onMounted()` 3 putaran kasus berbeda. di Putaran 1 saya coba template ref buat ngakses elemen input setelah komponen selesai tampil dan bikin input otomatis fokus. di Putaran 2 saya simulasi proses fetch data pakai `setTimeout()`, jadi habis komponen mounted data dimasukkan ke state dan ditampilkan di halaman. di Putaran 3 saya kombinasikan `onMounted()` dengan `ref()` buat bikin pola loading, awalnya daftar produk masih kosong dan tampil loading doank, lalu kalau udah 3 detik data masuk dan loading berubah jadi selesai, nah jadi daftar produk muncul. dari sini jadi tau kalau `onMounted()` dipakai buat jalanin sesuatu habis komponen udah terpasang di halaman.
- **Kesulitan:** awalnya agak bingung bedain fungsi `onMounted()` sama `ref()`, tapi setelah coba 3 putaran jadi lebih tau lah kalau `onMounted()` dipakai buat menjalankan sesuatu setelah komponen tampil, kalau `ref()` dipakai supaya perubahan pada data terdeteksi Vue dan tampilan ikut berubah.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T3.2
- **Status:** done
- **Capaian:**  saya udah cobain dan kerjakan `onUnmounted()` dalam 3 putaran. di putaran 1 saya buat timer pakai `setInterval()` lalu dihentikan pakai `clearInterval()` waktu component di-unmount. di putaran 2 saya nyobain event listener `mousemove`, lalu listener-nya dilepas pakai `removeEventListener()` saat component di-unmount, jadi di sini saya buat detek posisi mouse saat di klik. putaran 3 saya buat child component yang ditampilkan dan disembunyikan pakai `v-if`, jadi bisa lihat langsung proses mounted dan unmounted dari console.
- **Kesulitan:** waktu kerjain masih sedikit bingung kapan `onUnmounted()` benar benar jalan, apalagi karna component utama gak langsung dihapus. tapi waktu saya coba pakai child component dan `v-if`, jadi tau nih kalau `onUnmounted()` dipakai buat berhentiin sesuatu yang udah gak dibutuhkan setelah component dihapus. udah di debugging juga dan akhirnya DOM terbukti jalan lancar pas dipantau dari log console atau devtools.
<!-- ENTRY END -->

---

## 2026-09-30

<!-- ENTRY START -->

### Task: M3.W3.T3.3
- **Status:** done
- **Capaian:** jawaban:
1. setelah saya amati dan lihat pada DevTools interval yang gak dibersihkan ternyata gak berhenti walaupun component udah hilang dari tampilan. `setInterval()` masih tetap jalan di belakang layar dan log nya masih muncul di console. waktu component ditampilkan lagi, interval baru juga dibuat jadi jumlah timer yang jalan makin bertambah dan tetap jalan.

2. saya cari tau apa itu memory leak dan saya dapatkan jawaban kalau memory leak itu kondisi dimana sebuah aplikasi atau program itu masih mempertahankan data atau elemen walaupun komponen atau data itu udah gak dibutuhin lagi. di percobaan saya, contohnya `setInterval()` masih terus jalan walaupun component yang membuatnya udah dihapus. kalau component dipasang lagi, dibuat interval baru lagi sedangkan interval lama masih jalan.

3. menurut saya yang bakal muncul adalah bug dan tumpukan data yang membuat sistem bakal berat dan resource browser bisa makin banyak kepakai karna banyak proses yang sebenarnya udah gak dibutuhkan tapi masih berjalan. ini bisa buat aplikasi atau sistem bisa jadi makin berat atau lambat, dan kalau prosesnya banyak bisa bikin performa aplikasi terganggu.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W3.T3.4
- **Status:** done
- **Capaian:** jawaban =
1. `onMounted()` dijalankan waktu component selesai dipasang dan tampil di halaman/DOM. jadi kita bisa menjalankan sesuatu setelah component benar benar udah nampil.

2. `onUnmounted()` dijalankan setelah component dihapus atau dilepas dari halaman/DOM, misalnya saat component disembunyikan pakai `v-if`.

3. 1. `setInterval()` yang dibuat di `onMounted()` 2. event listener kaya mousemove yang dipasang ke window.

4. yang terjadi `setInterval()` bisa tetap jalan walaupun component nya udah dihapus dari tampilan. kalau component dipasang lagi, interval baru bisa dibuat lagi jadi timer yang berjalan makin banyak dan bisa buat resource browser makin kepakai dan berat.

5. di taruh di `onMounted()` dulu karna `onMounted()` dijalankan setelah component udah dipasang di halaman, jadi cocok buat mulai proses ambil data siap component nya siap. kalau langsung di level atas `<script setup>`, prosesnya dijalankan waktu setup component, sebelum component selesai dipasang ke DOM.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-10-01

<!-- ENTRY START -->

### Task: M3.W3.T4
- **Status:** done
- **Capaian:** untuk task ini saya memilih opsi A yaitu pencarian dengan devounce di todo list (Opsi A), udah saya buat juga branch dengan nama `fitur/T4-W3-search`. di task ini saya coba gabungin `watch()`, `computed()`, dan `onUnmounted()` ke fitur pencarian. jadi input pencarian di watch pakai `watch()`, terus tiap kali kita coba ngetik, timer sebelumnya dibatalin dan dibuat timer baru pakai `setTimeout()`. kalau udah gak ngetik selama 500ms, baru kata kuncinya dipakai buat filter daftar todo lewat `computed()`. saya juga tambahin `onUnmounted()` buat ngebersihin timer yang masih jalan kalau component dilepas. udah saya buat juga untuk PR nya, link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/15]
- **Kesulitan:** waktu awal awal ngerjain sempat ada beberapa error, terutama bagian filter yang gak mau jalan dan ada tampilan error di web. sempat juga ada kesalahan pemanggilan variabel waktu ngerjain, jadi harus dicek lagi bagian mana yang salah. selain itu saya juga sempat sedikit pusing sama alur pengerjaannya harus gimana, apa yang harus di ubah dan ditambahkan kan dari yang lama, dan apalagi hubungan antara `watch()`, debounce, dan `computed()`. dan akhir nya udah saya buat masih banyak bug nya juga cuma udah di fix kan dan di debugging hasilnya udah aman.
<!-- ENTRY END -->

---

## 2026-10-02

<!-- ENTRY START -->

### Task: M3.W3.T5
- **Status:** done
- **Capaian:** udah menunjukkan hasil dari pengerjaan task dan mentor meminta memodifikasi dadakan, pada saat sedang mengerjakan perubahan dadakan cukup lambat juga untuk mengerjakan, dan mentor ada task dadadakan juag sepertinya sehingga task ini dijadikan sebagai task biasa dan udah siap di kerjakan.
- **Kesulitan:** waktu mentor minta perubahan pada bagian filter bar ada eror, setelah di baca ulang rupanya eror nya karna tanda `]` ini doank yang salah taruh, jadi kode eror itu seperti ini kodenya
```javascript
const daftarKategori = computed(() => {
  const kategoriAda = daftarTodo.value.map(todo => todo.kategori)
  const kategoriUnik = [...new Set(kategoriAda)

  return['Semua', ...kategoriUnik]
  ]
})
```
nah bisa dilihat kaya ga ada salah, tapi setelah di lihat lagi ada kesalahan, harusnya kode yang benar itu kaya gini
```JavaScript
const daftarKategori = computed(() => {
  const kategoriAda = daftarTodo.value.map(todo => todo.kategori)
  const kategoriUnik = [...new Set(kategoriAda)]

  return ['Semua', ...kategoriUnik]
})
```
yang salah itu letak `]` ini yang salah, harusnya dia terletak disamping `[...new Set(kategoriAda)]`, makanya eror, sekarang kode nya udah ga eror lagi dan berjalan sesuai kemauan.
<!-- ENTRY END -->

---

## 2026-10-05 // Minggu 4

<!-- ENTRY START -->

### Task: M3.W4.T1.1
- **Status:** done
- **Capaian:** saya udah coba kerjakan `v-model native` dengan beberapa modifier dalam 3 putaran. di putaran 1 coba `v-model.trim` dan membandingkannya dengan yang tanpa `.trim`, jadi saya tau kalau `.trim` itu menghapus spasi di awal dan akhir. di putaran 2 checkbox dengan `v-model array` untuk nyimpan beberapa pilihan yang dicentang. dan putaran 3 saya coba `<select>` dengan dan tanpa `.number,` lalu pakai `typeof` dan penjumlahan untuk melihat perbedaan String dan Number.
- **Kesulitan:** sempat salah dan bingung di bagian `.trim`, nah yang tanpa `.trim` dia langsung ngehitung spasi (misal "1 2 3") dia langsung menghitung 5 karakter yang ada. sedangkan yang dengan `.trim` dia tidak langsung menghitung karakter, dia misal gini "   " ini dia hitung 0 karekter, tapi kalau "   1" dia hitung jadi 1 karakter, nah lalu kita buat "1 1" dia bilang 3 karakter, jadi rupanya `.trim` itu dia bersihkan spasi di awal dan akhir.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W4.T1.2
- **Status:** done
- **Capaian:** udah saya buat custom `v-model` di component sendiri dalam 3 putaran. di putaran 1 saya buat component anak yang nerima `modelValue` dan ngirim perubahan lewat `update:modelValue` untuk input String. di putaran 2 saya buat component kedua dengan tipe Boolean pakai checkbox untuk status ON/OFF. habis di putaran 3 saya coba multi `v-model` dengan `v-model:nama` dan `v-model:aktif`, jadi dalam satu component bisa mengatur 2 data sekaligus dengan prop dan emit yang berbeda.
- **Kesulitan:** awal nya sedikit bingung gimana mau narik components anak ke parent, tapi ini udah aman dan udah ngerti kok dan udah nampil juga, jadi disini juga agak beda sama yang minggu lalu, disini `v-model` nya di components child 
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W4.T1.3
- **Status:** done
- **Capaian:** jadi hasil percobaan saya nanti di tampilan web kan ada input box dan tulisan `Nilai di Parent: "Nilai Awal"`, nah kalau di input box nya saya ketik 'a' di nilai parent nya menjadi a, tapi di input box nya itu dia kosong. jawaban:
1. yang saya amati setelah modelValue saya ubah jadi `nilaiInput` tapi emit nya itu masih `update:modelValue`, input di component anak awalnya kosong walaupun nilai di parent "Nilai Awal". tapi pas saya ketik a, nilai di parent berubah jadi "a". jadi bagian `prop` nya gak bekerja dengan benar, tapi emit-nya masih bisa mengirim perubahan ke parent.

2. yang terjadi itu waktu parent nulis `v-model="namaUser" kode `v-model="teksParent"` di parent sebenarnya diterjemahkan otomatis sama Vue jadi kombinasi prop `:modelValue="teksParent"` untuk ngirim data ke anak, dan listener `@update:modelValue="teksParent = $event"` untuk nerima data dari anak.

3. ini harus cocok biar dia gak bentrok dan sesuai, karna `v-model` itu konvensi bawaan Vue. kalau nama prop di anak diubah (bukan `modelValue`), komponen anak gak bakal nerima data dari parent. terus juga kalau event emit nya beda, parent gak bakal tau kalau ada perubahan data dari anak. jadi dua duanya harus pasangannya cocok biar alur data dua arahnya gak putus.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W4.T1.4
- **Status:** done
- **Capaian:** jawaban:
1. fungsi `.trim` itu untuk hapus spasi diawal dan diakhir input, `.number` itu buat ubah nilai input jadi number dan bukan string, kalua `.lazy` dipakai buat update nilai `v-model` setelah input selesai atau waktu input kehilangan fokus, bukan setiap kali ngetik.

2. caranya kalau beberapa checkbox pakai `v-model` yang sama dan nilainya array, tiap checkbox yang dicentang itu dia bakal masuk ke dalam array tersebut. jadi kalau checkbox nya dicentang, value nya ditambahkan ke array, dan kalau dicentang lagi untuk batalin, value nya akan dihapus dari array.

3. prop nya harus bernama `modelValue`, dan event emit nya harus bernama `update:modelValue`.

4. pola penamaan nya dengan ngikutin nama argumen setelah titik dua (:). untuk `v-model:a`, prop-nya `a` dan emit nya `update:a`. Untuk `v-model:b`, prop-nya `b` dan emit nya `update:b`.

5. `v-model="x"` itu sebenarnya singkatan dari `:modelValue="x"` untuk ngirim nilai dari parent ke anak, dan `@update:modelValue="x = $event"` untuk nerima perubahan nilai dari anak ke parent. jadi `v-model` itu ngebantu hubungin data parent dan anak supaya bisa saling terhubung dua arah.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-10-06

<!-- ENTRY START -->

### Task: M3.W4.T2.1
- **Status:** done
- **Capaian:** saya buat 4 halaman yaitu `Beranda`, `Tentang`, `Kontak`, dan `Lainnya`, habis itu saya hubungin pakai `<router-link>` supaya bisa pindah halaman tanpa reload. saya juga coba styling link yang sedang aktif pakai `router-link-exact-active`, jadi link halaman yang sedang dibuka akan berubah warna. cuma untuk `router-link-exact-active` dan `router-link-active` saya masih sedikit bingung apa fungsinya, udah saya cari tau cuma mungkin saya aja yang sedikit bingung, cuma udah paham lah apa dia fungsinya.
- **Kesulitan:** waktu saya awal awal mau install router ini saya sedikit bingung harus install dimana, awalnya saya mau install di folder [../Task.M3-W4/], tapi saya cari tau dan tanya ai juga jadi saya install di folder vue saya yaitu `CobaVue-M3`, nah juga ada sedikit eror waktu buat style pada file `lainnya.vue` karna salah import, cuma sejauh ini masih bisa di pahamin lah, masih mirip mirip vue pada umum nya.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W4.T2.2
- **Status:** done
- **Capaian:** saya udah buat T2.2 dengan 3 putaran walau bisa di bilang cukup rumit yak. jadi saya buat Dynamic Route Params menggunakan Vue Router 4 dalam 3 putaran `Putaran 1`: saya buat routing daftar dan detail produk pakai parameter tunggal `/produk/:id`. `Putaran 2`: buat routing daftar dan detail artikel menggunakan topik data berbeda `/artikel/:id`. `Putaran 3`: buat routing multi-parameter sekaligus (`/kategori/:kategoriId/produk/:produkId`) dan baca kedua parameter itu secara bersamaan pakai `useRoute()` di komponen tujuan
- **Kesulitan:** jadi selama pengerjaan ini saya dibuat cukup pusing dan beberapa kali blank, pada `putaran pertama` eror perkara saya salah ketik nama file dan sisahnya aman. pada `putaran ke 2` ini sama aja kaya putaran 1, cuma pada putaran 2 ini waktu dijalan kan di web tampilan nya malah mirip sama task `T2.1`, jadi jika task `T2.1` buka beranda dia malah nampilin beranda, cuma sekarang udah saya fix kan. dan terakhir untuk `putaran ke 3` ini yang menurut saya paling bikin bingung karna banyak nya path folder yang harus di import dan di sesuaikan. file file yang ada juga bisa di bilang banyak juga. ya mungkin untuk saat ini baru ini aja sih, selebih nya udah aman dan bisa dijalankan juga.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W4.T2.3
- **Status:** done
- **Capaian:** jawaban:
1. dari yang saya amati `onMounted` cuma dipanggil sekali aja pas pertama kali halaman dibuka. pas pindah dari produk 1 ke produk 2 lewat link, `onMounted` gak dipanggil ulang. awalnya datanya ada nyangkut di produk 1, tapi pas diakalin pakai `computed`, datanya baru mau berubah otomatis mengikuti ID baru.

2. `Vue Router` ga buat otomatis karna dia menghemat memori dan performa. Vue ngeliat komponennya kan sama aja `(ujiT23.vue)`, jadi daripada dibongkar terus dipasang lagi dari nol, mending komponen yang udah ada di layar dipakai ulang (reuse).

3. saya cari caranya dan ketemu, caranya kita pakai `computed`. jadi pencarian data produknya dibungkus pakai `computed`. pas `ID` di URL nya berubah, `computed` bakal langsung ngerespon dan narik data baru, jadi tampilan di layar otomatis berubah sesuai produk baru tanpa komponennya harus dibikin ulang dari nol.
- **Kesulitan:** jujur aja emang task minggu ini cukup rumit yak, jadi pada saat percobaan masih ada kesalahan, sempat bingung kenapa datanya nyangkut padahal URL udah ganti, tapi paham alur kerjanya waktu tau konsep reuse komponen.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W4.T2.4
- **Status:** done
- **Capaian:** saya udah kerjain 3 putaran T2.4. di Putaran 1 udah beres simulasi simpan form yang otomatis pindah ke halaman sukses pake `router.push`. Putaran 2 sukses bikin fitur cari barang yang filter nya nempel di URL pake `query params` biar bisa di share. Putaran 3 juga udah digabungin `router.push` sama `query` sekaligus dalam 1 tombol. semuanya juga udah dirapiin pake konsep *nested routes* di `T2.4-main.vue` biar navigasi tiap putarannya dalam 1 halaman aja dan jadi lebih rapi.
- **Kesulitan:** pada saat saya mengerjakan putaran 1 2 dan 3, ada masalah dengan component anak pada file, jadi waktu di debugging dia jalan tapi gak nampilin hasil nya dan di devtools menampilkan eror juga. dan beberapa kali error dan tampilan *blank* akibat ketidakcocokan *path* URL antara pendaftaran *nested route* di `router/index.js` (menggunakan format garis miring `/t24/p1`, `/t24/p2`) dengan pemanggilan `router.push` dan `<router-link>` di komponen yang masih menggunakan format strip (`/t24-p1`, `/t24-p2`). dan tadi waktu ngerjain juga sempat terjadi saat mengarahkan kondisi `v-else-if` di `TaskW4.vue` agar komponen `<router-view />` untuk T2.4 bisa merender halaman utama beserta anak-anak putarannya dengan benar. cukup lama juga saya memperbaiki bug atau eror nya, dan ini udah selesai dan udah di fix
<!-- ENTRY END -->

---

## 2026-10-07

<!-- ENTRY START -->

### Task: M3.W4.T2.5
- **Status:** done
- **Capaian:** jawaban =
1. bedanya itu kalau `<router-link>` dia itu gak akan ke reload waktu kita masuk ke halaman, dia mindahin komponen tanpa reload browser, jadinya jauh lebih cepat. kalau `<a href="...">` dia bakal reload 1 halaman atau `refresh page` lah, jadi peforma nya sedikit lambat karna dia harus refresh page dulu 

2. cara bacanya itu parameter dinamis (`:id`) dari URL di dalam komponen tujuan itu dia bergantung pada framework atau library routing yang kita pakai. dan dengan manggil tool bawaan Vue Router `useRoute()`, habis itu dia ambil nilainya lewat `route.params.id`. parameter `:id` ini kaya "nomor plat/identitas" yang nempel di alamat URL (misal /produk/12), nah fungsi `useRoute()` ini yang kerjanya nangkap angka 12 itu tadi di dalam kodingan biar komponen Vue tau data mana yang harus ditampilkan ke layar.

3. component nya gak dibuat ulang dari awal, karna Vue ini dia pasti pakai ulang `(reuse)` komponen yang ada. jadi `onMounted()` cuma jalan sekali pas pertama dibuka, jadi kalau pindah ke /produk/2 dia gak bakal dipanggil ulang dan harus dipantau pakai `watch()`.

4. bedanya itu `Route params` itu untuk menentukan objek/halaman spesifik dan wajib (cocoknya buat halaman detail barang), kalau `query params` itu sifatnya opsional jadi cocok buat filter pencarian yang link nya bisa di share ke orang lain.

5. saya bakal pakai `router.push()` kalau saya mau pindah halaman pakai logika dari kodingan/JS
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M3.W4.T3
- **Status:** done
- **Capaian:** jadi saya udah buat dan migrasiin Todo List minggu lalu pakai Vue Router minggu kali ini, saya udah buat folder dan beberapa file nya (`FilterBar.vue, TodoList.vue`) itu saya copas aja dari minggu lalu tapi dikasih sedikit perubahan, dan saya juga buat file `InputCustom.vue, TodoDetail.vue, TodoMain.vue, TodoStore.js` dan udah saya hubungin juga ke `index.js`, untuk `index.js` nya saya pakai dari task T1.1 yang awal awal disuruh install Vue Router, jadi saya rasa itu akan menjadi induk nya (kalau minggu depan bisa aja saya buat folder baru untuk task minggu depan biar path folder rapi sesuai bulan dan minggu nya, jadi ga masuk ke task minggu dan bulan lainnya). disini Todo List lama udah saya buat multi-halaman berbasis Vue Router 4 di folder `T3-W4`, data untuk Todonya itu ada di `todoStore.js` (*shared state*) pake `ref`. di halaman utama (`TodoMain.vue`) dipake buat nampilin daftar tugas, saya juga udah buat search pake *debounce*, dan filter kategori, nah untuk halaman detail (`TodoDetail.vue`) udah pake *dynamic route* (`/todo/:id`), form edit udah **Custom `v-model`** (`InputCustom.vue`) buat gantiin `prompt()`. pindah halaman juga udah oke karna pakai *auto-redirect* balik ke halaman utama via `router.push('/todo')`, untuk masalah *component reuse* udah pakai `watch()` pada `route.params.id` jadi waktu pindah pindah detail task datanya ikut berubah tanpa reload. udah saya PR juga. link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/16]
- **Kesulitan:** waktu awal pas daftarin route di `router/index.js` ada error *Failed to resolve import* dari Vite. masalahnya cuma di penulisan *relative path* yang kurang keluar folder, saya lupa nambahin `../../`. setelah path dari folder `T2-W4/router/` ke `T3-W4/` dibenerin, akhirnya aplikasinya bisa jalan dengan lancar. pada juga waktu buat kode nya masih bingung awal awal untuk buat kode dan penempatan kode nya, jadi waktu kerjain juga ada beberapa bug juga karna kesalahan pemanggilan fungsi dan variabel nya, cuma udah di fix juga.
<!-- ENTRY END -->

---

## 2026-10-08

<!-- ENTRY START -->

### Task: M3.W4.T4
- **Status:** done
- **Capaian:** jadi saya udah kerjakan T4 ini dan saya ilih Opsi A, kenapa saya pilih opsi A? karna menurut saya ini lumayan cukup mudah (sepertinya) untuk saya, dan karna task ini seperti nya mirip mirip seperti yang saya buat sebelum sebelum nya. jadi yang saya buat ini T4 MiniApp, disini dia lokasinya ada di [../Task.M3-W4/T4-W4], didalam nya ada beberapa file untuk pengerjaan T4 MiniApp ini, jadi karna ini pertama kali nya untuk minggu ini dan seterusnya juga pasti ada, jadi saya buatlah dengan sistem dia menarik `component`. jadi ada beebrapa file `T4-Main.vue` sebagai halaman awal untuk task ini, `T1-Grup.vue` dan `T2-Grup.vue` untuk halaman penampil task task yang udah ada sebelum nya, jadi 2 file nya itu mereka menarik component yang udah ada dan di tamilkan ulang di halaman, khusus task `T2.2, T2.3` ini dia sedikit berbeda sistem nya, karna 2 task itu mereka punya routing sendiri atau punya navigasi sendiri, jadi kalau asal panggil aja dia akan bentrok dengan routing T4 ini. nah jadi di T4 ini saya buat kalau tombol di klik mereka kehalaman task yang di pilih, jujur gatau udah bener atau ngga nya. udah di PR juga dan commit rapi, link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/17]
- **Kesulitan:** pada awal awal pengerjaan saya ga ngerti apa maksudnya dengan task ini, tapi saya baca baca dan tanya ai, awal nya saya kira cuma membuat miniApp biasanya, cuma saya rasa bukan sesimpel itu, yang saya pahamin dari membaca task nya dia minta 1 aplikasi lagi untuk semua task yang ada, jadi dari `T1.1 - T3` lah anggapan nya digabungin dan di jadikan 1 halaman aja, yang dimana halaman nya itu ada tombol navigasi dan menggunakan `nested routing` biar tetap sesuai dengan task minggu ini. dan yap sekarang udah selesai (saya rasa) dan walau udah selesai masih banyak kekurangan nya dan bisa aja saya rasa jauh dari yang di minta modul, ya segini aja lah dulu, ini aja cukup sulit, task task pada minggu ini emang sulit dari pada minggu sebelum sebelum nya.
<!-- ENTRY END -->

---

## 2026-10-09

<!-- ENTRY START -->

### Task: M3.W4.T5
- **Status:** done
- **Capaian:** [ceritakan demo multi-halaman + mini app/laporan, penjelasan dynamic route param, hasil modifikasi dadakan, refleksi Bulan 3]
- **Kesulitan:** [jujur aja]
<!-- ENTRY END -->

---

# Bulan 4

## 2026-10-13 // Bulan 4 - Minggu 1

<!-- ENTRY START -->

### Task: M4.W1.T1.1
- **Status:** done
- **Capaian:** saya udah install Pinia dan udah saya daftarin ke main.js. saya buat 3 putaran store pakai Composition API style (`defineStore` dengan `ref`) karna syntax nya konsisten dan intuitif kaya script setup Vue 3. di putaran 1 saya itu buat counterStore.js (1 data angka), putaran 2 buat userStore.js (>1 data properti user), dan putaran 3 saya buat produkStore.js (data kompleks array of objects). seluruh storenya udah dipanggil di komponen T1.1-W1.vue dan ditampilkan lewat navigasi App.vue yang udah dirapikan.
- **Kesulitan:** pada awal awal saya mau kerjakan task minggu ini, saya sedikit bingung soal penataan lokasi foldernya, saya cari tau dan saya buat aja folder baru dengan nama `Task.M4-W1` di dalam folder components, jadi folder sejajar dengan folder minggu sebelum nya. waktu saya mau kerjain dari putaran 1 saya bingung ini gimana, tapi udah saya daftarin juga, saya buat stores untuk mendaftarin task yang disuruh tiap putaran. masih sedikit bingung tapi menurut saya wajar karna ini baru awal awal pengerjaan task minggu ini.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W1.T2.1
- **Status:** done
- **Capaian:** saya udah buat 3 getters dengan pakai data js untuk T1.1 yang udah du update dan disesuaikan dengan pengerjaan task T2.1. nah jadi saya buat `3 putaran getters` (computed di dalam store Pinia). pada putaran 1 saya buat getter sederhana `totalJenisProduk` di `produkStore.js` untuk hitung panjang array produk. di putaran 2 buat getter `profilLengkap` di `userStore.js` yang menggabungin beberapa properti state `(nama, peran, statusAktif)` jadi satu kalimat aja. dan di putaran 3 getter `ringkasanToko` yang manggil getter lain `(totalJenisProduk dan totalStokBarang)` untuk nyusun ringkasan data toko. udah saya coba dan berhasil nampil.
- **Kesulitan:** sempat bingung logika cara kerja getters yang dipanggil di Vue component tanpa tanda kurung, serta bagaimana satu getter bisa mengambil hasil dari getter lainnya. saya coba per putaran dan dibuatkan tab navigasi per task, jadi paham lah soal getters ini.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W1.T2.2
- **Status:** done
- **Capaian:** udah saya kerjakan untuk T2.2 ini, diputaran 1 saya membuat action sederhana `tambah()` pada `counterStore.js` untuk menambah angka state. Putaran 2 membuat action `gantiProfil()` pada `userStore.js` yang ngubah lebih dari satu properti state (nama dan peran) sekaligus dalam satu pemanggilan. Putaran 3 membuat action async `muatDataDariServer()` pada `produkStore.js` menggunakan `setTimeout` untuk mensimulasikan proses memuat data dari server selama 2 detik beserta status loading, yang kemudian dipanggil secara otomatis melalui lifecycle hook `onMounted()`.
- **Kesulitan:** waktu mau kerjain task ini ada bingung dikit soalnya kayak mana konsep `async/await` dan `setTimeout` bisa diintegrasikan ke dalam Pinia action dan pemanggilannya dari `onMounted()`, saya tanya ai dan minta bantukan dikit, jadi sekarang udah sedikit paham dan tau bagaimana cara panggil dan integresikan nya.
<!-- ENTRY END -->

---

## 2026-10-14

<!-- ENTRY START -->

### Task: M4.W1.T2.3
- **Status:** done
- **Capaian:** jawaban:
1. bedanya hasil akses lewat `destructuring` biasa `(const { jumlah } = store)`, dia cuma ngambil nilai angkanya doang waktu pertama kali dipanggil, tapi sambungan otomatisnya `(reactivity)` langsung putus. buktinya itu pas tombol 1 dipencet, di DevTools console nilai asli store udah naik ke 3 atau 5, tapi tampilan di layar tetep stak di angka 0. tapi kalau kita panggil langsung `store.namaProperti`, koneksinya tetep terhubung, jadi pas nilainya berubah, tampilan di layar otomatis langsung nambah.

2. hasil dari pengamatan saya itu masalahnya bisa dibilang sama persis dan alirannya gak ada bedanya. soalnya `reactive()` di M3 maupun `store Pinia` itu dia sama sama dibungkus pakai `Proxy object` sama Vue. kalau kita cabut variabelnya pakai destructuring biasa, variabelnya jadi keluar dari objek pembungkus Proxy nya, Vue jadinya gak bisa lagi mantau (track) kalau ada perubahan nilai.

3. saya cari tau dan saya dapatkan jawaban kalua fungsi dari `storeToRefs()` Pinia itu untuk jadi alat penolong resmi dari Pinia buat ngebungkus ulang properti state atau getters jadi ref terpisah waktu di destructure. waktu dicoba di Kotak 3 `(const { jumlah } = storeToRefs(counterStore))`, ini memperbaiki masalahnya. nilai angkanya langsung ikut nambah dan sinkron sama Uji coba 2 di layar pas tombolnya dipencet.

4. menurut saya `actions` ga perlu di bungkus sama `storeToRefs()` itu karna action itu isi nya fungsi, bukan data nilai angka/teks yang bisa diubah ubah `(reactive state)`. kode fungsikan sifatnya tetep dan gak perlu dipantau perubahannya sama Vue. pas dicoba destructure fungsi tambah langsung dari store `(const { tambah } = counterStore)`, fungsinya tetep bisa dipanggil normal dan bisa nambahin angka dan gaada masalah.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W1.T2.4
- **Status:** done
- **Capaian:** jawaban:
1. perbedaan antara ke 3 itu, kalau `state` itu tempat menyimpan data reaktif utama. kalau `getters` itu dia itu mesin hitung otomatisnya yang ngolah data mentah tadi (mirip kalkulator). dan `action` itu tombol atau fungsi untuk mengubah atau ngolah `state`(buat nambah, ngurangin, atau ngambil data baru dari luar.)

2. dia disebut mirip `computed()` karna dia punya cara kerja yang sama kaya `computed()`

3. yang terjadi pasti akan kehilangan sifat reaktivitasnya `(reactivity)`. dia akan berubah jadi variabel `JavaScript` biasa.

4. karna `action` itu cuma berisi fungsi bukan berisi data atau objek state yang bisa berubah ubah

5. keuntungannya terstruktur dan gampang diakses dari komponen mana aja secara terpusat tanpa ribet. Pinia udah terintegrasi penuh sama Vue DevTools, jadi kita bisa langsung pantau perubahan data, getters, dan log actionsnya secara real-time.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W1.T3
- **Status:** done
- **Capaian:** saya udah buat refactor total TodoList dari store JS manual `ref()` lama di M3 ke Pinia store resmi di M4. saya pindahin `daftarTodo` jadi state utama, logic filter kategori, pencarian, dan pencarian ID jadi getters (`todoTersaring`, `daftarKategoriComputed`, `getTodoById`), damn semua fungsi CRUD (`tambahTodo`, `toggleSelesai`, `updateTodo`, `hapusTodo`) jadi actions Pinia. habis itu juga udah mendaftarin route terpisah `/todo-m4` dan `/todo-m4/:id` di `router/index.js` dan gak ada mengganggu ToDo List lama, saya juga menambhakan tombol reset url pada TodoList minggu ini biar di address bar nya menjadi bersih lagi `(localhost:5173)`, link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/18].
- **Kesulitan:** Waktu saya kerjain, ya seperti biasanya pasti awal awal bingung untuk membuat file dan path nya. dan pada saat saya mengerjakan ada eror build di Vite karna salah relative path saat import file M4 di `index.js` yang kurang mundur folder (`../../../`), dan sempat bingung kenapa tombol Edit/Detail gak mau berfungsi dan berpindah tampilan saat dites di dalam tab `TaskM4W1` karna route ID belum di watch dan belum dipanggil komponen `TodoDetail` nya secara kondisional. 
<!-- ENTRY END -->

---

## 2026-10-15

<!-- ENTRY START -->

### Task: M4.W1.T4
- **Status:** done
- **Capaian:** saya pilih untuk coba buat Mini App Kasir Sederhana pakai Pinia store (`kasirStore.js`) di folder `T4-W1` untuk mendemokan langsung penerapan State (`daftarBarang` dan `keranjang`), Getters (`totalHarga` dan `totalItem`), serta Actions (`tambahKeKeranjang` dan `resetKeranjang`). saya milih bentuk Mini App ini agar konsep state management Pinia bisa diuji secara visual dan interaktif dalam satu halaman UI kasir toko sederhana. dan menurut saya ini lebih gampang untuk di jelasin, saya juga buat sebenarnya untuk laporan nya, cuma saya rasa kurang sesusai atau tidak cocok lah, jadi saya pilih untuk buat miniApp aja jadinya. link [https://github.com/sidrive/pkl-miftahul-progress/pull/19]
- **Kesulitan:** sejauh ini waktu membuat miniApp nya masih aman aja dan ga ada kendala.
<!-- ENTRY END -->

---

## 2026-10-16

<!-- ENTRY START -->

### Task: M4.W1.T5
- **Status:** done
- **Capaian:** udah melakukan demo kepada mentor dan menunjukkan hasilnya, bisa menjelaskan getters, state, dan action kepada mentor sambil menunjukkan hasilnya di web. udah update miniApp kasir nya juga, link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/20]
- **Kesulitan:** evaluasi mingguan berjalan dengan baik.
<!-- ENTRY END -->

---

## 2026-10-19 // Minggu 2

<!-- ENTRY START -->

### Task: M4.W2.T1.1
- **Status:** done
- **Capaian:** saya udah buat token warna, spacing, dan typography di `tokens.css`. token warna dipakai untuk mengatur warna teks, background, dan tombol. token spacingnya saya pakai untuk ngatur padding, margin, dan border radius. Token typography dipakai untuk mengatur ukuran dan ketebalan font di komponen `Task.T1.1.vue`.
- **Kesulitan:** waktu awal awal masih perlu menyesuaikan nama token font-weight supaya sesuai dengan ketentuan task. udah diperbaiki, penggunaan token di komponen sudah sesuai. dan waktu awal awal ga tau soal (`xs`, `sm`, `md`, `lg`, `xl`), cuma rupanya ini sama aja kaya ukurn baju.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T1.2
- **Status:** done
- **Capaian:** jawaban:
1. secara tampilan hamper tidak ada perubahaan setelah saya refactor ini, tapi ada sedikit perubahan pada tampilan tentang, dan kontak.

2. pasti beda jauh banget effort nya. kalua kita pakai token, ganti warna brand di 50 tempat tinggal ubah 1 baris kode `--color-navy-500` di tokens.css dan kelar langsung berubah. tapi kalau tanpa token (masih hardcode), harus nyari dan ngedit manual satu per satu di 50 file berbeda yang makan waktu lama dan rawan ada yang kelewatan.

3. keuntungan lain nya yaitu buat kode lebih rapi dan konsisten, karna warna, spacing, dan ukuran font disimpan di satu tempat. jadi kalau ada perubahan desain, kita lebih mudah mengaturnya dan gak perlu ngubah banyak bagian kode secara manual.
- **Kesulitan:** pada saat saya mau ubah dari hardcode menjadi tokens ada beberapa masalah dan bug tampilan yang tidak sesuai seperti ukuran berubah, warna beda, tampilan rusak dll nya. sedikit membingungkan juga soalnya ini baru pertama coba pakai tokens. ada kesulitan juga waktu menyesuaikan warna panel lama biar pas sama skala warna token grey, tapi udah diatur pake `--color-grey-500` tampilannya langsung pas dan rapi.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T1.3
- **Status:** done
- **Capaian:** jawaban:
1. `CSS custom property itu` design token itu variabel terpusat di CSS buat nyimpan nilai desain kayak warna, spacing, atau font dll nya, cara mendeklarasiin nya itu dimasukkan tanda `--` di dalam `:root`, contohnya `--color-grey-500: #6c757d;`

2. di namai kaya gitu untuk penamaannya netral dan fleksibel, di mana angka kecil melambangkan warna terang dan angka besar buat warna yang pekat/gelap.

3. kita harus manggil dan dengan cara menggunakan `var()`, contohnya `color: var(--color-grey-500);`. jadi warna teks akan ngikutin nilai yang udah disimpan di token.

4. Spacing atau jarak, contohnya `--spacing-md: 16px;`, supaya jarak antar elemen bisa digunakan secara konsisten.

5. dia gak bakal bikin program error/crash, tapi browser bakal ngabaiin baris CSS itu dan diam diam balik (fallback) ke nilai default browser atau nilai warisan dari elemen induknya.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T2.1
- **Status:** done
- **Capaian:** di Putaran 1 saya udah buat fungsi toggle dark mode pada komponen sederhana pakai pemetaan token `:root[data-theme="dark"]` di `tokens.css` dan manipulasi atribut `data-theme` pada root element `<html>`.di Putaran 2: saya saya buat box baru, tapi untuk tampilan nya masih mengambil dari putaran 1. di Putaran 3:saya udah buat saklar utama ke komponen tingkat atas (`App.vue`) untuk mengontrol tema seluruh aplikasi secara global, serta menambahkan integrasi `localStorage` agar preferensi tema pengguna tetap tersimpan dan tidak ter reset saat halaman di reload.
- **Kesulitan:** waktu awal awal pengerjaan putaran 3 kan kita harus mengubah tampilan App.vue, nah saya mengalami kendala pembagian scope saklar antara tombol di komponen anak dan saklar global di `App.vue` yang buat status `data-theme` bertabrakan. jadi di halaman Task T2.1 itu kan ada tombol untuk putaran 1 dan 2, nah tombol itu bocor dan bisa mengatur seluruh tampilan halaman, dan sekarang udah di fix dan berjalan normal, `disclaimer`: karna in tahap awal untuk bikin white/dark mode pada seluruh halaman (global), jadi masih ada beberapa komponen yang ikut putih juga, cuma gapapa ini tahapan awal.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T2.2
- **Status:** done
- **Capaian:** jawaban:
1. yang saya amati area yang pakai token CSS `(var(--color-surface)` dan `var(--color-text))` berubah warna secara responsif pas dark mode diaktifkan. nah tapi area yang warnanya ditulis hardcode `(#ffffff & #222222)` malah nyangkut dan tetap berwarna putih silau, bikin tampilan layoutnya jadi bocor dan merusak kontras visual.

2. karna tombol saklar itu ngubah nilai atribut/variabel di tingkat root (<html>). kaau misalnya ada 1 aja komponen yang style warnanya ditulis manual (hardcode), warna itu bakal cuek dan mengabaikan instruksi dari root, jadi bikin tampilan aplikasi jadi belang dan gagal dark mode secara menyeluruh.

3. yang bisa dilakukan itu manfaatin fitur pencarian global (Ctrl + Shift + F) di VS Code buat menyisir kode warna hex seperti #fff atau #222 di seluruh file project. atau bisa juga pakai aturan pengecekan otomatis (linter) di editor kode biar pas ada yang nulis warna manual/hardcode, kodenya langsung ditandai merah atau kena tegur sebelum di-commit.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-10-20

<!-- ENTRY START -->

### Task: M4.W2.T2.3
- **Status:** done
- **Capaian:** jawaban:
1. kita bisa pakai JavaScript untuk mengubah atribut nya, kita pakai `document.documentElement.setAttribute('data-theme', 'dark')`, dan kalua mau ngebalikin kita mau menonaktifkan/balik ke light mode, tinggal hapus atributnya pakai `document.documentElement.removeAttribute('data-theme')`

2. kita pakai CSS variable (custom properties) lebih mudah karna komponen cuma perlu panggil variabel CSS yang sama (misal var(--color-bg)), jadi kodenya nggak perlu ditulis ulang dua kali. 

3. yang bakal terjadi komponen bakal nyangkut dan tetap pakai warna lama (misal tetap putih terang), karna warna hardcode mengabaikan instruksi perubahan variabel dari root <html>. tampilannya bisa jadi bocor dan merusak kontras visual.

4. biar kalau kita refresh halaman web dia tetap di mode yang udah kita setting (tetap di dark mode), dan gak balik ke awal.

5. caranya dengan kita pakai fitur pencarian global (Ctrl + Shift + F) di VS Code buat nyari/nyisir kode warna manual/hex seperti `#fff` atau `#222`, atau kita bisa langsung toggle dark mode di browser terus liat secara visual apakah ada bagian komponen yang nyangkut tetap terang di tengah mode gelap.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T3.1
- **Status:** done
- **Capaian:** jadi saya udah kerjakan task ini dan membuat 3 putaran, jadi yang saya buat itu nikin komponen `DsButton.vue` reusable pakai prop `variant` dengan 3 varian warna (`primary`, `secondary`, `danger`) berbasis token warna. di putaran ke 2 saya nambahin prop `size` untuk 3 varian ukuran (`small`, `medium`, `large`) pakai token spacing dan typography biar nilainya nggak di hardcode. dan terakhir saya menggabungkan semua prop sekaligus (`variant`, `size`, dan `disabled`) buat ngunci aksi tombol pas kondisi mati, terus diuji di halaman `Task.T3.1.vue`.
- **Kesulitan:** ada eror pada bagian 3 yang dimana posisi tombolnya sangat besar, dan rupanya masalahnya ada di style nya yang typo.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T3.2
- **Status:** done
- **Capaian:** saya pilih komponen DsCard, di putaran pertama saya bikin struktur dasar kartunya dulu yang udah terhubung ke token warna (`--color-surface`, `--color-border`) dan spacing. lanjut di putaran kedua, saya nambahin prop `variant` biar kartunya punya 2 pilihan gaya, `outlined` (pakai border tegas) sama `elevated` (pakai efek box-shadow biar kelihatan melayang). terakhir putaran ketiga, saya melengkapi kartunya dengan prop `hoverable` supaya pas kursor mouse diarahin ke atas kartu ada respons visual interaktif kayak kartunya terangkat dan bordernya berubah ke warna aksen.
- **Kesulitan:** ada sedikit bingung karna lebar kartunya besar sebelah pas di putaran ketiga, tapi ternyata cuma masalah Flexbox bawaan karena panjang teksnya beda.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T3.3
- **Status:** done
- **Capaian:** jawaban:
1. setelah saya hitung tombol yanga da jumlah nya itu sekitar 100 lebih (jika semua tombol di task ini di hitung), nah kalau semuanya pakai `DsButton` yang sama, untungnya kode CSS jadi jauh lebih bersih dan gak berulang ulang. selain itu tampilan semua tombol di seluruh aplikasi jadi konsisten secara otomatis tanpa perlu ngetik ulang style dari nol di tiap file.

2. kalau saya perlu ubah semua tombol, pakai DsButton `terpusat`, effortnya kecil karna kita cuma perlu ubah 1 baris kode di file `DsButton.vue` (atau di token CSS nya), semua tombol di seluruh aplikasi langsung berubah ikut style baru. beda kali kalau nulis style manual di tiap tempat, kita harus buka dan ganti kodenya satu per satu di puluhan file berbeda, yang makan waktu lama dan rawan ada tombol yang kelewatan/bocor.

3. kenapa itu pendekan lebih baik, karna struktur dasar `HTML` dan logika tombol itu sebenarnya sama persis, yang beda cuma warna atau ukurannya aja. mending pakai props biar cukup 1 file aja `(DsButton.vue)`. kalau kita bikin file terpisah per varian (ada `DsButtonPrimary.vue`, `DsButtonSecondary.vue`, `DsButtonDanger.vue`), nanti filenya jadi kebanyakan dan kodenya cuma mengulang doang. waktu pas mau ngubah sesuatu, malah ribet sendiri karena harus buka dan ngedit banyak file satu per satu.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-10-21

<!-- ENTRY START -->

### Task: M4.W2.T3.4
- **Status:** done
- **Capaian:** jawaban:
1. karna struktur dasar tombolnya sama persis. kalua kita bikin file terpisah per varian, nanti kodenya cuma copas doang dan bikin file di project jadi kebanyakan. pakai props bikin kode jauh lebih efisien karna cukup 1 file terpusat (`DsButton.vue`) yang tampilannya dinamis ngikutin nilai props yang dikirim dari parent.

2. keuntungannya yaitu pertama bikin tampilan aplikasi jadi sama dan konsisten di semua halaman tanpa ada yang beda sendiri. yang kedua bikin kodingan jauh lebih gampang di maintain, jadi pas ada perubahan desain kita tinggal edit di 1 file komponennya aja tanpa perlu ngedit manual satu per satu di tiap file.

3. cara nya kita pakai fitur `<slot />` di Vue. nah tag `<slot />` ini bertindak jadi lubang atau wadah kosong di dalam komponen yang bakal diisi sama teks atau elemen apa pun yang dikirim dari komponen parent.

4. pasangannya itu `prop modelValue` buat nampung nilai inputan yang dikirim dari parent, sama `emit update:modelValue` buat ngirim balik nilai terbarunya ke parent pas ada perubahan.

5. hubungannya antara design token dengan component `Ds*` itu ibarat variabel pusat penampung warna dan ukuran, nah kalau komponen `Ds*` itu cetakan bentuknya. pomponen wajib pakai token biar pas ada perubahan tema kayak fitur `Dark Mode` atau ganti warna utama, kita tinggal ganti nilai di file tokennya aja dan semua komponen Ds* otomatis ikut berubah tanpa perlu kita bongkar CSS komponennya lagi.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W2.T4
- **Status:** done
- **Capaian:** saya pilih kasiApp mini untuk di redesign, jadi saya disini mengganti semua struktur wadah panel dan tombol manual pakai komponen reusable `DsCard` dan `DsButton` (dengan varian `success` baru). nah semua nilai warna dan spacing hardcode yang lama udah saya dibersihkan dan saya hubungkan ke `tokens.css`, termasuk penambahan token warna khusus kasir (`--color-surface-kasir`, `--color-input-kasir`, `--color-mint-500`) biar warnanya presisi sama versi awal dan responsif pas toggle Dark Mode aktif. saya buat di branch `M4-W2/T4`, dan udah di commit juga dengan cukup rapi. Link PR [https://github.com/sidrive/pkl-miftahul-progress/pull/21].
- **Kesulitan:** ada kendala error pas nulis sintaks `@click` di tombol Beli dan sempat beda tone warna latar sama versi minggu 1 tapi udah di benerin. warna pada kasirApp ini awalnya beda dengan minggu lalu, bagian tombol nya juga beda, tapi udah di sesuaiin biar sama kaya minggu sebelum nya.
<!-- ENTRY END -->

---

## 2026-10-22

<!-- ENTRY START -->

### Task: M4.W2.T5
- **Status:** done
- **Capaian:** saya udah buat halaman "Mini Storybook" (`Task.T5.vue`) sebagai showcase terpusat seluruh komponen Design System `Ds*` (`DsButton` dan `DsCard`). dihalana ini menampilkan varian warna (`primary`, `secondary`, `danger`, `success`), ukuran (`small`, `medium`, `large`), state `disabled`, varian kartu `outlined`, serta varian kartu `interactive` dengan animasi hover terangkat. juga ada toggle switch Dark/Light Mode lokal di halaman T5. Link PR: [https://github.com/sidrive/pkl-miftahul-progress/pull/22]
- **Kesulitan:** saat pengerjaan ada masalah pas toggle mode karna temanya rubah seluruh aplikasi (`document.documentElement`), lalu waktu dibuat lokal sempat komponen `DsCard` dan teks di dalamnya gak mau ikut berubah warna Light Mode. udah di beresi siap scoping atribut `data-theme` secara lokal di kontainer T5 dan pakai CSS `:deep()` untuk override style `DsCard` serta animasi hovernya.
<!-- ENTRY END -->

---

## 2026-10-23

<!-- ENTRY START -->

### Task: M4.W2.T6
- **Status:** done
- **Capaian:** udah melakukan evaluasi mingguan dan melakukan demo storybook, udah melakukan modifikasi dadakan juga dengan mentor
- **Kesulitan:** selama proses evaluasi berjalan dengan lancar.
<!-- ENTRY END -->

---

## 2026-10-26 // Minggu 3

<!-- ENTRY START -->

### Task: M4.W3.T1.1
- **Status:** done
- **Capaian:** saya udah buat komponen reusable `DsInput.vue` yang fleksibel dengan custom `v-model` serta pemisahan logika validasi di parent component. di putaran 1 (tipe `text` dengan validasi wajib diisi), putaran 2 (tipe `number` dengan validasi rentang min 0 dan max 10.000.000), dan putaran 3 (tipe `password` dengan validasi minimal 6 karakter dan wajib kombinasi huruf dan angka).
- **Kesulitan:** tampilan halaman Task T1.1 waktu white mode dia malah tidak kelihatan tulisan dan kolom nya, cuma dah saya perbaiki dan udah nampil sesuai mode yang di setting.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W3.T1.2
- **Status:** done
- **Capaian:** saya udah bikin komponen reusable `DsSelect.vue` yang fleksibel pakai custom `v-model` dan prop `options` berformat array of object. udah saya buat dalam 3 putaran. di Putaran 1 (dropdown Kategori Produk sederhana), Putaran 2 (dropdown kedua dengan topik beda saya pakai Metode Pembayaran), dan Putaran 3 (dropdown dengan placeholder `"Pilih salah satu..."` yang diset disabled & invalid, lengkap pakai validasi error kalau belum dipilih).
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W3.T1.3
- **Status:** done
- **Capaian:** jawaban:
1. jadi alurnya itu sebenarnya `DsInput` atau `DsSelect` itu gak tahu sendiri kalau dirinya invalid. nah yang menentukan isinya valid atau ngga dan apa teks pesan errornya itu parent component. `Field DsInput/DsSelect` cuma bertugas buat nampilin pesan error tersebut waktu `props.error` diisi oleh parent ketika fungsi validasi di parent dijalankan.

2. kalau ukita submit form kosong fungsi submit di parent ngecek datanya dan nemuin kalau isinya kosong. parent langsung ngisi variabel error. nanti hasilnya muncul teks error warna merah di bawah kolom input, garis border input berubah jadi merah, dan proses submit terhenti (form "nyangkut" alias batal tersubmit sampai datanya diisi dengan benar).

3. kerugiannya itu komponen `DsInput` jadi kaku dan gak reusable lagi. misalnya di Form A input nama itu wajib diisi, tapi di Form B input nama itu cuma opsional. kalau logikanya ditaruh di dalam `DsInput`, kita bakal kerepotan bikin `v-if` atau lempar lempar prop aturan yang makin banyak dan bikin kodingan di dalam DsInput jadi semrawut.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W3.T1.4
- **Status:** done
- **Capaian:** jawaban:
1. `DsInput` perlu `v-model` karna props di Vue itu sifatnya one-way data flow (cuma bisa dibaca dari parent ke child). kalua kita cuma pakai props biasa, ketikan dari user di DsInput gak bakal bisa ngubah variabel state di parent. makanya butuh custom `v-model` (gabungan :value dan $emit('update:modelValue')) biar datanya bisa sinkron dua arah.

2. yang menentukan itu parent dan bukan component itu sendiri.

3. beda diantara kedua nya yaitu `DsSelect` udah kita bungkus jadi komponen reusable yang udah lengkap ada label, penampung pesan error, styling token (Light/Dark mode), dan integrasi `v-model` otomatis. kalau <select> native biasa, kita harus ngerakit styling dan pesan error-nya dari nol lagi tiap kali mau pakai di form lain

4. karna opsi placeholder itu cuma petunjuk visual buat user, bukan data/pilihan asli yang sah. kalau dianggap valid, sistem bakal ngirim string kosong/default yang bikin data di database jadi kacau.

5. keuntungannya adalah komponen input jadi sangat fleksibel dan reusable di berbagai form,
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-10-27

<!-- ENTRY START -->

### Task: M4.W3.T2.1
- **Status:** done
- **Capaian:** udah saya buat komponen reusable `DsBadge.vue` untuk nampilin tag status warna secara dinamis pakai teknik Object Mapping (`warnaPerStatus[status]`) dan ga perlu `v-if/v-else-if` berantai. udah saya buat dalam 3 putaran pengujian. Putaran 1 (2 status akun: aktif dan nonaktif), Putaran 2 (status pesanan topik beda: diproses, selesai, dibatalkan), dan Putaran 3 (4 varian status stok barang sekaligus: melimpah, menipis, habis, dan indent).
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W3.T2.2
- **Status:** done
- **Capaian:** udah saya kerjakan task T2.2, jadi disini saya menerapkan pola penanganan state asynchronous (Loading, Empty, dan Error State) pakai kondisional `v-if`, `v-else-if`, dan `v-else` pada Vue.js. saya buat di 3 putaran, `Putaran 1` (simulasi delay fetch 1.5 detik untuk daftar kategori produk), `Putaran 2` (simulasi delay fetch riwayat transaksi yang mengembalikan data kosong untuk menguji tampilan empty state), dan `Putaran 3` (menambahkan state error terpisah dengan pesan kesalahan yang jelas saat simulasi fetch gagal/reject, lengkap dengan tombol toggle pengetesan).
- **Kesulitan:** waktu pengerjaan ada eror pada putaran ke 3, dimana tampilan tidak nampil dihalaman web, udah diperbaiki dan muncul lagi eror dimana loading nya tidak muncul. tapi udah saya perbaiki dan berjalan dengan aman.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W3.T2.3
- **Status:** done
- **Capaian:** jawaban:
1. dari yang saya amati state for -nya ternyata nyangkut, jadi dari mode edit sebelumnya (seperti nama "Budi Perkasa") dan teks error merah validasinya masih nempel dan muncul lagi pas kita buka modal dalam mode tambah data baru.

2. karna di balik layar Vue itu gak tau maksud berubah dari edit ke tambah. Vue cuma ngeliat komponen yang terpasang di Virtual DOM itu masih komponen yang sama `(FormProdukModal)`, jadi Vue milih untuk menggunakan kembali (reuse) instance komponen yang udah ada demi efisiensi performa tanpa me recreate atau mereset state `ref()` di dalamnya dari nol.

3. cara mengatasinya yang paling simpel adalah pakai trik `:key` dinamis pada komponen modalnya. dengan kita masang `:key="modeModal + (dataAwalEdit?.nama || '')"`, tiap kali mode atau dataAwal berubah, Vue bakal nganggap itu sebagai komponen baru, menghancurkan instance lama, dan membuat ulang (remount) komponen dari nol. hasilnya seluruh state `ref()` otomatis reset bersih tanpa perlu ngoding reset manual satu per satu pakai watch.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-10-28

<!-- ENTRY START -->

### Task: M4.W3.T2.4
- **Status:** done
- **Capaian:** jawaban:
1. dia pakai object mapping biar kodenya lebih ringkas, rapi, dan modular. kalau pilihan statusnya nambah banyak, kita tinggal nambah key baru di dalam objek tanpa perlu ngotak ngatik elemen HTML di templatenya.

2. `empty state` berarti sistem bekerja dengan normal tapi gak ada konten untuk ditampilkan, sedangkan `error state` berarti sistem mengalami gangguan atau kegagalan teknis.

3. yang bakal terjadi ke user nya itu `state pollution` (state nyangkut), jadi isi ketikan dan pesan error dari sesi edit sebelumnya bakal ikut terbawa pas user mau nambah data baru. ini bisa bikin user malah nyimpan data lama dan bukan data baru

4. cara pertama kita pakai atribut `:key`, dan cara kedua kita pakai `watch` pada props untuk mereset state internal secara manual.

5. `:key` yang berbeda bisa memaksa Vue untuk membuat ulang component dari nol karena Vue menggunakan nilai key sebagai identitas unik untuk melacak komponen di dalam Virtual DOM.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W3.T3
- **Status:** done
- **Capaian:** jadi disini saya buat prototipe UI capstone, yaitu "Sistem Antrean & Status Pesanan Restoran / Kafe". saya gabungkan seluruh komponen UI Design System (`DsButton`, `DsCard`, `DsBadge`, `DsInput`, dan `DsSelect`). mengimplementasikan simulasi async fetch data pesanan dengan penanganan Loading State (delay 1.2 detik), Empty State, dan Error State (beserta tombol simulasi error). disini juga ada fitur filter status pesanan serta mengintegrasikan modal reusable `FormPesananModal.vue` untuk mode Tambah & Edit data. saya udah menerapkan trik `:key="keyModal"` (menggunakan `Date.now()`) jadi komponen modal ter remount dari awal dan masalah state nyangkut (state pollution) teratasi sepenuhnya. tampilan antarmuka juga sudah konsisten mendukung Light/Dark Mode menggunakan CSS variables token. Link PR: [https://github.com/sidrive/pkl-miftahul-progress/pull/23]
- **Kesulitan:** sempat mengalami kesalahan path import pada komponen `FormPesananModal.vue` dan peringatan unused import `DsInput` pada `Task.T3.vue`, tetapi berhasil dipahami arsitektur pemanggilannya. pada pengerjaan style masih ada beberapa yang eror awal nya, tampilan white mode masih menimpa teks pada halaman. tampilan card pada halaman tidak sesuai dan tidak senada.
<!-- ENTRY END -->

---

## 2026-10-29

<!-- ENTRY START -->

### Task: M4.W3.T4
- **Status:** done
- **Capaian:** udah saya buat laporan tertulis `M4.W3.T4 (T4-W3.md)` yang menjelaskan pemetaan komponen UI (`DsButton`, `DsCard`, `DsBadge`, `DsInput`, `DsSelect`) serta penanganan async state (Loading, Empty, Error) pada prototipe T3. dan juga menjelaskan implementasi nyata solusi trik `:key` dinamis `(Date.now())` pada `FormPesananModal.vue` untuk mencegah bug state pollution saat berganti antara mode tambah dan edit data.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-10-30

<!-- ENTRY START -->

### Task: M4.W3.T5
- **Status:** done
- **Capaian:** udah melakukan demo dan evaluasi minggu ini, mentor memberikan pertanyan dan bisa dijawab, dimita merubah tampilan juga bisa, evaluasi berjalan dengan lancar.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2 – 6 November 2026 // Minggu 4

<!-- ENTRY START -->

### Catatan: Tidak Masuk (Izin)

- **Status:** absen
- **Capaian:** Gazi tidak masuk sepanjang minggu ini (2–6 November 2026). Tidak ada task yang dikerjakan pada rentang tanggal ini — dicatat di sini supaya jelas ini bukan task yang terlewat/kelupaan, tapi memang tidak ada sesi kerja. Breakdown `M4.W4` (awalnya dijadwalkan mulai minggu ini sesuai roadmap) digeser ke minggu berikutnya (9–13 November 2026).
- **Kesulitan:** -
<!-- ENTRY END -->

# Bulan 5

## 2026-11-9 // Bulan 5 - Minggu 1

<!-- disini pengerjaan task minggu 4 bulan 4 karna izin TKA, dialihan kesini -->

<!-- ENTRY START -->

### Task: M4.W4.T1.1
- **Status:** done
- **Capaian:** jadi saya udah kerjakan Task T1.1 dalam 3 putaran (`useToggle` & `useCounter`). di putaran 1 saya membuktikan kalau `useToggle` menghasilkan state terpisah (isolated) di 2 komponen berbeda. putaran 2 saya buat buat `useCounter` fleksibel dengan parameter nilai awal dan step. putaran 3 gabungkan 2 composable sekaligus dalam 1 komponen (`useToggle` dan `useCounter` dengan fitur tambah, kurang, dan reset poin) tanpa bentrok.
- **Kesulitan:** ada terkendala error path import file karena beda letak folder komponen dengan file composable nya, cuma udah aman
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W4.T1.2
- **Status:** done
- **Capaian:** udah kerjakan 3 putaran pembuatan composable `useFetch` untuk ngurus status `loading`, `error`, dan data secara otomatis. di putaran 1 saya buat fetching data produk kasir. putaran 2 membuktikan reusability composable `useFetch` yang sama untuk fetching data kategori tanpa nulis ulang logic loading/error. putaran 3 saya menambahkan parameter dinamis (URL string) untuk manggil data promo voucher secara fleksibel.
- **Kesulitan:** waktu pengerjaan putaran 3, saya mengubah kode `useFetch.js` nya dan mengalami error `[object Object]` di Putaran 1 dan 2 jadi saya tambahkan parameter URL untuk Putaran 3, tapi udah aman karna saya nambahin pengecekan tipe data (`typeof sumberData === 'string'`) pada file `useFetch.js` biar bisa menangani data array maupun string URL secara fleksibel.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W4.T1.3
- **Status:** done
- **Capaian:** jawaban:
1. menurut saya cukup banyak ya, apa lagi harus cari satu satu. kalau semuanya ditulis manual satu satu di tiap komponen, masalah utamanya itu kodenya jadi `redundant` (banyak copas), file komponen jadi makin panjang/berantakan, dan kalau ada perubahan cara penanganan `loading` atau `error`, kita harus edit satu per satu file komponen yang ada

2. `persamaan` nya itu sama sama dibuat untuk mengejar `reusability` dan konsistensi biar gak perlu nulis hal yang sama berulang kali, nah untuk `bedanya` itu Komponen `Ds*` yang diekstrak itu tampilan UI / visual (kaya bentuk tombol, input, badge status), sedangkan `Composable` yang diekstrak itu logic / alur reaktifnya (kaya cara ngurus status loading, error, state counter, atau toggle) tanpa terikat pada tampilan HTML tertentu
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W4.T1.3
- **Status:** done
- **Capaian:** jawaban:
1. `composale` itu adalah fungsi JavaScript biasa yang di dalamnya pakai fitur reaktif Vue buat misahin logic reaktif biar bisa dipakai berulang kali. diawali dengan `use` karna udah jadi standar di Vue untuk menandai kalau fungsi itu `composable`

2. karna `useToggle()` bikin ref baru tiap kali dipanggil di komponen (isolated state). nah kalau `useKasirStore()` di Pinia cuma bikin 1 toko pusat yang dipakai bareng-bareng oleh semua komponen (shared state).

3. isi nya itu objek yang isinya state reaktif dan fungsi fungsi penangan `(actions)` buat merubah nilai state tersebut.

4. dia menerima parameter dengan fungsi JavaScript biasa.  contohnya `useCounter(nilaiAwal, step)` atau `useFetch(sumberData)`, jadi pas komponen manggil fungsinya, kita bisa mengoper nilai awal atau URL yang beda beda sesuai kebutuhan komponen itu.

5. logic penanganan validasi form (misalnya mengecek input kosong, email valid, atau hitung error validasi) yang kemarin sempat ditulis di Prototipe Antrean Pesanan `M4.W3`.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-10

<!-- ENTRY START -->

### Task: M4.W4.T2.1
- **Status:** done
- **Capaian:** jadi untuk pengerjaan task ini saya pilih composable `useDebounce()` yang saya kerjakan dalam 3 putaran, nah jadi di Putaran 1 saya menerapkan `useDebounce()` dengan durasi delay (500ms) pada input pencarian nama produk kasir, di Putaran 2 saya pakai ulang composable `useDebounce()` yang sama untuk topik berbeda, yaitu filter maksimum harga, nah terakhir Putaran 3 saya gabungkan `useDebounce()` dan `useFetch()` dalam 1 komponen untuk membuat fitur `search-as-you-type` produk kasir yang otomatis fetching data dan gak memberatkan server.
- **Kesulitan:** pada waktu pengerjaan putaran ke 3 waktu dibuka di web tampilan nya tidak nampil karena ada nya kesalahan waktu buat logic untuk sistem, cuma udah aman sekarang.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W4.T2.2
- **Status:** done
- **Capaian:** jawaban:
1. tampilan di web dia diam aja, tapi DevTools (F12) nilainya bertambah ngasih tau kalau fungsi `tambah()` berjalan, tapi tampilan HTML gak ngerespons perubahannya.

2. dia harus return gitu karna kalau kita return `nilai.value`, yang terkirim cuma angka biasa dan pembungkus reaktif `Vue` nya lepas. jadinya ikatan reaktifnya putus, jadi `Vue` gak tau kalau kodenya berubah dan tampilannya gak bakal berubah.

3. menurut saya ini kayanya sama deh, jadi pas di `reactive()` dan `Pinia store`, kalau kita asal destructure tanpa `storeToRefs`, nilai reaktifnya bakal lepas dan berubah jadi variabel biasa. bedanya cuma di lokasinya aja pas di `Pinia/reactive()` lepasnya pas kita buka/terima objek di komponen, sedangkan di composable ini lepasnya pas kita return nilainya dari dalam composable.

4. cara perbaiki nya itu kita tinggal buang `.value` di bagian return pada file `useHitungSesuatu.js`, diubah dari return `{ nilai: nilai.value, tambah }` jadi return `{ nilai, tambah }`.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W4.T2.3
- **Status:** done
- **Capaian:** jawaban:
1. dia butuh `watch()` karna `watch()` bertugas mantau perubahan inputan secara reaktif. kalau ada huruf baru yang diketik, `watch()` bakal langsung ngereset timer lama (clearTimeout) dan bikin timer hitung mundur baru `(setTimeout)`, jadi prosesnya nunggu kita selesai ngetik dulu.

2. yang bakal terjadi adalah yang terkirim cuma nilai biasa (primitif), bukan objek reaktif Vue. jadi akibatnya ikatan reaktifnya putus total, jadi pas nilainya berubah, tampilan di layar gak bakal ikut update (tetap diam).

3. hubungannya yaitu konsep dasarnya sama persis, yaitu bikin ikatan `reaktif Vue` jadi lepas dan berubah jadi variabel biasa. bedanya cuma di lokasi pas di `Pinia/reactive()` lepasnya pas kita destructure di komponen (makanya butuh storeToRefs), sedangkan di composable lepasnya pas kita return nilainya pake `.value` dari dalam composable.

4. jalan pas komponen yang memanggilnya di `mount` / di `unmount`, bukan pas composable nya didefinisikan. jadi lifecycle nya nempel ke komponen yang ngefetch/manggil composable itu.

5. contohnya yaitu fitur search-as-you-type di `Task T2.1 Putaran 3`, ngebuka fitur pencarian pakai kombinasi `useDebounce()` dan `useFetch()`.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-11

<!-- ENTRY START -->

### Task: M4.W4.T3
- **Status:** done
- **Capaian:** jadi di task ini saya udah lakuin refactoring miniApp Antrean Pesanan (`M4.W3`) dengan mengekstrak seluruh logika (CRUD pesanan, state filter status, simulasi async fetch data, sampai penanganan modal) ke dalam composable `useAntrean.js`. untuk pengerjaannya saya buat di branch `M4-W4/T3` dan udah di commit rapi bertahap. tampilannya tetap mirip dengan yang minggu lalu `M4.W3` pakai komponen Design System (`DsBadge`, `DsSelect`, `FormPesananModal`, `DsButton`, `DsCard`). link PR: [https://github.com/sidrive/pkl-miftahul-progress/pull/24]
- **Kesulitan:** ada sempat masalah terkendala error import path dari Vite gara gara salah menentukan posisi folder komponen UI punya minggu sebelumnya. dan ada beberapa eror waktu lagi buat logic kodenya karena ini gabungan juga, tapi udah di selesaikan.
<!-- ENTRY END -->

---

## 2026-11-12

<!-- ENTRY START -->

### Task: M4.W4.T4
- **Status:** done
- **Capaian:** ---
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M4.W4.T5
- **Status:** done
- **Capaian:** jadi pada task kali ini saya buat halaman showcase/demo interaktif (`Task.T5.vue`) yang menggabungin seluruh composable logic dari Minggu ini (`useToggle()`, `useCounter()`, `useFetch()`, `useDebounce()`, dan `useLocalStorage()`) dalam satu playground. halaman ini juga dilengkapin pakai section interaktif yang bisa langsung dicoba (saklar toggle, counter, fetch data promo, search bar debounce, dan textarea auto-save local storage) dan dilengkapi dengan section catatan tertulis ringkasan refactor composable `useAntrean.js` (T3) dan hasil observasi Vue 2 Options API vs Vue 3 & Vuex vs Pinia (T4). saya buat ini di branch `M4-W4/T5` dan di-commit rapi bertahap per fitur hingga perbaikan kontras UI. link PR: [https://github.com/sidrive/pkl-miftahul-progress/pull/25]
- **Kesulitan:** ada masalah visual di mana teks pada tombol, input box, dan beberapa tulisan gak nampak/samar karna warna teks bawaan bentrok dengan background dark mode/light mode browser. dan ada kesalahan juga waktu mau panggil `useFetch.js` karna logic dari T5 yang sempat salah, cuma udah aman.
<!-- ENTRY END -->

---

## 2026-11-13

<!-- ENTRY START -->

### Task: M4.W4.T6
- **Status:** done
- **Capaian:** udah melakuin demo composable dan menunjukkan hasil kerja minggu ini, waktu siap demo mentor menyuruh untuk merubah sedikit logic atau apa itu tapi bisa di kerjakan dengan aman.
- **Kesulitan:** aman tanpa adanya kendala.
<!-- ENTRY END -->

---

## 2026-11-16 // Minggu 2

<!-- disini pengerjaan task minggu 1 bulan 5 dialihan kesini -->

<!-- ENTRY START -->

### Task: M5.W1.T1.1
- **Status:** done
- **Capaian:** saya udah menyusun dokumen requirement awal untuk aplikasi SIMASET di file `submissions/M5.Project/simaset/REQUIREMENT.md` pada branch `M5-W1/T1.1`. di dalamnya udah ditentukan 2 peran pengguna utama (Admin IT untuk kelola master aset & pantau riwayat, serta Staff untuk pinjam/kembalikan aset), 6 fitur utama (Dashboard ringkasan, Daftar Aset dengan filter & search, Detail Aset, Kelola Data Aset, Peminjaman & Pengembalian, dan Riwayat Peminjaman), serta 2 aturan bisnis utama (aset berstatus dipinjam/maintenance tidak bisa dipinjam, dan aset yang sedang dipinjam tidak bisa dihapus)
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W1.T1.2
- **Status:** done
- **Capaian:** nah jadi disini saya udah buat wireframe kasar untuk 5 halaman utama aplikasi `SIMASET` pakai Figma. jadi halaman yang saya buat itu: `(1)` Dashboard Ringkasan dengan 4 kartu statistik dan tombol utama +Tambah, `(2)` Daftar Aset lengkap dengan kolom pencarian, dropdown filter status, dan tabel aset, `(3)` Detail Aset yang menampilkan informasi spesifikasi, riwayat peminjaman aset tersebut, serta hierarki tombol aksi utama (Pinjam) dan sekunder (Edit), `(4)` Form Tambah/Edit Aset dengan input field data aset dan tombol Simpan/Batal, `(5)` Halaman Riwayat Peminjaman untuk log transaksi. Di setiap frame juga sudah ditambahkan catatan awal untuk kondisi loading, empty, dan error state. link Figma: [https://www.figma.com/design/OaffvnKjMyHzaNRp11rPDZ/Untitled?node-id=0-1&t=WRXlbvGz7FeZkYdW-1].
- **Kesulitan:** karna ini pertama kali nya saya pakai figma jadi awal awal bingung gimana cara pakai dan buatnya, tapi setelah saya pelajari ini sebenarnya sama aja / hampirt kaya microsoft paint cuma lebih kompleks. nah di awal sempat bingung cara kerja pembuatan wireframe di Figma karena baru pertama kali menyusun 5 halaman sekaligus, tapi saya pekajari pelan pelan dan liat tutorialnya, nah jadi saya udah pahamlah cara pakai figma penggunaan Frame, Rectangle, Text, serta trik duplicate frame (Ctrl+D) untuk menjaga konsistensi navbar, proses pengerjaannya jadi jauh lebih cepat dan terarah.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W1.T1.3
- **Status:** done
- **Capaian:** jawaban:
1. jadi alurnya, pengguna mulai dari Dashboard untuk cek ringkasan jumlah aset, lalu masuk ke Daftar Aset untuk mencari dan memfilter barang yang statusnya Tersedia. nah setelah ketemu, klik Detail untuk ngecek kondisi barang di Detail Aset, lalu klik tombol utama Pinjam sampai transaksi tercatat di Riwayat Peminjaman. Urutan ini dibuat dari gambaran umum ke hal spesifik supaya pengguna bisa cek kondisi barang dulu sebelum melakukan peminjaman.

2. untuk aturan "aset yang sedang dipinjam tidak bisa dipinjam lagi", di wireframe halaman Detail Aset kalau status aset udah `[Dipinjam]`, tombol utama Pinjam dibuat `disabled` (abu-abu mati dan gak bisa diklik) atau berubah jadi tombol Tandai Dikembalikan. Jadi pelanggaran langsung dicegah dari tampilan UI sebelum pengguna sempat menekan tombol.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-17

<!-- ENTRY START -->

### Task: M5.W1.T2.1
- **Status:** done
- **Capaian:** saya udah buat setup awal project Vue 3 + Vite untuk aplikasi SIMASET di dalam `submissions/M5.Project/simaset`, menginstal `vue-router` dan `pinia`, serta mengonfigurasi file dasar `src/router/index.js` dan mendaftarkannya bersama Pinia di `src/main.js`.
- **Kesulitan:** untuk task ini belum ada kesulitan yang terlalu apa kali, tapi tadi waktu menjalankan `npm create vite@latest`, muncul peringatan bahwa folder `simaset` gak kosong karna udah berisi file dokumentasi dari T1 sebelumnya, tapi udah saya amanin dan udah aman.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W1.T2.2
- **Status:** done
- **Capaian:** jadi disii saya udah berhasil nyalin dan masang ulang 5 komponen UI reusable (`DsButton.vue`, `DsCard.vue`, `DsInput.vue`, `DsSelect.vue`, dan `DsBadge.vue`) dari folder latihan minggu sebelumnya (`CobaVue-M3/src/components/Task.M4-W2` dan `Task.M4-W3`) ke dalam folder `src/components/Ds/` di project `simaset`. nah selain itu, file `tokens.css` udah saya dipindahin juga ke `src/assets/tokens.css`, didaftarkan secara global di `src/main.js`, dan diuji rendernya di `App.vue` dan hasilnya semua styling warna dan spacing langsung berfungsi tanpa menulis ulang dari nol.
- **Kesulitan:** ada masalah pada path folder, jadi tadi sedikit bentrok karena path folder nya, dan perlu mengecek ulang letak file komponen karena terpisah di dua folder tugas yang berbeda (`Task.M4-W2` dan `Task.M4-W3`), sekarang udah aman dan bisa di run.
<!-- ENTRY END -->

---

## 2026-11-18

<!-- ENTRY START -->

### Task: M5.W1.T2.3
- **Status:** done
- **Capaian:** jawaban:
1. jadi yang saya pindahkan itu file komponen UI (`DsButton.vue`, `DsCard.vue`, `DsInput.vue`, `DsSelect.vue`, `DsBadge.vue`) dan file `tokens.css` bisa langsung di-copy-paste apa adanya ga perlu ngubah kode logika maupun styling di dalamnya.

2. kalau ada yang di sesuaikan itu cuma lokasi penempatan file dan path import nya aja. file `tokens.css` harus diimport secara global di src/`main.js`. file src/`style.css` bawaan Vite perlu dibersihkan/direset supaya gaya gelap bawaan template Vite gak bentrok dan bikin warna teks jadi putih samar di atas kartu.

3. jadi component/token itu di design reusable biar biar bisa flexible dipakai dimana aja, ini ngebuktiin kalau bikin komponen dan token secara reusable sejak awal itu emang kepake di dunia nyata. kita jadi hemat waktu karna gak perlu bikin ulang tombol, kartu, input, atau nentuin warna dari nol lagi.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-19

<!-- ENTRY START -->

### Task: M5.W1.T3
- **Status:** done
- **Capaian:** saya udahh nyusun laporan akhir `Minggu 1` yang menyambungkan alur dari requirement (`T1.1`), wireframe (`T1.2`), sampai hasil setup project (`T2.1`–`T2.2`) ke dalam satu file terpisah (`src/components/T3-W1.md`). Intinya, 5 layar wireframe di Figma dipetakan ke folder `src/views/` lewat `vue-router`, komponen UI berulangnya masuk ke `src/components/Ds/` pakai `tokens.css`, dan datanya nanti diatur di `Pinia`. nah untuk Minggu 2 (`M5.W2`), saya ngerjain kerangka navigasi dan fitur data master aset (Daftar Aset + Form Tambah/Edit Aset) duluan karna fitur lain kayak ringkasan Dashboard, filter, sama riwayat perawatan butuh data aset yang udah jalan dulu sebagai fondasinya.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-20

<!-- ENTRY START -->

### Task: M5.W1.T4
- **Status:** done
- **Capaian:** udah melakukan evaluasi mingguian, berjalan lancar dan menunjukkan hasil project minggu ini.
- **Kesulitan:** untuk bagian design tampilan aplikasi nya lebih di perbagus dan dibuat propesional, bisa cari dari referensi olsera app / yang lainnya.
<!-- ENTRY END -->

## 2026-11-23 // Minggu 3

<!-- Hari ini fokus perbaiki tamilan ui/ux figma -->

<!-- ENTRY START -->

### Task: M5.W3
- **Capaian:** buat tampilan aplikasi menjadi lebih profesional. link [https://www.figma.com/design/9PuC213x6611Kjzpwc9fEx/Untitled?node-id=0-1&p=f&t=s0IyZe56DwTpAYFN-0]
- **Kesulitan:** masih sedikit bingung dan kadang ada koponen yang tidak simetris, cuma udah dibuat simetris dan posisinya udah disesuaikan.
<!-- ENTRY END -->

---

## 2026-11-24

<!-- ENTRY START -->

### Task: M5.W3
- **Capaian:** melanjutkan membuat design aplikasi `SIMASET`.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-25

<!-- ENTRY START -->

### Task: M5.W3
- **Capaian:** membuat sedikit fitur prototype di figma, `SIMASET`.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W2.T1
- **Status:** done
- **Capaian:** jadi saya udah merubah sedikti banyak nya tamplan aplikasi simaset ini, yang awalnya tampilan nya bisa dibilang tidak bagus, sekarang udah saya sesuaikan dan saya perbagus tampilan nya. link final figma [https://www.figma.com/design/9PuC213x6611Kjzpwc9fEx/Untitled?node-id=0-1&p=f&t=jVs4Qe0EqDbx3maf-0]
- **Kesulitan:** masih perlu penyesuaian untuk memakai figma ini, waktu buat ada beberapa design yang tidak simetris, tapi udah di simetriskan.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W2.T1.1
- **Status:** done
- **Capaian:** beberapa perubahannya (saya sebutkan 3)
   1. Tombol utama vs sekunder lebih jelas - tombol seperti `+ Tambah Aset` dan `Simpan` dibuat biru solid (`#2563EB`), sedangkan tombol `Batal` dibuat putih polos dengan border tipis (memperbaiki **hierarki visual**).
   2. Warna dan layout seragam di semua halaman — sidebar gelap, topbar, ukuran kotak input, dan badge status (`Tersedia`, `Dipinjam`, `Maintenance`) disamakan di semua layar, termasuk latar modal peminjaman yang disesuaikan ke halaman Riwayat Peminjaman (memperbaiki **konsistensi**).
   3. Jarak kolom tabel dan form modal lebih simetris — posisi antar kolom tabel dan input di dalam modal diluruskan biar sejajar rapi dan nggak mepet (memperbaiki **kerapihan tata letak / spacing**).
- **Kesulitan:** menyesuaikan koordinat antar kolom supaya lurus sejajar dan nggak terlihat miring atau mepet.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W2.T2.1
- **Status:** done
- **Capaian:** jadi saya udah buat 5 file di dalam folder `src/views/` di dalam project `simaset` dan bikin 5 file halaman skeleton kosong sesuai wireframe (`DashboardView.vue`, `DaftarAsetView.vue`, `DetailAsetView.vue`, `FormAsetView.vue`, dan `RiwayatPeminjamanView.vue`).
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-26

<!-- ENTRY START -->

### Task: M5.W2.T2.2
- **Status:** done
- **Capaian:** jadi saya udah buat file layout utama `AppLayout.vue` di `src/layouts/` yang berisi sidebar gelap (`SIMASET` + menu navigasi `Dashboard`, `Daftar Aset`, `Riwayat Peminjaman`), topbar, dan area konten `<router-view />`. ii dalamnya juga udah dipasang komponen `DsBadge` untuk status aktif user dan `DsButton` untuk tombol `+ Tambah Aset`, habis itu dibuat responsif supaya konsisten dipakai di semua 5 halaman.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W2.T3.1
- **Status:** done
- **Capaian:** nah saya udah mendaftarin 5 route nyata di `src/router/index.js` (`/`, `/aset`, `/aset/tambah`, `/aset/:id`, dan `/riwayat`) untuk menggantikan placeholder lama yang masih ke `App.vue`, dan menghubunginnya pakai `<router-link>` di `AppLayout.vue` jadi semua halaman skeleton udah bisa diklik dan berpindah halaman secara langsung.
- **Kesulitan:** cuma perlu memastiin urutan route `/aset/tambah` diletakkan sebelum `/aset/:id` supaya gak bentrok waktu URL diakses.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W2.T3.2
- **Status:** done
- **Capaian:** jadi saya udah melakukan percobaan dan hasilnya gini :
1. iya dia tetap tercegah, dan memang gak bisa dipakai masuk, dan waktu saya coba ketik langsung alamat `/aset/tambah` secara manual di address bar browser juga tetap cegah dan langsung dilempar balik ke halaman Dashboard.

2. ini lebih aman karna kalau cuma menyembunyiin tombol atau link menu, user dengan role `staff` masih bisa ngetik URL `/aset/tambah` secara manual di address bar dan bisa masuk ke halaman. dengan pakai `router.beforeEach`, pengecekan role dilakukan langsung di jalur routing sebelum halaman dibuka, jadi tetap aman dan terblokir dari mana pun aksesnya dicoba.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-27

<!-- ENTRY START -->

### Task: M5.W2.T4
- **Status:** done
- **Capaian:** udah melakukan evaluasi dengan mentor, dan udah menampilkan design figma dan aplikasinya di web (aplikasi masih tahapan awal). revisi yang ditambahkan ada beberapa, yaitu:
1. menamnabahkan form login role
2. halaman modul karyawan divisi dll (nama, kode, alamat). menampilkan data karyawan
3. form karyawan. halaman / menu popup
4. status dikembalikan / detail (modul). perbaiki tampilan dan sistem nya kira kira untuk status pengembalian barang (popup atau bebas)
5. admin - administrasi karyawan (superadmin, admin). superadmin bisa akses ke semuanya, admin tidak seleluasa superadmin, staff terbatas.
link figma update [https://www.figma.com/design/9PuC213x6611Kjzpwc9fEx/Untitled?node-id=0-1&p=f&t=jVs4Qe0EqDbx3maf-0]
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-11-30 // Minggu 4

<!-- Pengerjaan task minggu ke 3 disini -->

<!-- ENTRY START -->

### Task: M5.W3
- **Status:** done
- **Capaian:** saya udah update tampilan aplikasi `simaset` jadi ini dia:
   1. Memperbarui `AppLayout.vue` dengan identitas lengkap *Sistem Manajemen Informasi Aset*, integrasi profil & jabatan user aktif dari `localStorage`, tombol logout (`DsButton`), serta visibilitas menu berbasis role.
   2. Menerapkan pemisahan layout (`App.vue`) dan meningkatkan *Navigation Guard* (`router/index.js`) untuk mendukung sistem autentikasi serta RBAC 3 tingkat (`superadmin`, `admin`, `staff`).
   3. Membangun halaman `LoginView.vue` sesuai desain Figma menggunakan komponen `DsCard`, `DsInput`, dan `DsButton` dengan dukungan login via email maupun kode karyawan.
   4. Membangun halaman `DataKaryawanView.vue` beserta modal tambah/edit karyawan menggunakan komponen `Ds`, fitur simulasi loading (`setTimeout`), filter divisi dinamis, serta fitur reset password default.
- **Next Step:** melanjutkan pengerjaan tampilan dan logika halaman `DashboardView.vue`, `DaftarAsetView.vue` (beserta detail & form aset), dan `RiwayatPeminjamanView.vue`.
- **Kesulitan:** ada butuh banyak perbaikan bug dan tampilan pada aplikasi `simaset`, progress bisa dibilang seperempat jalan.
<!-- ENTRY END -->

---

## 2026-12-01

<!-- ENTRY START -->

### Task: M5.W3
- **Status:** ---
- **Capaian:**
   - melanjutkan progres dari tanggal 30 November 2026 dengan memisahkan logika dan penyimpanan data ke file JavaScript terpisah di `src/composables/useKaryawan.js` (*Single Source of Truth*) biar kode ditiap halaman lebih ringkas dan mudah dikelola.
   - buat komponen UI *reusable* baru di `src/components/Ds/` (`DsModal.vue` dan `DsPagination.vue`) dan nyatuin styling umum ke `src/assets/simaset.css` biar gak jadi penulisan CSS berulang di tiap view.
   - perketat sistem autentikasi pakai `sessionStorage` dan *Navigation Guard* (`src/router/index.js` & `src/App.vue`) biar aplikasi selalu dimulai dari halaman `/login` pada sesi baru dan mencegah akses langsung lewat URL.
   - merampingkan `LoginView.vue` dan menuntaskan `DataKaryawanView.vue` (lengkap dengan navigasi paginasi, fitur ubah password manual, reset password default, dan hapus karyawan).
- **Kesulitan:**
   - waktu pengerjaan terjadi konflik layout di mana halaman `/login` terbungkus di dalam `AppLayout.vue` serta kesalahan path import file CSS global (`main.css` vs `simaset.css`) di `src/main.js`, cuma udah di perbaiki dan berjalan normal.
- **Next Step:**
  - buat composable `useAset.js` dan halaman modul manajemen Aset (`DaftarAsetView.vue`, `DetailAsetView.vue`, dan `FormAsetView.vue`).
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W3.T1
- **Status:** done
- **Capaian:** jadi saya udah menyelesaikan bagian autentikasi dan pembagian hak akses (RBAC 3-tier). di `LoginView.vue` udah pakai komponen `DsCard`, `DsInput`, dan `DsButton` dan bisa login pakai email ataupun kode karyawan yang datanya ditarik dari `useKaryawan.js`. Di `AppLayout.vue` juga udah tampil profil dan jabatan user yang sedang aktif beserta tombol logout. nah untuk penjagaan rute di `router/index.js` udah dibagi 3 tingkat: `superadmin` bisa akses semua halaman termasuk Data Karyawan; `admin` bisa kelola data aset tapi dibatasi gak bisa masuk ke halaman Data Karyawan; sedangkan `staff` paling terbatas cuma bisa lihat aset dan riwayat peminjaman (tidak bisa buka halaman Data Karyawan maupun Tambah Aset). penyimpanan sesi user juga memakai `sessionStorage` supaya pas sesi browser baru dimulai dia wajib lewat halaman login dulu dan tidak bisa tembus langsung lewat ketik URL.
- **Kesulitan:** awalnya pas ngetes halaman `/login`, tampilannya sempat masuk ke dalam kerangka `AppLayout` (jadi sidebar dan topbar ikut muncul di halaman login), tapi waktu dicek ternyata di `App.vue` belum dikasih kondisi `route.meta.bebasAkses` untuk memisahkan halaman login layar penuh dengan layout utama.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W3.T2
- **Status:** done
- **Capaian:** jadi pada hari senin saya udah buat modul Data Karyawan di `DataKaryawanView.vue` dan memisahkan logikanya ke `src/composables/useKaryawan.js` supaya kode tampilannya lebih pendek dan rapi. nah di halaman ini udah nampil tabel daftar karyawan (kode, nama, alamat, divisi, role) lengkap dengan paginasi `DsPagination`, pencarian berdasarkan nama/kode, serta filter divisi otomatis dari `DsSelect`. untuk tambah dan edit data sudah pakai satu modal yang sama (`DsModal`) dengan komponen `DsInput`, `DsSelect`, dan `DsButton`, di mana setiap kali modal tambah dibuka state form-nya langsung di-reset ulang supaya data edit sebelumnya tidak nyangkut. selain itu udah ditambahkan fitur reset password ke default (`123`), ubah password manual, hapus karyawan, dan akses halaman ini sudah dibatasi hanya untuk `superadmin`.
- **Kesulitan:** awalnya file `DataKaryawanView.vue` terasa kepanjangan karena logika CRUD, data awal, dan CSS modal/paginasi tercampur semua di satu file, tapi jadinya saya buat untuk dipecah ke `useKaryawan.js`, `DsModal.vue`, `DsPagination.vue`, dan `simaset.css` supaya lebih gampang dicari dan dipakai ulang di halaman lain.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W3.T2.1
- **Status:** done
- **Capaian:** saya udah melakukan Polish Pass untuk fitur Login (`T1`) dan Data Karyawan (`T2`) sesuai checklist kualitas dengan mengecek langsung di browser dan memperbaiki temuan berikut:
   1. **Edge case & validasi form (`LoginView.vue` & `DataKaryawanView.vue`):** pas dicoba submit form login dalam keadaan email/password kosong, sebelumnya muncul pesan "Email / kode karyawan atau password salah!" padahal belum diisi. udah saya diperbaiki pakai validasi spesifik per kolom memakai prop `:error` di `DsInput` ("Email atau kode karyawan wajib diisi." dan "Password wajib diisi."). di modal tambah/edit karyawan juga ditambahkan validasi kolom wajib dan pengecekan duplikat kode karyawan supaya gak diam aja waktu disubmit kosong.
   2. **3 state (loading, empty, error):** udah nambahin indikator loading waktu memuat dan menyaring data karyawan, ngubah empty state waktu pencarian/filter gak cocok yang tadinya cuma teks polos jadi informatif disertai tombol "Reset Filter" dan "+ Tambah Karyawan", serta memindahkan pesan error dan notifikasi reset password ke dalam modal (mengganti `alert()` browser).
   3. **Responsive layar HP (`375px`):** halaman login aman, tapi saat dicek di layar `375px` pada halaman Data Karyawan (`AppLayout.vue`), bagian topbar atas sempat kepotong karena tinggi terkunci `height: 68px` dan tombol Keluar hilang karena `.sidebar-footer` disembunyikan di mobile. ini udah saya perbaiki dengan `min-height`, `flex-wrap: wrap` pada topbar, serta memunculkan kembali footer tombol Keluar di layar HP (sedangkan tabel tetap bisa digeser ke samping dengan horizontal scroll).
   4. **Checklist UI/UX:** hierarki tombol utama (`primary`) dan batal (`secondary`) udah jelas, label terhubung di setiap input, dan komponen reusable `DsModal` serta `DsPagination` menjaga konsistensi tampilan.
- **Kesulitan:** awalnya sempat bingung membedakan mana bagian empty state dan error state yang perlu diperbaiki, lalu setelah dicoba skenario klik tombol saat input kosong dan mengecek lewat DevTools mode HP (`375px`), baru kelihatan jelas bagian pesan login dan topbar `AppLayout.vue` yang terpotong sehingga bisa langsung diperbaiki.
<!-- ENTRY END -->

---

## 2026-12-02

<!-- ENTRY START -->

### Task: M5.W3.T3
- **Status:** done
- **Capaian:** jadi saya udah kerjakan task T3 ini, jadi saya udah ngubah halaman aset yang tadinya masih kosong jadi fitur penuh yang terhubung ke Pinia store (`src/stores/asetStore.js`) dengan penyimpanan `localStorage`:
  - **`asetStore.js`:** Membuat store terpusat berisi state `daftarAset`, getters hitung otomatis untuk ringkasan status (`totalAset`, `jumlahTersedia`, `jumlahDipinjam`, `jumlahPerbaikan`), `daftarKategoriUnik`, dan actions CRUD lengkap (`tambahAset`, `ubahAset`, `hapusAset`, `ambilAsetById`, `buatIdOtomatis`).
  - **`DashboardView.vue`:** Menghubungin 4 kartu statistik, tabel status aset terkini, dan progress bar *Komposisi Status Aset* langsung ke Pinia store jadi jumlahnya otomatis berubah ngikutin data inventaris asli.
  - **`DaftarAsetView.vue`:** Menampilin daftar aset dari store lengkap dengan pencarian (nama, kode, kategori, lokasi), filter status, status pill, dan paginasi `DsPagination`.
  - **`DetailAsetView.vue`:** Menampilkan detail spesifikasi 1 aset sesuai parameter `:id` di URL, lengkap dengan tombol *Edit Aset* (khusus Admin/Superadmin) dan tombol *Pinjamkan Aset* yang otomatis nonaktif kalau status aset bukan `Tersedia`.
  - **`FormAsetView.vue`:** Makai ulang 1 komponen yang sama untuk mode Tambah (`/aset/tambah`) dan Edit (`/aset/:id/edit`), dilengkapin `watch` pada `route.params.id` supaya state form selalu terreset bersih dan gak nyangkut waktu pindah pindah mode.
  - **`AppLayout.vue` & `router/index.js`:** Menambahin route edit aset, ngunci sidebar biar supaya gak ikut ter scroll ke bawah, menjaga menu *Daftar Aset* tetap aktif waktu masuk ke detail/tambah/edit aset, dan merapikan breadcrumb topbar (`SIMASET / Daftar Aset / Detail Aset`).
- **Kesulitan:** untuk pengerjaan ini jujur aja yang cukup rumit itu kodenya yang panjang dan logic yang banyak. nah pada awal ngerjain ada perbedaan layout antara `DashboardView.vue` dan desain Figma serta posisi footer sidebar yang ikut ter-scroll ke bawah, tapi udah diperbaiki dengan menyesuaikan grid dashboard dan mengatur sidebar menjadi `sticky` setinggi `100vh`. selain itu perlu teliti memastikan state form di `FormAsetView.vue` ter-reset otomatis biar data lama saat edit gak nyangkut waktu pindah ke halaman tambah aset, serta mencatat bahwa panel riwayat peminjaman di detail aset masih berupa data sementara sebelum dihubungkan ke transaksi nyata di task berikutnya (`M5.W3.T4`). ada bug juga pada bagian detail aset yang dimana tampilan footernya malah gak nge-highlight bagian `Daftar Aset`, tapi udah saya perbaiki dan sesuaikan pada `AppLayout.vue` nya.
<!-- ENTRY END -->

---

## 2026-12-03

<!-- ENTRY START -->

### Task: M5.W3.T4
- **Status:** done
- **Capaian:** jadi saya udah buat alur peminjaman dan pengembalian aset secara utuh yang saling tersinkronisasi antara `asetStore.js` dan store transaksi baru `peminjamanStore.js` (disimpan ke `localStorage`):
  - **`src/stores/peminjamanStore.js`:** buat Pinia store transaksi peminjaman berisi `daftarPeminjaman`, `riwayatPerAset`, `peminjamanAktifByAset`, serta action `catatPeminjaman` (otomatis ngubah status aset di `asetStore` jadi `Dipinjam`) dan `kembalikanAset` (otomatis mengisi tanggal kembali, memperbarui kondisi aset, dan mengembalikan status aset menjadi `Tersedia`).
  - **`DetailAsetView.vue`:** ngaktifkan tombol **Pinjamkan Aset** (otomatis nonaktif/disabled kalau status aset bukan `Tersedia`), menambahin tombol **Kembalikan Aset** saat aset berstatus `Dipinjam`, buat modal peminjaman yang mengambil daftar karyawan dari `useKaryawan.js`, serta menyambungkan panel **Riwayat Peminjaman Aset Ini** ke transaksi nyata berdasarkan kode aset (sehingga aset baru tidak lagi menampilkan riwayat palsu).
  - **`RiwayatPeminjamanView.vue` & `DashboardView.vue`:** Mengganti tampilan kosong riwayat peminjaman menjadi tabel transaksi nyata lengkap dengan pencarian, filter status (`Semua`, `Dipinjamkan`, `Dikembalikan`), modal `+ Catat Peminjaman`, tombol aksi `Kembalikan`, dan `DsPagination`, sekaligus menyinkronkan tabel *Aktivitas Peminjaman Terbaru* di Dashboard.
  - **Peringkasan Kode & Komponen Reusable (`useFormat.js` & `DsStatCard.vue`):** Memindahkan helper yang berulang (`formatTanggal`, `warnaStatus`, `labelStatus`) ke composable `src/composables/useFormat.js` dan mengekstrak kartu statistik Dashboard menjadi komponen `src/components/Ds/DsStatCard.vue` supaya kode di setiap halaman lebih ringkas dan mudah dirawat.
  - **Alasan pilihan desain alur "Dikembalikan":** Saya milih makai **Modal Konfirmasi Pengembalian (`DsModal`)** yang bisa diakses dari 2 tempat sekaligus—langsung di halaman `DetailAsetView.vue` (tombol *Kembalikan Aset*) dan di baris tabel `RiwayatPeminjamanView.vue` (tombol *Kembalikan*). ini jauh lebih baik kalau dibanding kalau cuma pakai 1 tombol langsung tanpa popup atau hanya ditaruh di 1 halaman aja, karna: 
  `(1)` mencegah salah klik waktu memproses pengembalian barang, 
  `(2)` memungkinkan admin mencatat kondisi fisik terbaru dan kelengkapan aset saat dikembalikan, 
  `(3)` mempercepat kerja admin karna bisa langsung memproses pengembalian dari halaman mana pun yang lagi dibuka tanpa perlu bolak balik mencari aset lagi.
- **Kesulitan:** pada pengerjaan task ini dan beberapa perubahan file perlu teliti untuk menjaga sinkronisasi dua Pinia store (`asetStore` dan `peminjamanStore`) biar tiap kali transaksi dicatat atau dikembalikan, status aset, kartu statistik Dashboard, dan riwayat di Detail Aset langsung berubah bersamaan tanpa harus refresh halaman. selain itu juga harus mastiin data awal transaksi peminjaman konsisten dengan status awal aset di `asetStore`, serta merapikan fungsi format berulang ke dalam composable `useFormat.js` dan komponen `DsStatCard.vue`.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W3.T4.1
- **Status:** done
- **Capaian:** saya udah melakukan Polish Pass dan pengujian langsung dari antarmuka (UI) pada seluruh alur inventaris aset (`T3`) dan transaksi peminjaman/pengembalian (`T4`), dengan hasil temuan dan perbaikan sebagai berikut:

  - **Uji Wajib Tombol "Pinjamkan Aset" pada Status Non-`Tersedia`:** nguji langsung pada aset berstatus `Dipinjam` (`AST-002`) dan `Maintenance/Perbaikan` (`AST-005`). nah tombol **Pinjamkan Aset** di `DetailAsetView.vue` benar benar nonaktif (`disabled`), serta modal gak bisa dipicu lewat klik biasa maupun manipulasi UI karna fungsi `bukaModalPinjam()` dan `peminjamanStore.catatPeminjaman()` melakukan pengecekan ulang status `aset.status === 'Tersedia'` di balik layar (sekalipun atribut `disabled` dihapus via Inspect Element). Selain itu, dropdown pilih aset di modal `+ Catat Peminjaman` (`RiwayatPeminjamanView.vue`) juga otomatis nyaring hanya aset yang berstatus `Tersedia`.

  - **Perbaikan Celah Integritas Status saat Edit Aset (`FormAsetView.vue`):** waktu menguji halaman Edit Aset sebagai Admin/Superadmin pada aset yang lagi `Dipinjam`, ditemukan celah di mana status aset bisa diubah manual jadi `Tersedia` lewat form edit tanpa melewati alur pengembalian sehingga tanggal kembali (`tglKembali`) di riwayat peminjaman tidak tercatat. saya perbaiki dengan mengunci (`disabled`) dropdown status jika status awal aset adalah `Dipinjam` disertai pesan panduan menggunakan tombol *Kembalikan Aset*, serta menonaktifkan opsi `Dipinjam` pada edit manual.

  - **Penambahan Kondisi Fisik `Rusak Berat` & Sinkronisasi Maintenance:** saya nambahin opsi **Rusak Berat** pada dropdown kondisi fisik di `FormAsetView.vue`, `DetailAsetView.vue`, dan `RiwayatPeminjamanView.vue`. kalau misalnya aset dikembalikan lewat modal pengembalian dengan kondisi `Rusak Berat` (atau disimpan dengan kondisi tersebut saat edit), `peminjamanStore.js` dan `FormAsetView.vue` otomatis mengubah status aset menjadi `Perbaikan` (Maintenance) agar tidak langsung dipinjamkan kembali.

  - **Perbaikan Route & Tampilan Tabel (`DashboardView.vue` & `DetailAsetView.vue`):** memperbaiki tombol *Lihat Semua ->* di Dashboard biar mengarah ke `/riwayat` (sesuai `router/index.js`), serta menyesuaikan proporsi grid dan padding tabel **Riwayat Peminjaman Aset Ini** di `DetailAsetView.vue` agar badge status gak terpotong di kanan dan bebas *scrollbar* horizontal.

  - **Optimasi Tampilan Mobile / HP (`AppLayout.vue`, `DashboardView.vue`, & `DsStatCard.vue`):** waktu cek tampilan di mode layar HP, sidebar sebelumnya memakan setengah layar bagian atas dan 4 kartu statistik Dashboard menumpuk besar ke bawah. saya perbaiki dengan mengubah sidebar di layar HP menjadi *slide-in drawer* yang dibuka lewat tombol garis tiga (`☰`) di topbar (serta otomatis menutup saat menu atau area luar diklik), dan mengatur 4 kartu statistik Dashboard menjadi grid `2x2` yang lebih ringkas supaya layar HP jauh lebih lega.

  - **Verifikasi RBAC & 3 State Halaman:** mastiin akun Staff (seperti Alex Santoso) hanya dapat melihat detail dan riwayat tanpa akses tombol Edit, Pinjamkan, maupun Kembalikan Aset, serta memastikan validasi form kosong/duplikat kode aset dan tampilan *loading*, *empty*, dan *populated state* berjalan normal.

  - **Perluasan Pencarian Tanggal & Alamat (`RiwayatPeminjamanView.vue` & `DataKaryawanView.vue`):** pas saya debugging lagi sebagai Admin dan Superadmin, saya nemu kolom pencarian di Riwayat Peminjaman belum bisa nyari berdasarkan tanggal pinjam/kembali, dan kolom pencarian di Data Karyawan belum bisa nyari berdasarkan tempat tinggal/alamat. saya tambahin kecocokan pencarian terhadap tanggal (baik format ISO maupun tampilan seperti `13 Nov 2026`) di `RiwayatPeminjamanView.vue` serta kecocokan pencarian terhadap field `alamat` di `DataKaryawanView.vue`.

  - **Proteksi Role Superadmin, Penguncian Kode Primary Key & Validasi Tanggal Pinjam (`DataKaryawanView.vue`, `FormAsetView.vue`, `DetailAsetView.vue`, & `RiwayatPeminjamanView.vue`):** pas cek ulang celah logika bisnis, saya ngunci dropdown **Role** kalau Superadmin lagi ngedit akunnya sendiri biar gak sengaja nurunin aksesnya sendiri, sekaligus nyambungin pembaruan profil akun sendiri langsung ke `sessionStorage`. Selain itu saya juga ngunci input **Kode Aset** dan **Kode Karyawan** pas mode Edit supaya riwayat peminjaman lama gak putus, nambahin penjagaan supaya aset berstatus `Rusak Berat` gak bisa diubah jadi `Tersedia` sebelum diperbaiki, serta memvalidasi tanggal `Estimasi Kembali` supaya gak bisa dipilih lebih awal dari `Tanggal Pinjam`.

- **Kesulitan:** saya menemukan celah alur bisnis dan responsif mobile yang baru terlihat ketika coba langsung dari UI seperti admin yang bisa mengedit paksa status aset yang sedang dipinjam, pengembalian barang dalam kondisi rusak berat, sampai tampilan sidebar dan kartu statistik yang terlalu penuh di layar HP (termasuk sempat bentrok dengan class CSS global sebelum dipisahkan menjadi `.dash-stats-grid`). Selain itu juga perlu menjaga biar tiap penyempurnaan logika tetap tersinkronisasi di `asetStore.js`, `peminjamanStore.js`, dan seluruh tampilan tanpa merusak struktur komponen `Ds*` yang sudah ada.
<!-- ENTRY END -->

---

## 2026-12-04

<!-- ENTRY START -->

### Task: M5.W3.T5
- **Status:** done
- **Capaian:** sambil menunggu mentor untuk evaluasi, saya melakukan sedikit perbaikan tampilan dan perbaikan bug pada aplikasi, pengecekan ulang alur *end-to-end* SIMASET untuk persiapan sesi evaluasi bersama mentor (mulai dari login RBAC 3 role `superadmin`/`admin`/`staff`, kelola data karyawan, tambah & edit aset, sampai siklus peminjaman dan pengembalian).
  - Menambahkan fitur autocomplete/saran lokasi penyimpanan yang sudah ada pada form Tambah & Edit Aset (`FormAsetView.vue`) agar input lokasi lebih cepat dan konsisten.
  - Menampilkan informasi **Keperluan Pinjam** dan **Catatan Pengembalian** secara sejajar berdampingan di tabel **Detail Aset** (`DetailAsetView.vue`) dan **Riwayat Peminjaman** (`RiwayatPeminjamanView.vue`), sekaligus menampilkannya di modal konfirmasi pengembalian.
  - Menambahkan pencatatan log otomatis berwarna merah di riwayat aset setiap kali barang masuk status **Maintenance** (baik lewat form tambah/edit aset maupun saat dikembalikan dalam kondisi Rusak Berat) dengan keterangan *"Barang rusak dan lagi diperbaiki"*, serta menutup log tersebut otomatis saat perbaikan selesai.
  - [Tambahkan 1 kalimat hasil demo end-to-end & revisi dari Mas Ikhun setelah sesi selesai]

  udah melakukan evaluasi.
- **Kesulitan:** mastiin seluruh detail kecil dan *edge case* (seperti tampilan catatan pengembalian yang awalnya belum muncul di tabel, penataan posisi kotak catatan agar sejajar rapi, sampai sinkronisasi riwayat status maintenance) berjalan mulus di tampilan desktop maupun responsif HP tanpa merusak alur data yang sudah ada di Pinia store.
<!-- ENTRY END -->

---

# Bulan 6

## 2026-12-07 // Bulan 6 - Minggu 1

<!-- Masuk Bulan 6 PKL, tapi tanggal pengerjaan bulan 5 minggu 4-->

<!-- ENTRY START -->

### Task: M5.W4.T
- **Status:** ---
- **Capaian:** update aplikasi `simaset` dan pencarian bug
   - di halaman `superadmin` sekarang search udah bisa cari berdasarkan role (sebelumnya belum bisa), 
   - fix bug divisi dan nama peminjam di riwayat peminjaman / detail aset supaya ikut tersinkron saat data karyawan di-edit (baik pas dipinjamkan atau udah dikembalikan), dan udah dites setelah clear localstorage. hasilnya udah sesuai dengan data karyawan yang ada. 
   - pada halaman `riwayat aset` dan `daftar aset`, kalau aset di edit pada halaman daftar aset di riwayat aset dia tidak ter update / ngikut perubahan. sekarang udah saya fix dengan menambahin fungsi `sinkronkanAset()` di `peminjamanStore.js` dan manggil di `FormAsetView.vue` waktu edit aset disimpan supaya nama aset di riwayat ikut ter-update.
   - di halaman daftar aset, urutan list sebelumnya bikin aset lama (`AST-001` dst.) muncul di awal setelah aset baru, sekarang udah saya fix di `DaftarAsetView.vue` biar aset/kode terbaru tampil di paling awal dan aset lama di akhir. nah selain itu form tambah aset, kalau ngetik kode aset yang udah ada sekarang langsung muncul pemberitahuan peringatan secara real-time tanpa harus nunggu klik simpan aset dulu (lewat `kodeDuplikatRealTime` di form aset).
   - pas barang dikembalikan, sebelumnya kotak catatan kembali masih hijau aja padahal kondisinya rusak berat atau rusak ringan. sekarang udah saya fix biar kalau rusak berat kotak catatan kembalinya warna merah, dan kalau rusak ringan warna oren plus ada tulisan kecil `perlu perbaikan` biar langsung kelihatan bedanya.
   - pas lagi coba edit aset di `FormAsetView.vue`, saya nemu kalau kondisi fisik `Sangat Baik` atau `Baik` tapi statusnya `Maintenance` kan ga nyambung. nah jadi sekarang udah saya fix biar kalau kondisi `Sangat Baik` atau `Baik` statusnya otomatis ngarah ke `Tersedia` (dan opsi maintenance dinonaktifkan), kalau `Rusak Berat` otomatis ngarah ke `Maintenance / Dalam Perbaikan`, sedangkan kalau `Rusak Ringan` tetap fleksibel bisa `Tersedia` atau `Maintenance` sesuai kebutuhan. udah dites ubah-ubah kondisi di form edit dan statusnya langsung menyesuaikan.
   - Polish Tampilan Detail Aset & Kalender Estimasi Kembali, jadi saya lanjutkan polish beberapa bagian di `DetailAsetView.vue`. pertama ngerapihin kotak catatan riwayat peminjaman (keperluan/maintenance dan catatan kembali) biar tetap berdampingan kiri-kanan dan ringkas di tampilan desktop maupun pas dicek di layar HP. kedua nambahin fitur kalender mini di modal peminjaman buat milih tanggal estimasi kembali supaya pas dibuka di tampilan HP kalendernya tetap rapi di dalam form dan ga keluar frame layar. sempat nemu bug kecil 2 kotak kosong sebelum tanggal 1 ikut berwarna biru karena kondisi string kosong dianggap aktif, udah langsung ketemu penyebabnya (`sel.iso && ...`).
   - perbaikan pada form tambah aset, dimana sebelum nya bisa menamnahkan aset tapi `nomor seri` aset nya kosong, sekarang udah di fix kan juga kalau mau menambahkan aset form tidak ada yang boleh kosong dan harus berisi semua.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-08

<!-- ENTRY START -->

### Task: M5.W4.T1
- **Status:** done
- **Capaian:** udah saya kerjaka di tanggal 7 desember 2026, polish dan debugging aplikasi `simaset`n dan bug fix yang saya temukan di aplikasi simaset
- **Kesulitan:** ada beberapa logic yang harus di ubah tanpa menggagung logic yang lain. cuma udah saya fix juga dan bisa liat log nya di tanggal 7 des 2026.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W4.T1.1
- **Status:** done
- **Capaian:** nah untuk ini saya akan ambil contohnya yang saya temukan itu kondisi barang dan status ketersediaan nya (masih banyak yang lain sebenarnya cuma saya pilih ini aja). kenapa saya pilih ini? nah jadi waktu saya ngetes brutal aplikasi nya (tes asal dan acak) saya coba untuk edit barang atau daftar aset yang ada, nah awalnya saya gak sadar / ngeh soal `kondisi fisik` dan `status ketersediaan` nya ini. lalu siap itu saya coba lah liat `Riwayat Peminjaman Aset Ini` dan saya pikir kaya gini "kalau barang nya rusak berat tapi status nya `tersedia` kan ga masuk akal, nah kondisi barang nya `baik` / `sangat baik` tapi status ketersediaan nya `maintenance` kan ga nyambung (kecuali barang itu emang lagi perbaikan rutin tiap beberapa waktu), nah jadi saya buat aja dimana dia kalau kondisi nya rusak berat wajib maintenance/perbaikan, kalau rusak ringan itu (kalau misal kondisi kaya baret tipis tipis) masih bisa tersedia lah atau di pinjamkan, nah kalau dia baik / sangat baik ya berarti kan sangat layak untuk di pakai." kebiasaan nyari celah sendiri ini sejalan sama "Do More, Untuk Hasil Better" di `docs/PANDUAN_BELAJAR_DAN_AI.md`, dan di kerja nyata penting banget biar kita ga cuma nunggu arahan atau puas asal jalan aja, tapi bener bener ngecek konsistensi alur dan UX sebelum masalahnya dipakai atau ketahuan belakangan.
- **Kesulitan:** menjaga aturan kondisi fisik dan status ketersediaan tetap nyambung di form edit tanpa bentrok sama alur lain yang sudah ada di `SIMASET`.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W4.T2.1
- **Status:** done
- **Capaian:** sayay udah pasang `vitest` sebagai devDependency di folder project SIMASET (`npm install -D vitest`), dan menambahkan script `"test": "vitest run"` dan `"test:watch": "vitest"` di `package.json`, lalu buat file tes percobaan `src/stores/__tests__/contoh.test.js` (`1 + 1 = 2`). Saat dijalankan lewat `npm run test`, Vitest v5.1.2 berhasil mengeksekusi `src/stores/__tests__/contoh.test.js` dan hasilnya 1 test file passed serta 1 test passed.
- **Kesulitan:** memastikan penempatan folder `__tests__` dan penulisan script di `package.json` supaya format JSON tetap valid dan mudah dijalankan sekali pakai lewat `npm run test`.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W4.T2.2
- **Status:** done
- **Capaian:** saya udah buat file unit test `src/stores/__tests__/asetStore.test.js` dan nulis 4 test case buat nguji logic di `asetStore.js`:
      1. `buatIdOtomatis()` buat mastiin kalau udah ada sampai `AST-006`, ID berikutnya jadi `AST-007` biar ga bentrok.
      2. `tambahAset()` buat nambah aset baru ke `daftarAset` sekaligus ngecek datanya beneran kesimpen ke `localStorage.getItem('simaset_aset')`.
      3. `hapusAset()` buat mastiin aset yang dipilih beneran kehapus sedangkan aset lain tetap aman dan ga ikut kehapus.
      4. `jumlahTersedia`, `jumlahDipinjam`, dan `jumlahPerbaikan` (computed) buat mastiin hitungannya sesuai sama status data yang ada.
      Pas dijalankan pakai `npm run test`, hasilnya semua lulus (2 test files passed, total 5 tests passed termasuk 4 test di `asetStore.test.js`).
- **Kesulitan:** waktu pertama kali jalanin sempat error `ReferenceError: localStorage is not defined` karna di lingkungan tes Node.js belum ada `localStorage` bawaan browser, tapi udah aman setelah dibikinin storage tiruan sementara (`buatStorageTiruan()`) di `beforeEach`.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W4.T2.3
- **Status:** done
- **Capaian:** nah jadi saya nguji test `tambahAset()` di `asetStore.test.js` dengan cara sengaja ngerusak kode aslinya di `asetStore.js` (baris `simpanKeStorage()` di dalam `tambahAset()` saya jadikan komentar `//` sementara). waktu saya jalanin `npm run test`, hasilnya test `tambahAset()` langsung gagal/merah (`1 failed`) karna `localStorage.getItem('simaset_aset')` ga nyimpan `AST-007` (cuma ada data awal `AST-001` sampai `AST-006`). habis itu komentarnya saya hapus/balikin kaya seperti semula dan saya jalankan `npm run test` lagi, hasilnya kembali hijau (`2 passed`, total `5 passed`). kalau menurut saya langkah sengaja ngerusak kode dulu ini penting buat ngebuktiin kalau test yang kita tulis beneran tajam dan peka nangkap bug soalnya kalau test selalu hijau padahal kodenya udah rusak, berarti test itu cuma pajangan dan bikin kita kegeeran ngerasa kode udah aman padahal datanya bisa hilang atau salah pas dipakai user.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-09

<!-- ENTRY START -->

### Task: M5.W4.T2.4
- **Status:** done
- **Capaian:** saya udah buat file unit test untuk pengerjaan T2.4 ini di `src/stores/__tests__/peminjamanStore.test.js` tanpa ngubah kode asli `peminjamanStore.js` sama sekali. saya milih nguji fungsi `catatPeminjaman()` dan `kembalikanAset()` karna dua fungsi ini paling krusial dan berisiko kalau ada bug, soalnya selain nyatat transaksi peminjaman/pengembalian di `peminjamanStore`, dia juga harus sinkron ngubah status aset terkait di `asetStore` (pas `AST-001` dipinjam statusnya di `asetStore` ikut berubah dari `Tersedia` jadi `Dipinjam`, dan pas `PJM-003` / `AST-002` dikembalikan statusnya di `asetStore` otomatis balik jadi `Tersedia`). jadi pas dijalanin pakai `npm run test`, hasilnya semua lulus (`3 test files passed`, total `7 tests passed`).
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M5.W4.T3
- **Status:** done
- **Capaian:** saya melanjutkan mencari bug dan memoles aplikasi `simaset` ini sebelum masuk Bulan 6, lalu nemu beberapa hal yang langsung diperbaiki:
  - di bagian tabel Daftar Aset (`DaftarAsetView.vue`), aset yang dikembalikan dengan kondisi `Rusak Ringan` (kaya `AST-002`) tadinya kelihatan sama aja kayak aset normal. jadi saya tambahin tanda peringatan kecil (`!`) warna oranye di samping kode aset jika `kondisi === 'Rusak Ringan'`.
  - di dropdown filter di `DaftarAsetView.vue`, saya tambahin 1 opsi filter baru yaitu `Kondisi: Rusak Ringan` supaya kita bisa langsung nyaring barang yang kondisinya rusak ringan.
  - di halaman `DetailAsetView.vue` dan `FormAsetView.vue`, tombol `← Kembali ke Daftar Aset` maupun setelah simpan/batal dari halaman Edit tadinya selalu nge-reset balik ke halaman 1. jadinya diperbaiki dengan nerusin query `page`, `q`, dan `status` di seluruh alur (Daftar Aset -> Detail Aset -> Edit Aset -> kembali ke Daftar Aset), jadi posisi halaman dan filter terakhir tetap terjaga.
  - di komponen `DsPagination.vue`, tombol nomor halaman yang tadinya memanjang semuanya diubah jadi maksimal nampilin 3 nomor halaman per blok (`1 2 3` -> `4 5 6`) dan dirapiin tampilannya buat layar mobile.
  - di judul utama halaman `DaftarAsetView.vue`, `DataKaryawanView.vue`, dan `RiwayatPeminjamanView.vue`, ditambahin total seluruh data dalam tanda kurung (seperti `Daftar Aset (21)` dan `Data Karyawan (10)`) biar jumlah keseluruhan langsung kelihatan di atas.
  - di dropdown filter pada `DaftarAsetView.vue`, setiap opsi filter (`Status: Semua`, `Status: Tersedia`, `Status: Dipinjam`, `Status: Maintenance`, dan `Kondisi: Rusak Ringan`) ditambahin jumlah aset masing masing secara real-time dalam tanda kurung biar admin langsung lihat rincian jumlah barang sebelum memilih filter.
  - di dropdown filter divisi pada `DataKaryawanView.vue`, setiap opsi (`Divisi: Semua` dan masing-masing divisi) ditambahin jumlah karyawan secara real-time dalam tanda kurung biar langsung kelihatan sebaran jumlah anggota tiap divisi.
  - di form Tambah/Edit Aset (`FormAsetView.vue`), input **Lokasi Penyimpanan** yang tadinya pakai `<datalist>` bawaan browser (tampil kotak hitam besar & panah yang melorot saat dibuka) diganti jadi dropdown kustom (*custom combobox*) yang menyatu sama desain aplikasi, tetap bisa pilih lokasi tersimpan maupun ketik lokasi baru, dan posisinya tetap presisi di tampilan desktop maupun mobile.
  - di modal Catat Peminjaman pada `RiwayatPeminjamanView.vue`, dropdown saran **Pilih Aset** dan **Nama Peminjam** yang tadinya pakai `<datalist>` bawaan browser (kotak hitam besar) diganti jadi dropdown kustom yang bersih dan rapat, serta ditambahin tombol ikon kalender eksplisit di kolom **Tanggal Pinjam** dan **Estimasi Kembali** biar gampang diklik baik di desktop maupun layar mobile.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-10

<!-- Acara Olsera Next -->

<!-- ENTRY START -->

### Task: M5.W4.T
- **Status:** ---
- **Capaian:** ---
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-11

<!-- ENTRY START -->

### Task: M5.W4.T4
- **Status:** done 
- **Capaian:** udah melakukan evaluasi dengan mentor tentang aplikasi simaset ini. evaluasi berjalan dengan lancar dan hasil evaluasi ada beberapa hal yang perlu di ubah / revisi untuk aplikasi `simaset`, kurang lebih yaitu:
   - tambahan (pidah tugas admin ada yg bisa ediyt doank, yang peminjam, yang ngelola) bedain / simpelin tampilan tiap tiap admin. admin 1 admin 2 `(done)`
   - histori profil karyawan (minjam barang apa aja) `(done)`
   - limit jumlah peminjaman (karyawan)
   - dashboard khusus yg minjamin (admin) jadi 1 modul sendiri 
   - notif kondisi barang rusak / maintenance. `(done)`
   - pinjam aircode
   - code tiap barang bisa di scan, karyawan ada qrcode juga.
   - pakai database
- **Kesulitan:** ada beberapa hal yang harus di perbaiki / revisi.
<!-- ENTRY END -->

---

## 2026-12-14 // Minggu 2

<!-- Udah masuk ke Bulan 6 minggu pertama, pengerjaan task disini -->

<!-- ENTRY START -->

### Task: M6.W1.T
- **Status:** done 
- **Capaian:** melanjutkan revisi / tambahan untuk aplikasi `simaset` dari tanggal 12 desember 2026, update aplikasi:
  - tambahan (pidah tugas admin ada yang bisa edit doank, yang peminjam, yang ngelola) bedain / simpelin tampilan tiap tiap admin. admin 1 (`admin_aset`), admin 2 (`admin_pinjam`), & admin 3 (`admin_karyawan`) `(done)`
  - histori profil karyawan (minjam barang apa aja) + perbaikan posisi scroll topbar & sinkronisasi data `(done)`
  - limit jumlah peminjaman (karyawan) `(done)` — menambahkan aturan maksimal 2 aset aktif per karyawan di `peminjamanStore.js` (`BATAS_MAKSIMAL_PINJAM = 2` & `cekKuotaKaryawan`), menampilkan indikator kuota (`0/2 aktif`, `Penuh 2/2`) serta mengunci tombol simpan saat kuota penuh di modal pinjam `DetailAsetView.vue` & `RiwayatPeminjamanView.vue`, dan menampilkan sisa kuota di kartu statistik `ProfilKaryawanView.vue`.
  - dashboard khusus yg minjamin (admin) jadi 1 modul sendiri `(done)` — membuat komponen terpadu `ModulPeminjamanAdmin.vue` (Pusat Layanan Peminjaman Aset dengan deteksi peminjaman terlambat, 4 kartu statistik sirkulasi, daftar barang sedang dipinjam dengan tombol cepat Kembalikan, dan daftar aset tersedia dengan tombol cepat Pinjamkan), mengintegrasikannya di `DashboardView.vue` khusus role `admin_pinjam`, serta menyesuaikan label menu & judul topbar menjadi `Modul Peminjaman` di `AppLayout.vue`.
  - notif kondisi barang rusak / maintenance. `(done)`
  - pinjam aircode
  - code tiap barang bisa di scan, karyawan ada qrcode juga.
  - pakai database
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-15

<!-- ENTRY START -->

### Task: M6.W1.T
- **Status:** done
- **Capaian:** melanjutkan revisi dan tambahan untuk aplikasi `simaset` dari tanggal 12 Desember 2026, update aplikasi `simaset`:
  - [x] Tambahan pemisahan tugas dan penyederhanaan tampilan tiap role admin: Admin 1 (`admin_aset`), Admin 2 (`admin_pinjam`), dan Admin 3 (`admin_karyawan`), termasuk buka akses lihat (*read-only*) halaman Riwayat Peminjaman buat `admin_aset` biar tombol `Lihat Semua ->` di dashboard-nya jalan normal dan tidak ada tombol catat/kembalikan.
  - [x] Histori profil karyawan (daftar barang yang dipinjam), penambahan menu **Profil & Histori Saya** (`/profil`) buat semua role di sidebar (karena admin juga karyawan yang bisa minjam aset), serta perbaikan posisi scroll topbar dan sinkronisasi data.
  - [x] Limit jumlah peminjaman karyawan (maksimal 2 aset aktif bersamaan) dengan validasi di `peminjamanStore.js` (`BATAS_MAKSIMAL_PINJAM = 2` & `cekKuotaKaryawan`), strict autocomplete + auto-fill karyawan terdaftar secara seragam di `DetailAsetView.vue`, `RiwayatPeminjamanView.vue`, dan `ModulPeminjamanAdmin.vue`, indikator kuota (`0/2 aktif`, `Penuh 2/2`), penguncian tombol simpan saat kuota penuh, penyejajaran kolom input nama peminjam & divisi, serta info sisa kuota di `ProfilKaryawanView.vue`.
  - [x] Dashboard khusus Admin Peminjaman (`admin_pinjam`) menjadi 1 modul terpadu melalui `ModulPeminjamanAdmin.vue` (Pusat Layanan Peminjaman Aset dengan deteksi keterlambatan berbasis tanggal lokal WIB, 4 kartu statistik sirkulasi, daftar barang dipinjam dengan tombol cepat Kembalikan, daftar aset tersedia dengan tombol cepat Pinjamkan, serta tombol kalender responsif di mobile), integrasi di `DashboardView.vue`, dan penyesuaian menu/topbar menjadi `Modul Peminjaman` di `AppLayout.vue`.
  - [x] Notifikasi kondisi barang rusak / maintenance dan peminjaman melewati batas estimasi kembali (banner peringatan, badge sidebar, dan lonceng topbar dinamis per role yang mengarah langsung ke halaman detail aset terkait).
  - [x] Pinjam QrCode `(perlu klarifikasi ke mentor)`
  - [ ] Code tiap barang bisa di-scan dan karyawan memiliki QR code.
  - [ ] Migrasi penyimpanan dari `localStorage` ke database.
  - [x] Polish dan update pada halaman dan paginasi, waktu klik tombol kembali dia kembali ke halaman terakhir dimana dia berada.
- **Kesulitan:** Di awal update pembagian role, menu Riwayat Peminjaman sempat disembunyikan dari `admin_aset` padahal di dashboard-nya ada tombol `Lihat Semua ->` ke riwayat, dan menu `Profil & Histori Saya` belum tampil di semua role admin. Selain itu label input nama peminjam yang kepanjangan sempat turun baris sehingga tidak sejajar dengan kolom divisi, dan validasi di `RiwayatPeminjamanView.vue` masih bisa diketik manual. Sekarang semuanya udah saya samakan dan rapikan.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W1.T1
- **Status:** done
- **Capaian:** saya udah membuat aturan batas maksimal peminjaman aktif per karyawan sebanyak **2 aset** di `peminjamanStore.js` (`BATAS_MAKSIMAL_PINJAM = 2` & fungsi `cekKuotaKaryawan`).
  - **Alasan memilih limit 2 aset:** Jadi pada operasional kantor standar, satu karyawan umumnya membutuhkan maksimal 1 perangkat utama (misalnya laptop) dan 1 perangkat pendukung (misalnya proyektor, kamera, atau monitor tambahan). Pembatasan 2 aset aktif mencegah penumpukan barang di satu orang agar stok aset tetap merata dan mudah dilacak tanggung jawabnya.
  - **Skenario & edge case yang diuji:**
    - [x] Karyawan dengan status `0/2 aktif` dan `1/2 aktif` berhasil meminjam aset dan kuota otomatis bertambah.
    - [x] Karyawan yang sudah meminjam `2/2` aset muncul banner merah peringatan dan tombol **Simpan Peminjaman** otomatis terkunci (`disabled`).
    - [x] Input peminjam menggunakan *strict autocomplete + auto-fill* dari data karyawan terdaftar secara seragam di `DetailAsetView.vue`, `RiwayatPeminjamanView.vue`, dan `ModulPeminjamanAdmin.vue` (mengetik nama tidak terdaftar atau spasi berlebih tidak bisa disimpan sehingga kuota tidak bisa diakali).
    - [x] Setelah 1 aset dikembalikan, kuota kembali menjadi `1/2` dan karyawan bisa meminjam lagi.
- **Kesulitan:** pada pengerjaan update aplikasi saya mengalami bentrok logika pengecekan kuota waktu input peminjam masih bisa diketik manual bebas—kalau ada karyawan dengan nama yang mirip, typo, atau spasi ganda, sistem jadi bingung menghitung jumlah pinjaman aktifnya dan limit 2 aset bisa lolos. jadi saya perbaiki dengan menerapkan validasi *strict autocomplete* dan *auto-fill* dari master data karyawan terdaftar (otomatis mengisi kode karyawan dan divisi saat dipilih, serta mengunci tombol simpan kalau nama belum dipilih dari saran daftar karyawan).
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W1.T2
- **Status:** done
- **Capaian:** saya udah buat modul/tampilan dashboard khusus untuk **Admin Peminjaman (`admin_pinjam`)** melalui komponen terpadu `ModulPeminjamanAdmin.vue` yang dirender di `DashboardView.vue` saat role `admin_pinjam` login, serta memperbarui label menu sidebar & judul topbar menjadi **Modul Peminjaman** di `AppLayout.vue`.
  - **Fitur & polish yang dikerjakan:**
    - [x] Menampilkan 4 kartu statistik sirkulasi peminjaman (Sedang Dipinjam, Aset Siap Dipinjam, Melewati Estimasi, Selesai Dikembalikan).
    - [x] Menampilkan tabel daftar aset yang sedang dipinjam beserta tombol aksi cepat **Kembalikan** dan daftar aset tersedia beserta tombol cepat **Pinjamkan**, dengan proporsi kolom yang dirapikan agar tombol aksi tidak terpotong.
    - [x] Menambahkan banner peringatan dan lonceng notifikasi di Topbar dinamis sesuai role (menampilkan daftar peminjaman melewati estimasi kembali untuk `admin_pinjam` & `superadmin` berbasis tanggal lokal WIB) yang dapat diklik langsung menuju halaman detail aset terkait (`/aset/:kodeAset`).
    - [x] Memperbaiki tombol ikon kalender eksplisit pada input tanggal pinjam/estimasi kembali, menyinkronkan navigasi tombol kembali di `ProfilKaryawanView.vue` sesuai asal halaman (`Modul Peminjaman` vs `Riwayat Peminjaman`), serta menyesuaikan layout form & tabel agar responsif di layar mobile (~400px).
  - **Skenario & edge case yang diuji:**
    - [x] Login sebagai `admin_pinjam` menampilkan Modul Peminjaman, sedangkan login sebagai `admin_aset`, `admin_karyawan`, `superadmin`, dan `staff` tetap menampilkan dashboard dan notifikasi yang sesuai hak aksesnya.
    - [x] Klik lonceng notifikasi maupun tombol barang di banner keterlambatan langsung mengarahkan ke halaman detail aset terkait (`/aset/:kodeAset`).
    - [x] Pengembalian aset dengan kondisi *Rusak Berat* otomatis mengubah status aset menjadi *Perbaikan* dan mencatat log *Maintenance* secara terpusat di store tanpa duplikasi.
    - [x] Tampilan diuji pada lebar layar HP (~375px–400px): drawer sidebar, kartu statistik 2 kolom, tabel responsif, dan form input tanggal bertumpuk 1 kolom tanpa terpotong.
- **Kesulitan:** di awal pengerjaan, tampilan utama untuk `admin_pinjam` masih menyatu dan sama dengan dashboard aset biasa, lalu beberapa logika penyimpanan serta pengecekan tanggal keterlambatan sempat terpisah di komponen (belum terpusat di store) dan tombol kalender/tampilan mobile di modal peminjaman sempat terpotong. Sekarang udah saya pisah menjadi 1 modul khusus (`ModulPeminjamanAdmin.vue`) dengan tampilan yang berbeda dan fokus ke sirkulasi peminjaman, serta udah dilakukan *polish pass* pada notifikasi lonceng Topbar, navigasi asal halaman, dan lebar kolom tabel.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W1.T2.1
- **Status:** done
- **Capaian:** saya udah konfirmasi langsung ke mentor soal poin revisi `"pinjam aircode"` yang sempat bikin bingung di log sebelumnya. dari jawaban mentor (*"Iya bener yg QR code itu, typo sepertinya mas"*), kata `"aircode"` itu cuma salah ketik (typo) dari **QR Code**. jadi maksud alurnya nanti bukan fitur terpisah yang aneh, melainkan fitur peminjaman lewat scan **QR Code barang/aset** dan **QR Code karyawan** agar proses catat peminjaman lebih cepat tanpa perlu mengetik nama barang dan peminjam satu per satu (dan fiturnya masuk ke daftar backlog pengembangan berikutnya bersama migrasi ke database).
- **Kesulitan:** awal awal saya bingung soal fitur ini karna istilah `"aircode"` belum jelas maksudnya. sesuai aturan di panduan baru, saya gak menebak nebak sendiri sebelum dikerjakan. soalnya baru dengan soal aircode, rupanya typo....
<!-- ENTRY END -->

---

## 2026-12-16

<!-- ENTRY START -->

### Task: M6.W1.T
- **Status:** done
- **Capaian:** saya udah melakukan *polish*, perbaikan bug, dan penambahan alur perbaikan aset pada aplikasi `simaset` biar tampilan mobile, informasi batas peminjaman, filter kondisi, serta riwayat dan estimasi perbaikan aset makin lengkap dan konsisten:
  - [x] Mengubah komponen `DsSelect.vue` dari `<select>` bawaan browser menjadi custom dropdown yang lebar menunya terkunci 100% mengikuti kotak pemicunya dan mendukung prop `disabled`, biar pas buka form **Edit Data Karyawan** (kolom Divisi & Hak Akses Role) maupun form dan filter lainnya di layar HP (~375px–400px), daftar pilihannya gak melar keluar frame modal lagi.
  - [x] Menampilkan informasi peminjam dan tanggal estimasi kembali langsung di **Daftar Aset** (`DaftarAsetView.vue`) untuk aset yang berstatus `Dipinjam`, lengkap dengan badge merah **`• Melewati Estimasi (Batas: ...)`** kalau udah lewat hari ini biar langsung ketahuan barang mana yang telat dikembalikan.
  - [x] Menambahkan banner peringatan merah batas pengembalian di bagian atas **Detail Aset** (`DetailAsetView.vue`) saat peminjaman aktif melewati estimasi, menampilkan badge `Est: ...` pada kolom **Estimasi / Kembali** di tabel riwayat peminjaman (`DetailAsetView.vue` & `RiwayatPeminjamanView.vue`), serta menampilkan baris **Estimasi Kembali** di modal **Konfirmasi Pengembalian Aset**.
  - [x] Menyesuaikan warna kotak **Catatan Kembali** di **Riwayat Peminjaman** (`RiwayatPeminjamanView.vue`) berdasarkan `kondisiKembali` (merah + tag `• rusak berat` untuk kondisi **Rusak Berat**, oranye + tag `• perlu perbaikan` untuk **Rusak Ringan**, dan hijau untuk **Baik** / **Sangat Baik**) biar selaras sama halaman **Detail Aset** meskipun teks catatannya gak pakai kata "rusak".
  - [x] Menambahkan filter gabungan **`Perlu Tindak Lanjut`** di **Daftar Aset** (`DaftarAsetView.vue`) beserta chip kuning `Kondisi: Rusak Ringan` di kolom status, serta mengarahkan tombol **`Cek Aset ->`** pada banner peringatan di **Dashboard** (`DashboardView.vue`) ke filter gabungan tersebut supaya aset berstatus `Maintenance` maupun aset `Tersedia` yang kondisinya `Rusak Ringan` langsung tampil barengan.
  - [x] Menambahkan action `mulaiPerbaikanAset` dan `selesaiPerbaikanAset` di `peminjamanStore.js` beserta tombol **`Perbaikan`** dan **`Selesai Perbaikan`** + modalnya di **Detail Aset** (`DetailAsetView.vue`) khusus `admin_aset` & `superadmin`, lengkap dengan tombol **`Pilih via Kalender`** (kalender mini di dalam modal biar gak tembus batas modal di desktop maupun HP) supaya teknisi bisa mulai perbaikan atau mengisi estimasi selesai dan tindakan perbaikan pada aset yang otomatis masuk `Maintenance`, dan saat selesai diperbaiki riwayat estimasi maupun catatan hasil perbaikannya tercatat jelas buat `admin_aset` maupun `admin_pinjam`.
  - [x] Membatasi tampilan notifikasi kondisi dan perbaikan aset (`Maintenance` & `Rusak Ringan`) di **Dashboard** (`DashboardView.vue`), badge merah menu sidebar **Daftar Aset**, dan lonceng notifikasi header (`AppLayout.vue`) khusus untuk `admin_aset` dan `superadmin`, sehingga akun `admin_karyawan` gak ikut dibebani notif teknis barang rusak yang di luar tugas kepegawaiannya.
- **Kesulitan:** pas saya tes di layar HP (~390px), pilihan dropdown bawaan browser di form **Edit Data Karyawan** sempat melar keluar batas modal, dan tanggal batas estimasi kembali belum kelihatan di **Daftar Aset** maupun **Detail Aset**. Selain itu pas saya tes ngembaliin aset dengan kondisi **Rusak Berat** di **Riwayat Peminjaman**, kotak catatan kembalinya masih berwarna hijau karena teks catatannya gak mengandung kata "rusak", pas klik tombol **`Cek Aset ->`** di **Dashboard** yang muncul cuma aset `Maintenance` tanpa menyertakan `Rusak Ringan`, dan pas aset `Rusak Berat` otomatis masuk `Maintenance` belum ada tombol **`Perbaikan`** buat ngisi estimasi waktu selesai dan tindakan teknisi maupun kalender mini di dalam modalnya.
<!-- ENTRY END -->

---

## 2026-12-17

<!-- ENTRY START -->

### Task: M6.W1.T
- **Status:** done
- **Capaian:** saya lanjut *polish* form, merapikan komponen dropdown autofill, menyeragamkan modal konfirmasi hapus, dan memperbaiki alur pencatatan riwayat perbaikan aset serta penomoran ID otomatis pada aplikasi `simaset`:
  - [x] Mengubah kolom **Kategori** di `FormAsetView.vue` jadi input ketik + autofill (sama kayak **Lokasi Penyimpanan**), lengkap dengan `rapikanNilaiDenganDaftar()` supaya kategori baru langsung tersimpan dan gak dobel beda huruf besar/kecil.
  - [x] Merapikan layout form di layar Mobile (`max-width: 640px`) pada `FormAsetView.vue` jadi 1 kolom biar kolom **Nomor Seri (Serial Number)** gak turun atau gak sejajar karena labelnya panjang.
  - [x] Menambahkan fitur filter & auto-fill dua arah antara **Divisi / Departemen** dan **Nama Peminjam** (ketik misalnya `"operas"` langsung nyaring karyawan di divisi itu, pilih karyawan tetap auto-fill divisi lengkap, dan kalau divisinya diubah pilihan nama otomatis ke-reset biar gak nyangkut).
  - [x] Membuat komponen reusable `DsCombobox.vue` di `components/Ds/` (lengkap dengan slot `#item` dan `#empty` serta pengaturan `z-index` biar dropdown gak ketutupan input lain), lalu memakainya untuk menggantikan dropdown manual di `FormAsetView.vue`, `ModulPeminjamanAdmin.vue`, serta `DetailAsetView.vue`.
  - [x] Mengganti dialog `confirm()` bawaan browser saat hapus karyawan di `DataKaryawanView.vue` menjadi `DsModal` konfirmasi hapus tanpa mengubah validasi keamanan yang ada.
  - [x] Memperbaiki tombol **Hapus Aset** di `FormAsetView.vue` dengan memisahkan footer tombol ke luar tag `<form>` dan membungkus `DsModal` dengan `<Teleport to="body">` supaya tidak ikut memicu submit form dan popup konfirmasi tampil normal.
  - [x] Merapikan alur log perbaikan di `peminjamanStore.js` (menghapus istilah **Tim Maintenance / IT**; saat baru dikembalikan **Rusak Berat** tercatat atas nama **Admin Peminjaman** menunggu perbaikan, lalu berubah jadi **Admin Aset** saat diproses perbaikan dan dicocokkan berdasarkan kode + nama aset).
  - [x] Menyeragamkan pembeda warna log perbaikan di `DetailAsetView.vue` dan `RiwayatPeminjamanView.vue` (warna oranye/kuning untuk **Rusak Ringan** dan merah untuk **Rusak Berat**), sekaligus menyamakan pencocokan `maintenanceAktif` pakai kode + nama aset.
  - [x] Memperbaiki penomoran ID aset otomatis di `src/stores/asetStore.js` dengan ikut mengecek riwayat `simaset_peminjaman` dan menambahkan *counter* permanen `simaset_last_aset_id` di `localStorage` (lewat helper `ambilAngkaKodeAset`, `hitungNomorTertinggi`, dan `perbaruiCounterAset`) supaya kode aset selalu maju (misal langsung ke `AST-008`) dan gak pernah dipakai ulang walaupun aset yang dihapus belum sempat punya riwayat, sementara arsip riwayat di `simaset_peminjaman` tetap aman gak ikut kehapus.
  - [x] Menambahkan *counter* permanen `simaset_last_karyawan_id` di `src/composables/useKaryawan.js` (lewat helper `ambilAngkaKodeKaryawan`, `hitungNomorTertinggi`, dan `perbaruiCounterKaryawan`) yang ikut mengecek riwayat `simaset_peminjaman` supaya kode karyawan (`KRY-xx`) selalu maju dan gak dipakai ulang walaupun karyawannya sudah dihapus.
  - [x] Mengubah kolom **Divisi** di modal Tambah/Edit pada `src/views/DataKaryawanView.vue` dari dropdown `DsSelect` (`+ Tambah Divisi Baru...`) menjadi `DsCombobox` biar bisa langsung pilih atau ketik divisi baru tanpa klik opsi tambahan, lengkap dengan `rapikanNilaiDenganDaftar()` supaya gak dobel beda huruf besar/kecil.
- **Kesulitan:** banyak bug yang saya temukan pada aplikas `siamset`, jadi waktu saya tes dan debugging sebagian bug keliatan sepele, tapi menurut saya itu harursnya ada pengaruhnya. salah satunya sempat nemu tombol **Hapus Aset** gak nampilin popup dan malah loncat ke **Detail Aset** karna footer tombol masih di dalam `<form>` jadi ikut ke-submit. Selain itu log perbaikan aset baru sempat bentrok dengan log lama barang yang sudah dihapus karena sama sama memakai kode yang sama, laporan **Rusak Berat** saat pengembalian langsung tertulis **Tim Maintenance / IT** padahal belum diproses **Admin Aset**, dan kode yang dihapus dan dipakai lagi sempat muncul lagi waktu barang yang dihapus belum punya riwayat.
<!-- ENTRY END -->

---

## 2026-12-18

<!-- ENTRY START -->

### Task: M6.W1.T3
- **Status:** ---
- **Capaian:** evaluasi untuk minggu ini di-skip dan digeser ke minggu depan, jadi saya lanjut testing nyari bug dan *polish* aplikasi `simaset`:
  - [x] Perbaiki bug dropdown yang bisa buka barengan dan saling timpa pada komponen `DsComboBox.vue` dengan memindahkan state bersama (`activeComboId` dan `urutanCombo`) ke blok `<script>` biasa di luar `<script setup>`, lengkap dengan `handleClickOutside` dan pembersihan `timerBlur` biar cuma 1 dropdown yang aktif dalam satu waktu.
  - [x] Rapikan input tanggal di `ModulPeminjamanAdmin.vue` dan `DetailAsetView.vue` (Modal Peminjaman & Modal Perbaikan) dengan menghapus tombol ikon kalender manual serta kalender mini (`mini-kalender-box`) agar pakai kalender bawaan browser semua.
  - [x] Kunci (`disabled`) input **Tanggal Pinjam** dan **Tanggal Mulai Perbaikan** supaya fix di tanggal hari ini dan tidak bisa diubah, sementara **Estimasi Kembali** dan **Estimasi Selesai Perbaikan** tetap bisa dipilih.
  - [x] Perbaiki ikon kalender bawaan yang nggak kelihatan dengan menambahkan `color-scheme: light` pada `.ds-input[type='date']` di `DsInput.vue` serta menyembunyikan ikon kalender untuk input yang `disabled`.
  - [x] Perbaiki pencocokan aset di `simpanPeminjaman()` pada `ModulPeminjamanAdmin.vue` biar memprioritaskan `formPinjam.kodeAset` dari dropdown sebelum fallback ke pencarian teks nama, supaya nggak salah pilih unit kalau ada aset bernama sama.
  - [x] Perbaiki `sinkronkanKaryawan()` dan `sinkronkanAset()` di `peminjamanStore.js` agar mencocokkan data murni berdasarkan kode (fallback ke nama cuma kalau kode kosong/`-`/`MANUAL`), biar data yang bernama sama nggak saling menimpa.
  - [x] Perbaiki `mulaiPerbaikanAset()` di `peminjamanStore.js` supaya tanggal **Estimasi Selesai** maintenance (`estimasiKembali`) bisa dikosongkan lagi kalau sebelumnya pernah diisi.
  - [x] Samakan syarat hitungan dan filter **Rusak Ringan** di `DaftarAsetView.vue` (`status !== 'Perbaikan' && kondisi === 'Rusak Ringan'`) agar angkanya sinkron dengan Dashboard dan chip.
  - [x] Perbaiki `sinkronLogMaintenance()` di `FormAsetView.vue` biar langsung memanggil action resmi `peminjamanStore` (`mulaiPerbaikanAset` & `selesaiPerbaikanAset`), nggak ubah `localStorage` manual lagi.
  - [x] Aktifkan validasi **Nomor Seri** (wajib isi & minimal 5 karakter) di mode Edit pada `FormAsetView.vue`, yang sebelumnya cuma jalan saat tambah aset baru.
  - [x] Kunci nilai `divisi` saat simpan peminjaman di `RiwayatPeminjamanView.vue` ke `karyawanTerpilih.value.divisi` supaya nggak tertimpa ketikan bebas.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-21 // Minggu 3

<!-- Pengerjaan task bulan 6 minggu 2 disini -->

<!-- ENTRY START -->

### Task: M6.W2.T1
- **Status:** done
- **Capaian:** saya polish / perbaiki bug yang ada di aplikasi `simaset` ini, dan menambahkan beberapa fitur baru :
  - [x] memperbaiki sistem login yang dimana kalau halaman di-refresh dia mental ke halaman login
  - [x] menambahkan pencatatan tanggal & jam otomatis (WIB) saat pendaftaran aset baru maupun pembaruan data aset (`asetStore.js`)
  - [x] menampilkan format tanggal dan jam WIB secara lengkap pada tabel, banner status aktif, spesifikasi aset, serta modal transaksi di halaman Riwayat Peminjaman, Detail Aset, dan Modul Peminjaman
  - [x] mengunci input tanggal pinjam pada form Catat Peminjaman di halaman Riwayat Peminjaman agar tanggal dan jam transaksi selalu sinkron saat disimpan
  - [x] membedakan indikator visual status perbaikan menjadi merah (`Menunggu Perbaikan`) saat baru dilaporkan Admin Peminjaman dan biru (`Sedang Diperbaiki`) setelah ditindaklanjuti Admin Aset pada halaman Detail Aset, Daftar Aset, Riwayat Peminjaman, dan Dashboard
  - [x] menyinkronkan notifikasi lonceng Topbar, badge Sidebar Daftar Aset, filter `Perlu Tindak Lanjut`, serta banner peringatan Dashboard agar otomatis hilang ketika aset rusak sudah ditangani Admin Aset
  - [x] memperbaiki form modal **Perbaiki Aset / Maintenance** pada `DetailAsetView.vue` dengan mengosongkan input rincian perbaikan secara default, menampilkan laporan awal dari Admin Peminjaman sebagai info *read-only*, serta mengunci dropdown **Tingkat Kerusakan** (`disabled`) agar tidak dapat diubah oleh Admin Aset
- **Kesulitan:** waktu menambahkan / perbaiki fitur yang ada di aplikasi `simaset` pasti selalu ada bug lagi yang muncul. cuma gapapa kita perbaiki aja bug yang ada sambil mencari bug yang belum ketmeu / tidak keliatan.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W2.T3
- **Status:** done
- **Capaian:** jadi saya udah melakukan riset perbandingan 3 opsi BaaS/database untuk rencana migrasi aplikasi `simaset` dari `localStorage` ke database :
  - **1. Supabase (SQL / PostgreSQL):**
    - **Tipe & Struktur:** Database relasional (tabel baris dan kolom mirip MySQL) yang mendukung relasi antar tabel (`aset`, `karyawan`, `peminjaman`).
    - **Auth Bawaan:** Tersedia (Supabase Auth, gratis hingga 50.000 pengguna aktif bulanan) untuk menggantikan simulasi login role admin di frontend nanti.
    - **Kemudahan Setup & Free Tier:** Setup cloud cukup mudah dengan SDK resmi JS (`@supabase/supabase-js`) serta tampilan *Table Editor* mirip spreadsheet; paket gratis menyediakan 500 MB database, 1 GB storage, dan unlimited API request (otomatis *pause* jika gak aktif 7 hari, bisa di-restore).
    - **Kecocokan dengan SIMASET:** Sangat cocok karna data `SIMASET` memang terstruktur dan saling berelasi antar aset, karyawan, dan riwayat peminjaman.
  - **2. Firebase / Cloud Firestore (NoSQL / Document):**
    - **Tipe & Struktur:** Database berbasis dokumen dan *collection* (bentuknya mirip objek JSON di `localStorage`).
    - **Auth Bawaan:** Tersedia (Firebase Authentication) untuk login email/password maupun akun Google.
    - **Kemudahan Setup & Free Tier:** Mudah disetup lewat akun Google tanpa kartu kredit dengan SDK resmi `firebase` serta fitur *real-time listener* bawaan; paket gratis (*Spark Plan*) menyediakan 1 GiB data, 50.000 baca/hari, dan 20.000 tulis/hari.
    - **Kecocokan dengan SIMASET:** Cocok untuk transisi cepat karna format datanya mirip JSON dan *real-time*, tapi relasi antar data tetap harus diatur manual lewat kode frontend.
  - **3. PocketBase (SQL / SQLite Self-Hosted):**
    - **Tipe & Struktur:** Database relasional SQLite yang dikemas dalam 1 file program ringan lengkap dengan dashboard admin dan fitur *real-time*.
    - **Auth Bawaan:** Tersedia (email/password, OAuth2, OTP) dan bisa memisahkan koleksi akun admin.
    - **Kemudahan Setup & Free Tier:** Software gratis open-source (MIT) dan sangat cepat dijalankan di laptop lokal lewat SDK `pocketbase`, tetapi lebih teknis untuk dipakai online karena harus menyewa dan mengelola server/VPS sendiri.
    - **Kecocokan dengan SIMASET:** Cukup cocok dari sisi struktur tabel relasional dan ringan untuk internal kantor, namun butuh usaha tambahan untuk urusan hosting server dibanding layanan cloud.
- **Kesulitan:** masih belum tau saya mau pakai database yang mana untuk di pakai di aplikasi `simaset` nantinya.
<!-- ENTRY END -->

---

## 2026-12-22

<!-- ENTRY START -->

### Task: M6.W2.T1.1
- **Status:** done
- **Capaian:** jadi saya melakukan polish aplikasi nya lagi dan menemukan bug:
  - [x] memperbaiki warna kotak **Hasil Perbaikan** di tabel riwayat `DetailAsetView.vue` yang sebelumnya ikut berubah jadi merah atau oranye gara-gara ada kata kunci kerusakan (seperti "retak" atau "patah") di catatan teknisi, padahal kondisi akhirnya sudah dipilih `Baik` atau `Sangat Baik`
  - [x] menghapus opsi `Rusak Berat` pada dropdown **Kondisi Setelah Perbaikan** di modal **Selesai Perbaikan**, supaya aset yang kondisinya masih rusak berat tidak lolos berubah status menjadi `Tersedia` dan ikut terpinjam
  - [x] perbaikan bug warna badge catatan pengembalian (`tipeCatatanKembali`) pada `RiwayatPeminjamanView.vue` dan `DetailAsetView.vue` agar memprioritaskan kondisi fisik pengembalian (`Baik` / `Sangat Baik` tetap hijau) sebelum pengecekan kata kunci catatan.
  - [x] penambahan validasi kelengkapan form peminjaman wajib isi (`formPinjamLengkap`), penguncian tombol `Simpan Peminjaman` (`:disabled`), dan pengecekan tanggal estimasi kembali pada `ModulPeminjamanAdmin.vue`, `RiwayatPeminjamanView.vue`, dan `DetailAsetView.vue`.
  - [x] memperbaiki form `tambah aset` dan `edit aset` (`FormAsetView.vue`) dimana sebelum nya bisa input aset tanpa mengisi kolom catatan dan tombol simpan belum terkunci (`:disabled`), sekalian benerin pengecekan `Tanggal Pembelian` yang `disabled` waktu edit aset lama supaya tetap bisa disimpan
  - [x] memperbaiki modal **Konfirmasi Pengembalian Aset** pada `ModulPeminjamanAdmin.vue` dan `RiwayatPeminjamanView.vue` yang sebelumnya masih bisa klik tombol `Tandai Dikembalikan` walau kolom `Catatan Pengembalian` kosong, sekarang kolom catatan wajib diisi dan tombolnya otomatis terkunci (`:disabled`) kalau masih kosong
  - [x] membuat komponen popup reusable `FormAsetModal.vue` pakai komponen Ds (DsModal, DsInput, DsCombobox, DsSelect, DsButton) untuk form tambah dan edit aset., menghubungkan tombol Edit Aset (beserta aksi hapus aset) pada `DetailAsetView.vue` ke popup FormAsetModal, menghubungkan tombol + Tambah Aset pada `DaftarAsetView.vue` ke popup FormAsetModal dengan pembaruan daftar aset dan notifikasi sukses otomatis, menghubungkan tombol + Tambah Aset pada `DashboardView.vue` ke popup FormAsetModal agar konsisten tanpa berpindah ke halaman penuh.
- **Kesulitan:** ---
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W2.T4
- **Status:** done
- **Capaian:** memutuskan database/BaaS yang akan digunakan untuk migrasi aplikasi `simaset` dari `localStorage` ke penyimpanan cloud:
  - [x] memilih **Supabase** (PostgreSQL) sebagai database utama untuk pengembangan SIMASET berikutnya
  - [x] menuliskan alasan keputusan berdasarkan minat eksplorasi serta kesesuaiannya dengan modul dan alur kerja SIMASET:
    1. **Minat & Tujuan Pembelajaran:** saya tertarik coba untuk pakai supabase dan mempelajari langsung cara kerja Supabase (PostgreSQL + BaaS) dalam pengembangan aplikasi web modern berbasis Vue.js & Vite, sehingga sekaligus menambah pengalaman baru di luar stack lokal yang biasa dipakai. sebelum nya untuk database saya cuma pakai `MySQL` dan `PHPMyAdmin`, biasanya saya pakai `XAMPP` untuk database. jadi ini menurut saya cukup menarik perhatian saya.
    2. **Kesesuaian dengan Modul Inti SIMASET:** Data antar-modul di SIMASET saling berkaitan erat—mulai dari **Modul Master Aset**, **Data Karyawan**, **Modul Peminjaman & Pengembalian** (validasi batas maksimal 2 aset aktif per karyawan), hingga **Modul Maintenance/Perbaikan** (sinkronisasi status rusak berat dan jadwal perbaikan). Struktur tabel relasional di Supabase sangat pas untuk menjaga keterhubungan data tersebut tanpa berantakan.
    3. **Sinkronisasi Multi-Admin Antar Perangkat:** Menggantikan `localStorage` yang hanya tersimpan di satu browser, agar perubahan status aset, riwayat transaksi, maupun notifikasi kerusakan barang yang diinput oleh **Admin Peminjaman** dapat langsung terbaca secara sinkron oleh **Admin Aset**.
    4. **Dukungan Autentikasi & Pembagian Role:** Mendukung kebutuhan pemisahan hak akses **Admin Aset**, **Admin Peminjaman**, dan **Superadmin** secara terpusat serta memiliki paket gratis yang memadai untuk tahap migrasi dan demo proyek PKL.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-23

<!-- ENTRY START -->

### Task: M6.W2.T1.2
- **Status:** done
- **Capaian:** saya melakukan polish dan memastikan lagi aplikasi `simaset` ini berjalan dengan baik dan tidak ada bug:
  - [x] memeriksa form edit karyawan dimana saya edit karyawan yang lagi minjam barang, dan edit namanya dll, hasilnya sinkron ke riwayat aset.
  - [x] mengunci dropdown Kondisi Fisik dan Status Ketersediaan Aset pada `FormAsetModal.vue` waktu aset berstatus Perbaikan (Maintenance) agar siklus perbaikan tetap melalui tombol Perbaiki dan Selesai Perbaikan di halaman Detail Aset.
  - [x] mengunci kolom Kode Karyawan (disabled) pada mode Tambah Karyawan di `DataKaryawanView.vue` biar penomoran ID selalu dibuat otomatis secara berurutan oleh sistem tanpa dapat diubah manual.
  - [x] menambahkan validasi kelengkapan form (formLengkap) pada modal Tambah & Edit Karyawan di `DataKaryawanView.vue` untuk ngunci tombol Simpan Data (:disabled) selama kolom wajib belum terisi dengan benar.
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-24

<!-- Cuti natal bersama -->

---

## 2026-12-25

<!-- Libur Hari Raya Natal -->

---

## 2026-12-28 // Minggu 4

<!-- Pengerjaan task bulan 6 minggu 3 disini -->

<!-- ENTRY START -->

### Task: M6.W3.T1 (ID sementara, nunggu breakdown resmi)
- **Status:** done
- **Capaian:** melanjutkan hasil keputusan di `M6.W2.T4` dengan mulai melakukan setup awal koneksi database **Supabase** ke project `simaset` secara terpisah dulu biar gak mengganggu fitur `localStorage` yang udah jalan:
  - [x] membuat organization baru (`GZ_123`, paket Free) dan project database baru (`SIMASET_app Project`) di dashboard Supabase
  - [x] meng-install library resmi `@supabase/supabase-js` di dalam folder project `submissions/M5.Project/simaset`
  - [x] membuat file `.env` untuk menyimpan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`, serta menambahkan `.env` ke dalam `.gitignore` agar kredensial gak ikut ter-push ke GitHub
  - [x] membuat file jembatan koneksi `src/lib/supabase.js` pakai `createClient` dari `@supabase/supabase-js`
  - [x] membuat tabel uji coba `tes_koneksi` (kolom `id`, `created_at`, `pesan`) di Supabase Table Editor dan mengaktifkan `Data API access`
  - [x] membuat halaman tes polos `src/views/TesSupabaseView.vue` beserta rute sementara `/tes-supabase` di `src/router/index.js` untuk menguji operasi kirim (`insert`) dan baca (`select`) data
  - [x] **Skenario yang diuji:** mengirim pesan `"Tes Pertama kali Supabase SIMASET"` dari form `/tes-supabase`, memverifikasi data masuk dan tampil kembali di daftar (`#1 - Tes Pertama kali Supabase SIMASET`), serta memastikan tombol kirim terkunci saat proses berjalan dan input kosong gak terkirim
- **Kesulitan:** di awal sempat bingung cara kerja pembuatan file `.env` dan pengaturan akses API tabel (`Data API access`) di dashboard Supabase.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W3.T1.1 (ID sementara, tunggu breakdown resmi)
- **Status:** done
- **Capaian:** melakukan polish aplikasi lagi, jadi saya menambahkan sistem notifikasi perbaikan (*maintenance*) yang melewati batas estimasi selesai beserta fitur perpanjangan durasi perbaikan khusus untuk **Admin Aset** dan **Superadmin** (serupa dengan peringatan keterlambatan peminjaman pada Admin Peminjaman):
  - [x] menambahkan getter `maintenanceTerlambat` dan action `perpanjangPerbaikanAset` di `src/stores/peminjamanStore.js` untuk mendeteksi perbaikan yang melewati tanggal estimasi serta memperbarui tanggal estimasi baru beserta catatan alasannya tanpa menghapus keluhan awal
  - [x] memperbarui `src/layouts/AppLayout.vue` biar perbaikan yang melewati estimasi muncul di lonceng notifikasi Topbar (`• Perbaikan Lewat Estimasi`) dan badge merah menu **Daftar Aset** pada Sidebar tanpa duplikasi notifikasi
  - [x] menambahkan banner peringatan merah di `src/views/DashboardView.vue` untuk menampilkan daftar perbaikan aset yang melewati estimasi beserta tombol pintasan `Tindak Lanjuti ->`
  - [x] memperbarui `src/views/DetailAsetView.vue` dengan indikator peringatan `(Melewati Estimasi)` pada banner status & tabel riwayat, serta menambahkan tombol dan modal **Perpanjang Durasi** di samping tombol **Selesai Perbaikan**
- **Kesulitan:** ---
<!-- ENTRY END -->

---

## 2026-12-29

<!-- ENTRY START -->

### Task: M6.W3.T2 (ID sementara, tunggu breakdown resmi)
- **Status:** done
- **Capaian:** saya lanjut migrasi aplikasi `SIMASET` di branch `M6-W3/eksperimen-supabase` dari yang awalnya pakai `localStorage` sekarang full pakai database `Supabase` (Database 1 / sandbox):
  - [x] buat branch baru dengan nama `M6-W3/eksperimen-supabase` untuk migrasi dan polish aplikasi `simaset` ini.
  - [x] buat 4 tabel inti di `Supabase` (`aset`, `karyawan`, `peminjaman`, dan `perbaikan`) lengkap dengan konfigurasi akses API (`UNRESTRICTED`) serta mengaktifkan `Realtime` supaya tabel auto-refresh saat ada transaksi baru
  - [x] memisahkan tabel `perbaikan` tersendiri dari tabel `peminjaman` supaya data transaksi pinjam-kembali karyawan dan riwayat maintenance barang rusak/selesai lebih rapi dan jelas
  - [x] ubah `src/stores/asetStore.js` untuk menghubungkan CRUD aset (`tambah`, `edit`, `hapus`) dan *auto-seed* data awal ke tabel `aset` di `Supabase`
  - [x] perbaiki `src/components/FormAsetModal.vue` dengan mengunci (`disabled`) input `Kode Aset` saat tambah maupun edit aset agar penomoran `AST-xxx` otomatis dan tidak bisa diubah manual
  - [x] ubah `src/composables/useKaryawan.js` agar data karyawan, proteksi role admin, dan validasi login langsung membaca & menyimpan ke tabel `karyawan` di `Supabase`
  - [x] ubah `src/stores/peminjamanStore.js` agar transaksi peminjaman/pengembalian tersinkron ke tabel `peminjaman`, sedangkan alur mulai perbaikan, perpanjang durasi, dan selesai perbaikan tersinkron ke tabel `perbaikan`
- **Kesulitan:**
  - Sempat terbaca data & counter lama dari `localStorage` sehingga kode aset loncat ke `AST-020` dan muncul riwayat lama; sudah diatasi dengan membersihkan (`Clear`) `localStorage` dan `sessionStorage` di browser sehingga kode kembali urut ke `AST-007`.
  - Saat membuat tabel `peminjaman` sempat terlewat kolom `kode_peminjam` dan muncul error `401 permission denied` setelah dibuat ulang lewat `SQL Editor`; sudah diatasi dengan menjalankan `GRANT ALL` untuk role API dan menonaktifkan RLS.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W3.T2.1 (ID sementara, tunggu breakdown resmi)
- **Status:** done
- **Capaian:** saya polish lagi aplikasi `simaset` setelah migrasi ke `database`, jadi yang saya polish dan saya temukan itu adalah:
  1. menambahkan *loading state* seragam (`350 ms`) pada seluruh tombol aksi simpan, peminjaman, pengembalian, maintenance, dan hapus data biar feedback proses lebih konsisten.
  2. ngunci tombol waktu proses berlangsung (*disabled* + label status seperti `Menyimpan...`, `Memproses...`, `Menghapus...`) untuk mencegah *double-click* / *double-submit* di 5 komponen utama (`FormAsetView.vue`, `ModulPeminjamanAdmin.vue`, `RiwayatPeminjamanView.vue`, `DetailAsetView.vue`, dan `DataKaryawanView.vue`) tanpa mengubah UI maupun alur sistem.
  3. memasang animasi *skeleton loading* yang responsif di `DashboardView.vue` dan `ModulPeminjamanAdmin.vue` (tetap pakai komponen *reusable* `DsCard`, `DsButton`, `DsStatCard`, `DsInput`, `DsSelect`, `DsComboBox`, dan `DsModal`) tanpa mengubah tampilan maupun alur sistem.
  4. mengecek sinkronisasi *realtime* di `asetStore.js`, `peminjamanStore.js`, dan `useKaryawan.js` (udah aktif via *channel* Supabase Realtime untuk tabel `aset`, `peminjaman`, `perbaikan`, dan `karyawan` supaya angka statistik, *banner*, serta daftar tetap nyambung antar browser).
  5. melakukan pull ke branch main hasil dari coba migrasi ke database tadi.
- **Kesulitan:** waktu saya coba aplikasi simaset ini ada beberapa hal yang harus di polish dan di fix bug nya, sedikit susah untuk menemukan nya karna ini bug nya bukan bug yang terlalu nampak secara visual. memastikan *skeleton loading* gak bentrok sama *layout* responsif *mobile* dan memverifikasi *state computed* di dashboard tetap membaca *store* yang sama tanpa duplikasi *listener*.
<!-- ENTRY END -->

---

## 2026-12-30

<!-- ENTRY START -->

### Task: M6.W3.T2.2 (ID sementara, tunggu breakdown resmi)
- **Status:** done
- **Capaian:** saya mengupdate aplikasi `simaset` khususnya pada halaman / role `admin peminjaman` dengan menambahin fitur **Cek Kuota & Riwayat Peminjaman** tanpa membuka akses menu master `Data Karyawan` (yang tetap khusus untuk `superadmin` dan `admin karyawan`):
  - [x] menambahkan tombol `Cek Kuota` di header `Pusat Layanan Peminjaman Aset` menggunakan komponen `DsButton`
  - [x] membuat popup modal pencarian 2 arah (`DsModal` + `DsInput`) supaya `admin peminjaman` bisa mencari berdasarkan **nama / kode / divisi karyawan** maupun berdasarkan **nama / kode aset** untuk melihat barang apa saja yang **sedang dipinjam** dan **pernah dipinjam**
  - [x] menampilkan indikator sisa kuota aktif tiap karyawan (`0/2`, `1/2`, atau `Penuh 2/2`) beserta tombol cepat `Histori` (mengarah ke detail profil & riwayat karyawan) dan `Pinjamkan` (otomatis mengisi data karyawan ke form peminjaman jika kuota masih tersedia)
  - [x] merapikan ukuran tombol header di desktop agar lebih proporsional, menyusun tombol header menjadi grid sejajar 2 kolom di tampilan *mobile*, serta memindahkan tombol `Tutup` modal ke bagian atas agar tidak perlu *scroll* ke bawah
- **Kesulitan:** menyesuaikan ukuran dan tata letak tombol aksi di header `ModulPeminjamanAdmin.vue` agar tetap rapi di layar *desktop* maupun *mobile*, serta mengatur posisi tombol `Tutup` dan tinggi daftar di dalam `DsModal` supaya header modal tidak terpotong.
<!-- ENTRY END -->

<!-- ENTRY START -->

### Task: M6.W3.T2.3 (ID sementara, tunggu breakdown resmi)
- **Status:** done
- **Capaian:** saya membuat sistem QR Code lengkap (generator & scanner) pada aplikasi `simaset` sekaligus memperbaiki validasi input tanggal estimasi di form peminjaman dan perbaikan aset, detail yang udah saya kerjakan:
  - [x] saya buat di branch `M6-W3/fitur-qr-simaset`
  - [x] install `qrcode` dan `html5-qrcode` di project `simaset` ini
  - [x] buat komponen reusable `QrCodeBox.vue` untuk generate QR code lengkap dengan fitur unduh stiker/kartu QR format PNG
  - [x] tambah fitur **QR Aset** di halaman Detail Aset (muncul lewat tombol di dalam popup modal, responsif di mobile, otomatis mengikuti perubahan data aset, dan saat di-scan menampilkan kode aset, nama aset, kategori, nomor seri, lokasi, tanggal pembelian, dan spesifikasi)
  - [x] tambah fitur **QR Karyawan** di halaman Profil & Histori Karyawan (muncul lewat popup modal dan saat di-scan menampilkan kode karyawan, nama, divisi, role, email, dan alamat)
  - [x] buat komponen `QrScannerModal.vue` dan integrasikan ke `ModulPeminjamanAdmin.vue` untuk scan QR menggunakan kamera maupun upload gambar (PNG/JPG):
    - scan dari header **Scan QR** otomatis mendeteksi QR aset (`Tersedia` langsung buka modal Catat Peminjaman, `Dipinjam` langsung buka modal Konfirmasi Pengembalian) maupun QR karyawan (langsung buka modal peminjaman dengan data peminjam terisi)
    - scan cepat dari dalam modal **Catat Peminjaman** lewat tombol **Scan QR Aset** dan **Scan QR Karyawan** lengkap dengan validasi status aset & data terdaftar
  - [x] perbaiki validasi input tanggal (`estimasiKembali`, `estimasiSelesai`, dan perpanjangan durasi perbaikan) di `ModulPeminjamanAdmin.vue`, `DetailAsetView.vue`, dan `RiwayatPeminjamanView.vue` memakai `watch` supaya otomatis menolak dan mereset pilihan tanggal sebelum hari ini / tanggal pinjam saat diakses lewat date picker iOS Safari maupun browser lainnya
  - membuat PR untuk update aplikasi `simaset`
- **Kesulitan:**
  - Date picker bawaan iOS Safari tetap mengizinkan pengguna memilih tanggal sebelum hari ini / tanggal pinjam meskipun atribut `:min` udah dipasang di `<input type="date">`, sehingga perlu ditambah penjagaan `watch` di tiga file form (`ModulPeminjamanAdmin.vue`, `DetailAsetView.vue`, dan `RiwayatPeminjamanView.vue`), tetapi emang bawaan dari IOS nya jadi emang ga bisa di kunci, sedangkan di Android bisa.
  - menyesuaikan logika pembacaan hasil scan QR (`html5-qrcode`) agar bisa membedakan konteks scan dari tombol header utama dengan tombol scan cepat di dalam modal peminjaman, sekaligus memastikan tampilan modal QR dan kamera tetap responsif di layar HP.
<!-- ENTRY END -->

---

## 2026-12-31

<!-- ENTRY START -->

### Task: M6.W3.T3 (ID sementara, tunggu breakdown resmi)
- **Status:** done
- **Capaian:** cek dan periksa lagi aplikasi `simaset` untuk memastikan gak ada bug dan aplikasi berjalan dengan baik, sekaligus menambahkan fitur toggle lihat password di form edit karyawan dan fitur unduh QR Code massal (ZIP & PDF):
  - [x] cek ulang aplikasi `simaset` biar berjalan dengan lancar
  - [x] tambah tombol **Lihat / Sembunyikan** password pada kolom **Password Baru** di modal Edit Karyawan (`DataKaryawanView.vue`) supaya admin lebih gampang ngecek sandi baru saat diketik
  - [x] install package `jszip` dan `jspdf` untuk kebutuhan export stiker QR Code massal langsung di browser
  - [x] buat helper `src/utils/qrBatchExport.js` untuk generate gambar stiker QR PNG (`440x540 px` sesuai desain `QrCodeBox.vue`), menyisipkan tanggal lokal otomatis (`YYYY-MM-DD`) pada nama file unduhan, serta export ke arsip `.zip` (file PNG terpisah) maupun `.pdf` siap cetak (grid 3 kolom × 4 baris per halaman A4) lengkap dengan pelacakan progres
  - [x] buat komponen modal reusable `src/components/QrBatchDownloadModal.vue` lengkap dengan pencarian, filter kategori/divisi, tombol **Reset** khusus tampilan mobile/HP, checkbox pilihan satuan maupun **Pilih Semua**, indikator progres real-time (`Memproses X/Y...`), keterangan layout cetak PDF A4, notifikasi sukses unduhan, serta tombol **Unduh ZIP** dan **Unduh PDF**
  - [x] perbaiki layout daftar pilihan di `QrBatchDownloadModal.vue` agar checkbox, kode (`AST-xxx` / `KRY-xxx`), serta nama aset/karyawan tampil sejajar rapi tanpa scrollbar ganda di desktop maupun HP
  - [x] pasang tombol dan popup **Unduh QR Massal** di halaman **Daftar Aset** (`DaftarAsetView.vue` khusus `superadmin` & `admin_aset`) dan halaman **Data Karyawan** (`DataKaryawanView.vue` khusus `superadmin` & `admin_karyawan`)
  - [x] tambah pilihan ukuran cetak PDF kertas A4 (**Standar 3×4**, **Sedang 4×5**, dan **Kecil 5×6**) di `qrBatchExport.js` dan `QrBatchDownloadModal.vue` untuk menyesuaikan ukuran stiker dengan dimensi barang
  - [x] tambah stempel waktu lengkap sampai detik (`YYYY-MM-DD_HH-MM-SS`) pada penamaan file hasil unduhan ZIP maupun PDF di `qrBatchExport.js` biar nama file selalu unik saat diunduh berulang kali
  - [x] ubah dua tombol unduh di `QrBatchDownloadModal.vue` menjadi switch pilihan format (**ZIP (PNG)** vs **PDF (Siap Cetak)**) dengan 1 tombol aksi dinamis di footer, serta menampilkan dropdown ukuran cetak hanya saat mode PDF aktif (responsif di desktop maupun HP)
- **Kesulitan:**
  - Aturan CSS global `.ds-modal-body :deep(input) { width: 100% }` pada `DsModal.vue` sempat membuat checkbox di modal unduh QR massal melebar dan menjepit teks nama item, sehingga diatasi dengan mengunci ukuran checkbox (`16px × 16px`) di `QrBatchDownloadModal.vue` tanpa mengubah komponen modal utama.
  - Menyesuaikan proporsi ukuran stiker QR (`440x540 px`) agar muat rapi dalam susunan grid 3×4 di kertas A4 saat di-export ke PDF tanpa terpotong, sekaligus memastikan isi payload teks QR massal sama persis dengan QR satuan agar tetap terbaca oleh `QrScannerModal.vue`.
  - form unduh QT awal nya masih berantakan, tampilan cukup ribet, namum saya buat jadi ringkas dan bagus dan profesional.
<!-- ENTRY END -->

---

## 2027-01-01 

<!-- Cuti tanggal merah, tahun baru -->