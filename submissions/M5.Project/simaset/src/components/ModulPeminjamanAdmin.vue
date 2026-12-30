<template>
  <div class="modul-pinjam-wrap">
    <!-- Header Modul Peminjaman -->
    <div class="modul-header">
      <div>
        <div class="modul-badge-row">
          <span class="modul-tag">Modul Peminjaman Terpadu</span>
        </div>
        <h2 class="modul-title">Pusat Layanan Peminjaman Aset</h2>
        <p class="modul-subtitle">
          Kelola transaksi pinjam, pantau tenggat pengembalian, dan cek kuota karyawan dalam satu layar
        </p>
      </div>

      <div class="modul-header-actions">
        <DsButton variant="secondary" size="small" @click="bukaScannerUtama">
          Scan QR
        </DsButton>
        <DsButton variant="secondary" size="small" @click="bukaModalCekKaryawan">
          Cek Kuota
        </DsButton>
        <DsButton variant="secondary" size="small" @click="router.push('/riwayat')">
          Riwayat Lengkap ({{ peminjamanStore.daftarPeminjaman.length }})
        </DsButton>
        <DsButton
          variant="primary"
          size="medium"
          class="btn-catat-utama"
          @click="bukaModalPinjam()"
        >
          + Catat Peminjaman
        </DsButton>
      </div>
    </div>

    <!-- Notifikasi Sukses Transaksi -->
    <div
      v-if="pesanSukses"
      class="status-pill status-pill--green"
      style="border-radius:8px; padding:10px 14px;"
    >
      {{ pesanSukses }}
    </div>

    <!-- Notifikasi Peringatan Hasil Scan QR -->
    <div
      v-if="pesanPeringatanScan"
      class="alert-error"
      style="margin-bottom:0;"
    >
      {{ pesanPeringatanScan }}
    </div>

    <!-- State: Skeleton Loading Saat Pertama Buka -->
    <template v-if="isLoading">
      <!-- 4 Kartu Statistik Skeleton -->
      <div class="modul-stats-grid" aria-busy="true">
        <DsCard
          v-for="n in 4"
          :key="`skel-mod-stat-${n}`"
          variant="outlined"
          class="skel-stat-card"
        >
          <span class="skeleton-box skeleton-stat-label"></span>
          <span class="skeleton-box skeleton-stat-value"></span>
          <span class="skeleton-box skeleton-stat-desc"></span>
        </DsCard>
      </div>

      <!-- Grid Utama 2 Kolom Skeleton -->
      <div class="modul-main-grid" aria-busy="true">
        <DsCard variant="outlined" class="modul-panel">
          <div class="panel-head">
            <div class="skeleton-text-group">
              <span class="skeleton-box skeleton-panel-title"></span>
              <span class="skeleton-box skeleton-panel-sub"></span>
            </div>
            <span class="skeleton-box skeleton-search-box"></span>
          </div>
          <div class="table-responsive">
            <table class="data-table modul-table">
              <thead>
                <tr>
                  <th>ASET</th>
                  <th>PEMINJAM</th>
                  <th>TENGGAT</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="n in 4" :key="`skel-mod-row-${n}`">
                  <td>
                    <div class="skeleton-text-group">
                      <span class="skeleton-box skeleton-title"></span>
                      <span class="skeleton-box skeleton-sub"></span>
                    </div>
                  </td>
                  <td>
                    <div class="skeleton-text-group">
                      <span class="skeleton-box skeleton-peminjam"></span>
                      <span class="skeleton-box skeleton-sub"></span>
                    </div>
                  </td>
                  <td class="text-nowrap">
                    <span class="skeleton-box skeleton-pill"></span>
                  </td>
                  <td class="text-nowrap">
                    <span class="skeleton-box skeleton-aksi"></span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </DsCard>

        <DsCard variant="outlined" class="modul-panel">
          <div class="panel-head">
            <div class="skeleton-text-group">
              <span class="skeleton-box skeleton-panel-title"></span>
              <span class="skeleton-box skeleton-panel-sub"></span>
            </div>
          </div>
          <div class="ready-aset-list">
            <div v-for="n in 4" :key="`skel-ready-${n}`" class="ready-aset-row">
              <div class="skeleton-text-group" style="flex:1;">
                <span class="skeleton-box skeleton-title"></span>
                <span class="skeleton-box skeleton-sub" style="width:145px;"></span>
              </div>
              <span class="skeleton-box skeleton-btn-sm"></span>
            </div>
          </div>
        </DsCard>
      </div>
    </template>

    <!-- Konten Utama Modul Peminjaman -->
    <template v-else>
      <!-- Banner Peringatan Jika Ada Peminjaman Melewati Estimasi Kembali (Klik Langsung ke Detail Aset) -->
      <div v-if="daftarTerlambat.length > 0" class="overdue-banner">
        <div class="overdue-banner-left">
          <div class="overdue-icon">!</div>
          <div>
            <div class="overdue-title">
              Perhatian: {{ daftarTerlambat.length }} Peminjaman Melewati Estimasi Kembali
            </div>
            <div class="overdue-chip-list">
              <button
                v-for="item in daftarTerlambat"
                :key="item.id"
                type="button"
                class="overdue-chip-btn"
                :title="`Buka detail aset ${item.namaAset}`"
                @click="router.push(`/aset/${item.kodeAset}`)"
              >
                {{ item.namaAset }} ({{ item.namaPeminjam }}) -&gt;
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 4 Kartu Statistik Khusus Operasional Peminjaman -->
      <div class="modul-stats-grid">
        <DsStatCard
          label="Sedang Dipinjam"
          :value="daftarSedangDipinjam.length"
          desc="Aset aktif di tangan karyawan"
          variant="yellow"
        />
        <DsStatCard
          label="Aset Siap Dipinjam"
          :value="daftarAsetTersedia.length"
          desc="Unit berstatus Tersedia"
          variant="green"
        />
        <DsStatCard
          label="Melewati Estimasi"
          :value="daftarTerlambat.length"
          desc="Perlu tindak lanjut kembali"
          variant="red"
        />
        <DsStatCard
          label="Selesai Dikembalikan"
          :value="peminjamanStore.jumlahDikembalikan"
          desc="Total transaksi selesai"
          variant="blue"
        />
      </div>

      <!-- Grid Utama 2 Kolom: Sedang Dipinjam (Kiri) + Aset Siap Dipinjam (Kanan) -->
      <div class="modul-main-grid">
        <!-- Kolom Kiri: Daftar Peminjaman Aktif + Tombol Cepat Kembalikan -->
        <DsCard variant="outlined" class="modul-panel">
          <div class="panel-head">
            <div>
              <h3 class="panel-title">Sedang Dipinjam Karyawan ({{ daftarSedangDipinjam.length }})</h3>
              <p class="panel-sub">Klik Kembalikan saat aset diserahkan kembali oleh peminjam</p>
            </div>
            <div class="panel-search">
              <DsInput
                v-model="cariAktif"
                placeholder="Cari peminjam / aset . . ."
              />
            </div>
          </div>

          <div v-if="sedangDipinjamTersaring.length === 0" class="loading-state" style="padding:28px 20px;">
            <p class="font-semibold" style="color:#0f172a; margin-bottom:4px;">
              {{
                daftarSedangDipinjam.length === 0
                  ? 'Tidak ada aset yang sedang dipinjam'
                  : 'Data peminjaman aktif tidak ditemukan'
              }}
            </p>
            <p style="margin:0; font-size:0.82rem;">
              {{
                daftarSedangDipinjam.length === 0
                  ? 'Semua unit aset saat ini berada di kantor atau ruang penyimpanan.'
                  : `Tidak ada hasil yang cocok dengan "${cariAktif}".`
              }}
            </p>
          </div>

          <div v-else class="table-responsive">
            <table class="data-table modul-table">
              <thead>
                <tr>
                  <th>ASET</th>
                  <th>PEMINJAM</th>
                  <th>TENGGAT</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in sedangDipinjamTersaring" :key="item.id">
                  <td class="col-aset-info">
                    <div class="font-semibold" style="color:#0f172a;">{{ item.namaAset }}</div>
                    <div style="font-size:0.73rem; color:#94a3b8;">
                      {{ item.kodeAset }} &bull; {{ formatTanggalWaktu(item.tglPinjam, item.jamPinjam) }}
                    </div>
                  </td>
                  <td class="col-peminjam-info">
                    <button
                      v-if="cariKodeKaryawan(item)"
                      type="button"
                      class="peminjam-link"
                      @click="bukaProfilKaryawan(item)"
                    >
                      {{ item.namaPeminjam }}
                    </button>
                    <div v-else class="font-semibold" style="color:#0f172a;">
                      {{ item.namaPeminjam }}
                    </div>
                    <div style="font-size:0.73rem; color:#94a3b8;">{{ item.divisi }}</div>
                  </td>
                  <td class="text-nowrap">
                    <span
                      :class="[
                        'status-pill',
                        isTerlambat(item) ? 'status-pill--red' : 'status-pill--yellow'
                      ]"
                    >
                      • {{
                        item.estimasiKembali && item.estimasiKembali !== '-'
                          ? formatTanggal(item.estimasiKembali)
                          : 'Tanpa Batas'
                      }}
                    </span>
                  </td>
                  <td class="text-nowrap">
                    <div class="aksi-inline">
                      <button
                        type="button"
                        class="btn-kembalikan-cepat"
                        @click="bukaModalKembali(item)"
                      >
                        Kembalikan
                      </button>
                      <button
                        type="button"
                        class="action-link"
                        @click="router.push(`/aset/${item.kodeAset}`)"
                      >
                        Detail
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </DsCard>

        <!-- Kolom Kanan: Daftar Aset Tersedia Siap Dipinjamkan -->
        <DsCard variant="outlined" class="modul-panel">
          <div class="panel-head">
            <div>
              <h3 class="panel-title">Aset Siap Dipinjam ({{ daftarAsetTersedia.length }})</h3>
              <p class="panel-sub">Pilih unit yang tersedia untuk langsung dipinjamkan</p>
            </div>
          </div>

          <div class="panel-sub-search">
            <DsInput
              v-model="cariAsetSiap"
              placeholder="Filter nama / kode / lokasi aset . . ."
            />
          </div>

          <div v-if="asetTersediaListTersaring.length === 0" class="loading-state" style="padding:24px 18px;">
            <p style="margin:0; font-size:0.83rem;">
              {{
                daftarAsetTersedia.length === 0
                  ? 'Semua aset sedang dipinjam atau dalam perbaikan.'
                  : `Tidak ada aset tersedia yang cocok dengan "${cariAsetSiap}".`
              }}
            </p>
          </div>

          <div v-else class="ready-aset-list">
            <div
              v-for="asetItem in asetTersediaListTersaring"
              :key="asetItem.id"
              class="ready-aset-row"
            >
              <div class="ready-aset-info">
                <div class="ready-aset-name">{{ asetItem.nama }}</div>
                <div class="ready-aset-meta">
                  {{ asetItem.id }} &bull; {{ asetItem.kategori }} &bull; {{ asetItem.lokasi }}
                </div>
              </div>
              <button
                type="button"
                class="btn-pinjam-cepat"
                @click="bukaModalPinjam(asetItem)"
              >
                Pinjamkan
              </button>
            </div>
          </div>
        </DsCard>
      </div>
    </template>

    <!-- MODAL 1: Catat Peminjaman Aset -->
    <DsModal
      v-model="modalPinjamTerbuka"
      title="Catat Peminjaman Aset"
      subtitle="Pilih atau scan QR aset tersedia dan karyawan terdaftar (maksimal 2 aset aktif)"
    >
      <form class="form-stack" @submit.prevent="simpanPeminjaman">
        <div v-if="errorModal" class="alert-error">{{ errorModal }}</div>

        <!-- Bar Tombol Scan Cepat di Dalam Form Peminjaman -->
        <div class="qr-quick-bar">
          <span class="qr-quick-label">Isi otomatis via QR:</span>
          <div class="qr-quick-buttons">
            <DsButton
              type="button"
              variant="secondary"
              size="small"
              @click="bukaScannerForm('aset')"
            >
              Scan QR Aset
            </DsButton>
            <DsButton
              type="button"
              variant="secondary"
              size="small"
              @click="bukaScannerForm('karyawan')"
            >
              Scan QR Karyawan
            </DsButton>
          </div>
        </div>

        <!-- Pilih Aset menggunakan DsComboBox -->
        <DsComboBox
          v-model="formPinjam.inputAset"
          label="Pilih Aset"
          placeholder="Ketik nama / kode aset yang tersedia . . ."
          aria-label="Tampilkan daftar aset tersedia"
          :items="asetTersediaModalTersaring"
          item-key="id"
          :item-active="(a) => formPinjam.kodeAset === a.id"
          @select="pilihAset"
        >
          <template #item="{ item: a, active }">
            <div class="combo-item-main">
              <span class="combo-item-title">{{ a.id }} - {{ a.nama }}</span>
              <span class="combo-item-sub">{{ a.kategori }} • {{ a.lokasi }}</span>
            </div>
            <span v-if="active" class="combo-check">✓</span>
          </template>
          <template #empty>
            Tidak ada aset tersedia yang cocok dengan "{{ formPinjam.inputAset.trim() }}".
          </template>
        </DsComboBox>

        <div class="form-row-2">
          <!-- Nama Peminjam menggunakan DsComboBox (Strict Autocomplete + Badge Kuota) -->
          <DsComboBox
            v-model="formPinjam.namaPeminjam"
            label="Nama Peminjam"
            placeholder="Ketik nama / kode karyawan . . ."
            aria-label="Tampilkan daftar karyawan"
            :items="karyawanSaranTersaring"
            item-key="kode"
            :item-active="(k) => formPinjam.kodeKaryawan === k.kode"
            :empty-danger="true"
            @select="pilihKaryawan"
          >
            <template #item="{ item: k, active }">
              <div class="combo-item-main">
                <span class="combo-item-title">{{ k.nama }} ({{ k.kode }})</span>
                <span class="combo-item-sub">{{ k.divisi }}</span>
              </div>
              <div class="combo-item-right">
                <span
                  :class="[
                    'quota-mini-pill',
                    infoKuotaKaryawan(k).penuh
                      ? 'quota-mini-pill--full'
                      : infoKuotaKaryawan(k).jumlahAktif > 0
                        ? 'quota-mini-pill--warn'
                        : 'quota-mini-pill--ok'
                  ]"
                >
                  {{
                    infoKuotaKaryawan(k).penuh
                      ? `Penuh ${infoKuotaKaryawan(k).jumlahAktif}/${infoKuotaKaryawan(k).batas}`
                      : `${infoKuotaKaryawan(k).jumlahAktif}/${infoKuotaKaryawan(k).batas} aktif`
                  }}
                </span>
                <span v-if="active" class="combo-check">✓</span>
              </div>
            </template>
            <template #empty>
              <span v-if="formPinjam.divisi.trim() && !karyawanTerpilih">
                Tidak ada karyawan di divisi <strong>"{{ formPinjam.divisi.trim() }}"</strong>
                <span v-if="formPinjam.namaPeminjam.trim()">
                  yang cocok dengan <strong>"{{ formPinjam.namaPeminjam.trim() }}"</strong>
                </span>.
              </span>
              <span v-else>
                Karyawan <strong>"{{ formPinjam.namaPeminjam.trim() }}"</strong> tidak terdaftar di data karyawan.
              </span>
            </template>
          </DsComboBox>

          <!-- Divisi / Departemen menggunakan DsComboBox (Filter Dua Arah dengan Nama Peminjam) -->
          <DsComboBox
            v-model="formPinjam.divisi"
            label="Divisi / Departemen"
            placeholder="Pilih / ketik divisi . . ."
            aria-label="Tampilkan daftar divisi"
            :items="divisiSaranTersaring"
            :empty-danger="true"
            @input="onInputDivisi"
            @select="pilihDivisi"
          >
            <template #empty>
              Divisi <strong>"{{ formPinjam.divisi.trim() }}"</strong> tidak ditemukan.
            </template>
          </DsComboBox>
        </div>

        <!-- Peringatan Jika Nama Diketik Belum Terpilih dari Daftar Karyawan -->
        <div
          v-if="formPinjam.namaPeminjam.trim() && !karyawanTerpilih"
          class="quota-banner quota-banner--danger"
        >
          <div class="quota-banner-warn">
            Pilih karyawan dari daftar saran agar kuota peminjaman dan riwayat profil tercatat akurat.
          </div>
        </div>

        <!-- Indikator Kuota Peminjaman Karyawan Terpilih -->
        <div
          v-else-if="kuotaPeminjamTerpilih"
          :class="[
            'quota-banner',
            kuotaPeminjamTerpilih.penuh ? 'quota-banner--danger' : 'quota-banner--info'
          ]"
        >
          <div class="quota-banner-head">
            <span>
              Kuota Peminjaman Aktif ({{ karyawanTerpilih.nama }}):
              <strong>{{ kuotaPeminjamTerpilih.jumlahAktif }} / {{ kuotaPeminjamTerpilih.batas }} aset</strong>
            </span>
            <span class="quota-banner-badge">
              {{
                kuotaPeminjamTerpilih.penuh
                  ? 'Batas Maksimal Tercapai'
                  : `Sisa kuota: ${kuotaPeminjamTerpilih.sisa}`
              }}
            </span>
          </div>
          <div v-if="kuotaPeminjamTerpilih.daftarAktif.length > 0" class="quota-banner-list">
            Sedang dipinjam:
            <strong>
              {{
                kuotaPeminjamTerpilih.daftarAktif
                  .map((item) => `${item.namaAset} (${item.kodeAset})`)
                  .join(', ')
              }}
            </strong>
          </div>
          <div v-if="kuotaPeminjamTerpilih.penuh" class="quota-banner-warn">
            Karyawan ini harus mengembalikan minimal 1 aset terlebih dahulu sebelum meminjam aset baru.
          </div>
        </div>

        <!-- Baris Input Tanggal (Kalender Bawaan Browser) -->
        <div class="form-row-2">
          <DsInput
            v-model="formPinjam.tglPinjam"
            label="Tanggal Pinjam"
            type="date"
            disabled
          />
          <DsInput
            v-model="formPinjam.estimasiKembali"
            label="Estimasi Kembali"
            type="date"
            :min="formPinjam.tglPinjam"
          />
        </div>

        <div class="form-field">
          <label class="form-label">Keperluan Pinjam</label>
          <textarea
            v-model="formPinjam.keperluan"
            rows="3"
            class="form-textarea"
            placeholder="Tuliskan keperluan peminjaman aset . . ."
          ></textarea>
        </div>

        <div class="form-actions">
          <DsButton
            type="button"
            variant="secondary"
            size="medium"
            :disabled="sedangMenyimpan"
            @click="modalPinjamTerbuka = false"
          >
            Batal
          </DsButton>
          <DsButton
            type="submit"
            variant="primary"
            size="medium"
            :disabled="
              !formPinjamLengkap ||
              Boolean(kuotaPeminjamTerpilih && kuotaPeminjamTerpilih.penuh) ||
              sedangMenyimpan
            "
          >
            {{ sedangMenyimpan ? 'Menyimpan...' : 'Simpan Peminjaman' }}
          </DsButton>
        </div>
      </form>
    </DsModal>

    <!-- MODAL 2: Konfirmasi Pengembalian Aset -->
    <DsModal
      v-model="modalKembaliTerbuka"
      title="Konfirmasi Pengembalian Aset"
      subtitle="Pastikan kondisi fisik dan kelengkapan aset sebelum menandai dikembalikan"
    >
      <form v-if="transaksiDipilih" class="form-stack" @submit.prevent="simpanPengembalian">
        <div class="ringkasan-pinjam-box">
          <div><strong>Aset:</strong> {{ transaksiDipilih.namaAset }} ({{ transaksiDipilih.kodeAset }})</div>
          <div><strong>Peminjam:</strong> {{ transaksiDipilih.namaPeminjam }} ({{ transaksiDipilih.divisi }})</div>
          <div><strong>Waktu Pinjam:</strong> {{ formatTanggalWaktu(transaksiDipilih.tglPinjam, transaksiDipilih.jamPinjam) }}</div>
          <div v-if="transaksiDipilih.estimasiKembali && transaksiDipilih.estimasiKembali !== '-'">
            <strong>Estimasi Kembali:</strong>
            <span :style="isTerlambat(transaksiDipilih) ? 'color:#b91c1c; font-weight:700;' : ''">
              {{ formatTanggal(transaksiDipilih.estimasiKembali) }}
              {{ isTerlambat(transaksiDipilih) ? '(Melewati Estimasi)' : '' }}
            </span>
          </div>
          <div v-if="transaksiDipilih.keperluan">
            <strong>Keperluan Pinjam:</strong> {{ transaksiDipilih.keperluan }}
          </div>
        </div>

        <DsSelect
          v-model="formKembali.kondisi"
          label="Kondisi Fisik Saat Dikembalikan"
          :options="opsiKondisi"
        />

        <div class="form-field">
          <label class="form-label">Catatan Pengembalian</label>
          <textarea
            v-model="formKembali.catatan"
            rows="3"
            class="form-textarea"
            placeholder="Contoh: Dikembalikan lengkap beserta charger dan tas..."
          ></textarea>
        </div>

        <div class="form-actions">
          <DsButton
            type="button"
            variant="secondary"
            size="medium"
            :disabled="sedangMengembalikan"
            @click="modalKembaliTerbuka = false"
          >
            Batal
          </DsButton>
          <DsButton
            type="submit"
            variant="success"
            size="medium"
            :disabled="!formKembali.catatan.trim() || sedangMengembalikan"
          >
            {{ sedangMengembalikan ? 'Memproses...' : 'Tandai Dikembalikan' }}
          </DsButton>
        </div>
      </form>
    </DsModal>

    <!-- MODAL 3: Cek Kuota & Riwayat Peminjaman Karyawan / Barang -->
    <DsModal
      v-model="modalCekKaryawanTerbuka"
      title="Cek Kuota & Riwayat Peminjaman"
      subtitle="Cari karyawan atau lacak barang yang sedang dan pernah dipinjam"
    >
      <div class="form-stack">
        <!-- Baris Atas: Kolom Pencarian + Tombol Tutup di Bagian Atas -->
        <div class="cek-top-bar">
          <div class="cek-top-search">
            <DsInput
              v-model="cariCekKaryawan"
              placeholder="Cari nama, divisi, atau nama/kode aset . . ."
            />
          </div>
          <DsButton
            type="button"
            variant="secondary"
            size="small"
            @click="modalCekKaryawanTerbuka = false"
          >
            Tutup
          </DsButton>
        </div>

        <div class="cek-summary-bar">
          <span>
            Menampilkan <strong>{{ daftarCekKaryawanTersaring.length }}</strong> dari {{ daftarKaryawan.length }} karyawan
          </span>
          <span v-if="cariCekKaryawan.trim()" class="cek-filter-tag">
            Filter: "{{ cariCekKaryawan.trim() }}"
          </span>
        </div>

        <div v-if="daftarCekKaryawanTersaring.length === 0" class="loading-state" style="padding:24px 16px;">
          <p class="font-semibold" style="color:#0f172a; margin:0 0 4px 0;">
            Data tidak ditemukan
          </p>
          <p style="margin:0; font-size:0.8rem;">
            Tidak ada karyawan maupun riwayat peminjaman barang yang cocok dengan "{{ cariCekKaryawan.trim() }}".
          </p>
        </div>

        <div v-else class="cek-karyawan-list">
          <div
            v-for="item in daftarCekKaryawanTersaring"
            :key="item.karyawan.kode"
            class="cek-karyawan-card"
          >
            <div class="cek-karyawan-head">
              <div class="cek-karyawan-identitas">
                <div class="cek-karyawan-title-row">
                  <span class="cek-karyawan-nama">{{ item.karyawan.nama }}</span>
                  <span class="cek-karyawan-kode">{{ item.karyawan.kode }}</span>
                  <span
                    :class="[
                      'quota-mini-pill',
                      item.kuota.penuh
                        ? 'quota-mini-pill--full'
                        : item.kuota.jumlahAktif > 0
                          ? 'quota-mini-pill--warn'
                          : 'quota-mini-pill--ok'
                    ]"
                  >
                    {{
                      item.kuota.penuh
                        ? `Penuh ${item.kuota.jumlahAktif}/${item.kuota.batas}`
                        : `${item.kuota.jumlahAktif}/${item.kuota.batas} aktif`
                    }}
                  </span>
                </div>
                <div class="cek-karyawan-meta">
                  {{ item.karyawan.divisi }} &bull; Total {{ item.totalTransaksi }} transaksi peminjaman
                </div>
              </div>

              <div class="cek-karyawan-actions">
                <button
                  type="button"
                  class="action-link"
                  @click="bukaDetailDariCek(item.karyawan.kode)"
                >
                  Histori
                </button>
                <button
                  v-if="!item.kuota.penuh && daftarAsetTersedia.length > 0"
                  type="button"
                  class="btn-pinjam-cepat"
                  @click="pinjamkanKeKaryawanDariCek(item.karyawan)"
                >
                  Pinjamkan
                </button>
              </div>
            </div>

            <!-- Daftar Barang yang Sedang Dipinjam Karyawan Ini -->
            <div v-if="item.sedangDipinjam.length > 0" class="cek-barang-group">
              <span class="cek-barang-label cek-barang-label--aktif">Sedang dipinjam:</span>
              <div class="cek-barang-chips">
                <span
                  v-for="pinjam in item.sedangDipinjam"
                  :key="pinjam.id"
                  class="cek-chip cek-chip--aktif"
                >
                  {{ pinjam.namaAset }} ({{ pinjam.kodeAset }})
                </span>
              </div>
            </div>

            <!-- Daftar Barang yang Pernah Dipinjam & Sudah Dikembalikan -->
            <div v-if="item.pernahDipinjam.length > 0" class="cek-barang-group">
              <span class="cek-barang-label">Pernah dipinjam:</span>
              <div class="cek-barang-chips">
                <span
                  v-for="riwayat in item.pernahDipinjam"
                  :key="riwayat.id"
                  class="cek-chip cek-chip--selesai"
                >
                  {{ riwayat.namaAset }} ({{ riwayat.kodeAset }})
                </span>
              </div>
            </div>

            <div
              v-if="item.sedangDipinjam.length === 0 && item.pernahDipinjam.length === 0"
              class="cek-barang-kosong"
            >
              Belum pernah meminjam aset perusahaan.
            </div>
          </div>
        </div>
      </div>
    </DsModal>

    <!-- MODAL 4: Scanner QR (Kamera & Upload Gambar PNG/JPG) -->
    <QrScannerModal
      v-model="modalScannerTerbuka"
      :target-jenis="targetScanQr"
      @scanned="tanganiHasilScanQr"
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAsetStore } from '../stores/asetStore'
import { usePeminjamanStore, ambilTanggalHariIniLokal } from '../stores/peminjamanStore'
import { useKaryawan } from '../composables/useKaryawan'
import { useFormat } from '../composables/useFormat'
import DsButton from '../components/Ds/DsButton.vue'
import DsCard from '../components/Ds/DsCard.vue'
import DsStatCard from '../components/Ds/DsStatCard.vue'
import DsInput from '../components/Ds/DsInput.vue'
import DsSelect from '../components/Ds/DsSelect.vue'
import DsComboBox from '../components/Ds/DsComboBox.vue'
import DsModal from '../components/Ds/DsModal.vue'
import QrScannerModal from '../components/QrScannerModal.vue'

// 1. Inisialisasi router, store, & composables
const router = useRouter()
const asetStore = useAsetStore()
const peminjamanStore = usePeminjamanStore()
const { daftarKaryawan, muatKaryawan } = useKaryawan()
const { formatTanggal, formatTanggalWaktu } = useFormat()

const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => {
    asetStore.muatAset()
    peminjamanStore.muatPeminjaman()
    muatKaryawan()
    isLoading.value = false
  }, 250)
})

// 2. Data peminjaman aktif & pengecekan keterlambatan berdasarkan tanggal lokal WIB
const daftarSedangDipinjam = computed(() =>
  peminjamanStore.daftarPeminjaman.filter((item) => item.status === 'Dipinjamkan')
)

// Mengecek apakah satu transaksi peminjaman sudah melewati batas estimasi kembali
function isTerlambat(item) {
  if (!item?.estimasiKembali || item.estimasiKembali === '-') return false
  return String(item.estimasiKembali).slice(0, 10) < ambilTanggalHariIniLokal()
}

const daftarTerlambat = computed(() =>
  daftarSedangDipinjam.value.filter((item) => isTerlambat(item))
)

// 3. Pencarian di tabel peminjaman aktif & daftar aset siap dipinjam
const cariAktif = ref('')
const cariAsetSiap = ref('')

const sedangDipinjamTersaring = computed(() => {
  const q = cariAktif.value.trim().toLowerCase()
  if (!q) return daftarSedangDipinjam.value
  return daftarSedangDipinjam.value.filter(
    (item) =>
      item.namaPeminjam.toLowerCase().includes(q) ||
      item.namaAset.toLowerCase().includes(q) ||
      item.kodeAset.toLowerCase().includes(q) ||
      String(item.divisi || '').toLowerCase().includes(q)
  )
})

const daftarAsetTersedia = computed(() =>
  asetStore.daftarAset.filter((a) => a.status === 'Tersedia')
)

const asetTersediaListTersaring = computed(() => {
  const q = cariAsetSiap.value.trim().toLowerCase()
  if (!q) return daftarAsetTersedia.value
  return daftarAsetTersedia.value.filter(
    (a) =>
      a.nama.toLowerCase().includes(q) ||
      a.id.toLowerCase().includes(q) ||
      String(a.kategori || '').toLowerCase().includes(q) ||
      String(a.lokasi || '').toLowerCase().includes(q)
  )
})

// Mencari kode karyawan dari data transaksi agar link profil peminjam bisa dibuka
function cariKodeKaryawan(item) {
  const kodeLangsung = String(item?.kodePeminjam || '').trim().toUpperCase()
  if (kodeLangsung && kodeLangsung !== '-' && kodeLangsung !== 'MANUAL') {
    const ada = daftarKaryawan.value.some(
      (k) => String(k.kode || '').trim().toUpperCase() === kodeLangsung
    )
    if (ada) return kodeLangsung
  }
  const namaTarget = String(item?.namaPeminjam || '').trim().toLowerCase()
  const cocok = daftarKaryawan.value.find(
    (k) => String(k.nama || '').trim().toLowerCase() === namaTarget
  )
  return cocok ? cocok.kode : ''
}

// Mengarahkan ke halaman detail profil karyawan peminjam
function bukaProfilKaryawan(item) {
  const kode = cariKodeKaryawan(item)
  if (!kode) return
  router.push({
    path: `/karyawan/${kode}`,
    query: { from: 'modul-pinjam' }
  })
}

// 3B. Modal Cek Kuota & Riwayat Peminjaman (Cari Karyawan maupun Nama/Kode Barang)
const modalCekKaryawanTerbuka = ref(false)
const cariCekKaryawan = ref('')

function apakahTransaksiMilikKaryawan(trx, karyawanItem) {
  if (!trx || !karyawanItem) return false
  if (trx.isMaintenance || trx.status === 'Maintenance' || trx.kodePeminjam === 'MAINTENANCE') {
    return false
  }
  const kodeTrx = String(trx.kodePeminjam || '').trim().toUpperCase()
  const kodeKaryawan = String(karyawanItem.kode || '').trim().toUpperCase()
  if (kodeTrx && kodeTrx !== '-' && kodeTrx !== 'MANUAL') {
    return kodeTrx === kodeKaryawan
  }
  return (
    String(trx.namaPeminjam || '').trim().toLowerCase() ===
    String(karyawanItem.nama || '').trim().toLowerCase()
  )
}

const daftarRingkasanKaryawan = computed(() =>
  daftarKaryawan.value.map((k) => {
    const transaksiKaryawan = peminjamanStore.daftarPeminjaman.filter((trx) =>
      apakahTransaksiMilikKaryawan(trx, k)
    )
    const sedangDipinjam = transaksiKaryawan.filter((trx) => trx.status === 'Dipinjamkan')
    const pernahDipinjam = transaksiKaryawan.filter((trx) => trx.status === 'Dikembalikan')
    const kuota = peminjamanStore.cekKuotaKaryawan(k.kode, k.nama)

    return {
      karyawan: k,
      kuota,
      sedangDipinjam,
      pernahDipinjam,
      totalTransaksi: transaksiKaryawan.length
    }
  })
)

const daftarCekKaryawanTersaring = computed(() => {
  const q = cariCekKaryawan.value.trim().toLowerCase()
  if (!q) return daftarRingkasanKaryawan.value

  return daftarRingkasanKaryawan.value.filter((item) => {
    const cocokKaryawan =
      item.karyawan.nama.toLowerCase().includes(q) ||
      item.karyawan.kode.toLowerCase().includes(q) ||
      String(item.karyawan.divisi || '').toLowerCase().includes(q)

    const cocokBarangAktif = item.sedangDipinjam.some(
      (trx) =>
        String(trx.namaAset || '').toLowerCase().includes(q) ||
        String(trx.kodeAset || '').toLowerCase().includes(q)
    )

    const cocokBarangRiwayat = item.pernahDipinjam.some(
      (trx) =>
        String(trx.namaAset || '').toLowerCase().includes(q) ||
        String(trx.kodeAset || '').toLowerCase().includes(q)
    )

    return cocokKaryawan || cocokBarangAktif || cocokBarangRiwayat
  })
})

function bukaModalCekKaryawan() {
  cariCekKaryawan.value = ''
  modalCekKaryawanTerbuka.value = true
}

function bukaDetailDariCek(kodeKaryawan) {
  if (!kodeKaryawan) return
  modalCekKaryawanTerbuka.value = false
  router.push({
    path: `/karyawan/${kodeKaryawan}`,
    query: { from: 'modul-pinjam' }
  })
}

function pinjamkanKeKaryawanDariCek(karyawanItem) {
  modalCekKaryawanTerbuka.value = false
  bukaModalPinjam(null, karyawanItem)
}

// 4. State & logika Modal Catat Peminjaman + Modal Pengembalian
const pesanSukses = ref('')
const pesanPeringatanScan = ref('')
const errorModal = ref('')
const modalPinjamTerbuka = ref(false)
const modalKembaliTerbuka = ref(false)
const transaksiDipilih = ref(null)
const sedangMenyimpan = ref(false)
const sedangMengembalikan = ref(false)

// State Scanner QR ('utama' = dari tombol header, 'form' = dari dalam modal peminjaman)
const modalScannerTerbuka = ref(false)
const sumberScan = ref('utama')
const targetScanQr = ref('semua')

function bukaScannerUtama() {
  pesanSukses.value = ''
  pesanPeringatanScan.value = ''
  sumberScan.value = 'utama'
  targetScanQr.value = 'semua'
  modalScannerTerbuka.value = true
}

function bukaScannerForm(jenisTarget) {
  errorModal.value = ''
  sumberScan.value = 'form'
  targetScanQr.value = jenisTarget
  modalScannerTerbuka.value = true
}

function tanganiHasilScanQr(hasil) {
  // Mode 1: Scan dari dalam Modal Catat Peminjaman (mengisi field aset atau karyawan)
  if (sumberScan.value === 'form') {
    if (hasil.jenis === 'aset') {
      const asetCocok = asetStore.ambilAsetById(hasil.kode)
      if (!asetCocok) {
        errorModal.value = `Aset dengan kode ${hasil.kode} tidak ditemukan di inventaris.`
        return
      }
      if (asetCocok.status !== 'Tersedia') {
        errorModal.value = `Aset ${asetCocok.nama} (${asetCocok.id}) sedang berstatus ${asetCocok.status} sehingga tidak bisa dipinjamkan.`
        return
      }
      pilihAset(asetCocok)
      errorModal.value = ''
      return
    }

    if (hasil.jenis === 'karyawan') {
      const karyawanCocok = daftarKaryawan.value.find(
        (k) => String(k.kode || '').trim().toUpperCase() === hasil.kode
      )
      if (!karyawanCocok) {
        errorModal.value = `Karyawan dengan kode ${hasil.kode} tidak ditemukan.`
        return
      }
      pilihKaryawan(karyawanCocok)
      errorModal.value = ''
    }
    return
  }

  // Mode 2: Scan dari Header Utama Modul Peminjaman
  if (hasil.jenis === 'aset') {
    const asetCocok = asetStore.ambilAsetById(hasil.kode)
    if (!asetCocok) {
      pesanPeringatanScan.value = `Aset dengan kode ${hasil.kode} tidak ditemukan di sistem.`
      return
    }

    if (asetCocok.status === 'Tersedia') {
      bukaModalPinjam(asetCocok)
      return
    }

    if (asetCocok.status === 'Dipinjam') {
      const trxAktif = daftarSedangDipinjam.value.find(
        (t) => String(t.kodeAset || '').trim().toUpperCase() === asetCocok.id.toUpperCase()
      )
      if (trxAktif) {
        bukaModalKembali(trxAktif)
      } else {
        pesanPeringatanScan.value = `Aset ${asetCocok.nama} (${asetCocok.id}) berstatus Dipinjam, namun transaksi aktifnya tidak ditemukan.`
      }
      return
    }

    pesanPeringatanScan.value = `Aset ${asetCocok.nama} (${asetCocok.id}) saat ini sedang dalam status Perbaikan / Maintenance.`
    return
  }

  if (hasil.jenis === 'karyawan') {
    const karyawanCocok = daftarKaryawan.value.find(
      (k) => String(k.kode || '').trim().toUpperCase() === hasil.kode
    )
    if (!karyawanCocok) {
      pesanPeringatanScan.value = `Karyawan dengan kode ${hasil.kode} tidak ditemukan di sistem.`
      return
    }
    bukaModalPinjam(null, karyawanCocok)
  }
}

const jedaSingkat = (ms = 350) =>
  new Promise((resolve) => setTimeout(resolve, ms))

const opsiKondisi = [
  { value: 'Sangat Baik', label: 'Sangat Baik' },
  { value: 'Baik', label: 'Baik' },
  { value: 'Rusak Ringan', label: 'Rusak Ringan' },
  { value: 'Rusak Berat', label: 'Rusak Berat' }
]

const formPinjam = reactive({
  inputAset: '',
  kodeAset: '',
  namaPeminjam: '',
  kodeKaryawan: '',
  divisi: '',
  tglPinjam: '',
  estimasiKembali: '',
  keperluan: ''
})

const formKembali = reactive({
  kondisi: 'Baik',
  catatan: ''
})

const asetTersediaModalTersaring = computed(() => {
  const kata = String(formPinjam.inputAset || '').trim().toLowerCase()
  if (!kata) return daftarAsetTersedia.value
  const persisSama = daftarAsetTersedia.value.some(
    (a) => `${a.id} - ${a.nama}`.toLowerCase() === kata
  )
  if (persisSama) return daftarAsetTersedia.value
  return daftarAsetTersedia.value.filter(
    (a) =>
      `${a.id} - ${a.nama}`.toLowerCase().includes(kata) ||
      a.id.toLowerCase().includes(kata) ||
      a.nama.toLowerCase().includes(kata)
  )
})

// Mengisi kolom aset dengan unit yang dipilih dari DsComboBox
function pilihAset(asetItem) {
  formPinjam.inputAset = `${asetItem.id} - ${asetItem.nama}`
  formPinjam.kodeAset = asetItem.id
}

// Menghitung kuota peminjaman aktif milik satu karyawan
function infoKuotaKaryawan(karyawanItem) {
  return peminjamanStore.cekKuotaKaryawan(karyawanItem.kode, karyawanItem.nama)
}

// Daftar divisi unik yang otomatis diambil dari data karyawan terdaftar
const daftarDivisiUnik = computed(() => {
  const semuaDivisi = daftarKaryawan.value
    .map((k) => String(k.divisi || '').trim())
    .filter(Boolean)
  return [...new Set(semuaDivisi)]
})

// Menyaring daftar saran divisi sesuai teks yang diketik di kolom Divisi / Departemen
const divisiSaranTersaring = computed(() => {
  const kata = String(formPinjam.divisi || '').trim().toLowerCase()
  if (!kata) return daftarDivisiUnik.value
  const persisSama = daftarDivisiUnik.value.some((div) => div.toLowerCase() === kata)
  if (persisSama) return daftarDivisiUnik.value
  return daftarDivisiUnik.value.filter((div) => div.toLowerCase().includes(kata))
})

// Pencocokan strict + auto-fill dari master daftarKaryawan
function cariKaryawanDariInput(teksInput) {
  const bersih = teksInput.trim().replace(/\s+/g, ' ').toLowerCase()
  if (!bersih) return null
  return (
    daftarKaryawan.value.find(
      (k) =>
        `${k.nama} (${k.kode})`.toLowerCase() === bersih ||
        k.nama.trim().toLowerCase() === bersih ||
        k.kode.trim().toLowerCase() === bersih
    ) || null
  )
}

const karyawanTerpilih = computed(() => {
  if (formPinjam.kodeKaryawan) {
    const byKode = daftarKaryawan.value.find(
      (k) => k.kode.toLowerCase() === formPinjam.kodeKaryawan.toLowerCase()
    )
    if (byKode) return byKode
  }
  return cariKaryawanDariInput(formPinjam.namaPeminjam)
})

const kuotaPeminjamTerpilih = computed(() => {
  if (!karyawanTerpilih.value) return null
  return peminjamanStore.cekKuotaKaryawan(
    karyawanTerpilih.value.kode,
    karyawanTerpilih.value.nama
  )
})

const formPinjamLengkap = computed(() => {
  const asetAda = Boolean(
    formPinjam.kodeAset
      ? asetStore.ambilAsetById(formPinjam.kodeAset)
      : cariAsetDariInput(formPinjam.inputAset)
  )
  return Boolean(
    asetAda &&
    karyawanTerpilih.value &&
    String(formPinjam.divisi || '').trim() &&
    formPinjam.tglPinjam &&
    formPinjam.estimasiKembali &&
    formPinjam.keperluan.trim()
  )
})

// Menyaring daftar karyawan berdasarkan kolom Divisi yang diketik dan teks Nama Peminjam
const karyawanSaranTersaring = computed(() => {
  const kataNama = String(formPinjam.namaPeminjam || '').trim().toLowerCase()
  const kataDivisi = String(formPinjam.divisi || '').trim().toLowerCase()

  const persisSamaKaryawan = daftarKaryawan.value.some(
    (k) => `${k.nama} (${k.kode})`.toLowerCase() === kataNama || k.nama.toLowerCase() === kataNama
  )

  if (persisSamaKaryawan) return daftarKaryawan.value

  let hasil = daftarKaryawan.value
  if (kataDivisi) {
    hasil = hasil.filter((k) => String(k.divisi || '').toLowerCase().includes(kataDivisi))
  }

  if (kataNama) {
    hasil = hasil.filter(
      (k) =>
        `${k.nama} (${k.kode})`.toLowerCase().includes(kataNama) ||
        k.nama.toLowerCase().includes(kataNama) ||
        k.kode.toLowerCase().includes(kataNama) ||
        String(k.divisi || '').toLowerCase().includes(kataNama)
    )
  }

  return hasil
})

// Mengisi nama, kode, dan divisi karyawan secara otomatis saat dipilih dari DsComboBox
function pilihKaryawan(karyawanItem) {
  formPinjam.namaPeminjam = `${karyawanItem.nama} (${karyawanItem.kode})`
  formPinjam.kodeKaryawan = karyawanItem.kode
  formPinjam.divisi = karyawanItem.divisi
}

// Saat user mengetik di kolom divisi, reset karyawan terpilih jika divisinya sudah tidak cocok
function onInputDivisi() {
  const kataDivisi = String(formPinjam.divisi || '').trim().toLowerCase()
  if (karyawanTerpilih.value) {
    const divisiKaryawan = String(karyawanTerpilih.value.divisi || '').toLowerCase()
    if (!kataDivisi || !divisiKaryawan.includes(kataDivisi)) {
      formPinjam.namaPeminjam = ''
      formPinjam.kodeKaryawan = ''
    }
  }
}

// Mengisi kolom divisi dari pilihan DsComboBox dan mereset peminjam jika beda divisi
function pilihDivisi(divisiDipilih) {
  formPinjam.divisi = divisiDipilih
  if (karyawanTerpilih.value) {
    const divisiKaryawan = String(karyawanTerpilih.value.divisi || '').toLowerCase()
    if (divisiKaryawan !== String(divisiDipilih).toLowerCase()) {
      formPinjam.namaPeminjam = ''
      formPinjam.kodeKaryawan = ''
    }
  }
}

// Mencari data aset yang cocok dari teks input modal peminjaman
function cariAsetDariInput(teksInput) {
  const bersih = teksInput.trim().toLowerCase()
  if (!bersih) return null
  return (
    asetStore.daftarAset.find(
      (a) =>
        `${a.id} - ${a.nama}`.toLowerCase() === bersih ||
        a.id.toLowerCase() === bersih ||
        a.nama.toLowerCase() === bersih
    ) || null
  )
}

watch(
  () => formPinjam.inputAset,
  (nilaiBaru) => {
    const cocok = cariAsetDariInput(nilaiBaru)
    formPinjam.kodeAset = cocok ? cocok.id : ''
  }
)

// Saat nama peminjam berubah: isi otomatis divisi jika cocok, tapi pertahankan filter divisi manual
watch(
  () => formPinjam.namaPeminjam,
  (nilaiBaru) => {
    const cocok = cariKaryawanDariInput(nilaiBaru)
    if (cocok) {
      formPinjam.kodeKaryawan = cocok.kode
      formPinjam.divisi = cocok.divisi
    } else if (formPinjam.kodeKaryawan) {
      formPinjam.kodeKaryawan = ''
      formPinjam.divisi = ''
    }
  }
)

// Tolak otomatis jika picker iOS/browser memilih estimasi kembali sebelum tanggal pinjam
watch(
  () => formPinjam.estimasiKembali,
  (nilaiBaru) => {
    if (!nilaiBaru) return
    const batasMinimal = formPinjam.tglPinjam || ambilTanggalHariIniLokal()
    if (nilaiBaru < batasMinimal) {
      formPinjam.estimasiKembali = ''
      errorModal.value = 'Tanggal estimasi kembali tidak boleh lebih awal dari tanggal pinjam.'
    } else if (
      errorModal.value === 'Tanggal estimasi kembali tidak boleh lebih awal dari tanggal pinjam.'
    ) {
      errorModal.value = ''
    }
  }
)

// Mereset dan membuka modal Catat Peminjaman (opsional langsung mengisi aset / karyawan yang diklik)
function bukaModalPinjam(asetAwal = null, karyawanAwal = null) {
  errorModal.value = ''
  pesanSukses.value = ''
  pesanPeringatanScan.value = ''
  sedangMenyimpan.value = false
  Object.assign(formPinjam, {
    inputAset: asetAwal ? `${asetAwal.id} - ${asetAwal.nama}` : '',
    kodeAset: asetAwal ? asetAwal.id : '',
    namaPeminjam: karyawanAwal ? `${karyawanAwal.nama} (${karyawanAwal.kode})` : '',
    kodeKaryawan: karyawanAwal ? karyawanAwal.kode : '',
    divisi: karyawanAwal ? karyawanAwal.divisi : '',
    tglPinjam: ambilTanggalHariIniLokal(),
    estimasiKembali: '',
    keperluan: ''
  })
  modalPinjamTerbuka.value = true
}

// Memvalidasi seluruh input modal lalu menyimpan transaksi peminjaman baru ke store
async function simpanPeminjaman() {
  if (sedangMenyimpan.value) return
  errorModal.value = ''
  if (!formPinjam.inputAset.trim()) {
    errorModal.value = 'Silakan ketik atau pilih aset yang akan dipinjam.'
    return
  }

  const asetDipilih = formPinjam.kodeAset
    ? asetStore.ambilAsetById(formPinjam.kodeAset)
    : cariAsetDariInput(formPinjam.inputAset)
  if (!asetDipilih) {
    errorModal.value = `Aset "${formPinjam.inputAset}" tidak ditemukan. Pilih aset dari daftar saran.`
    return
  }
  if (asetDipilih.status !== 'Tersedia') {
    errorModal.value = `Aset ${asetDipilih.nama} (${asetDipilih.id}) sedang berstatus ${asetDipilih.status}.`
    return
  }

  if (!karyawanTerpilih.value) {
    errorModal.value = 'Peminjam wajib dipilih dari daftar karyawan yang terdaftar.'
    return
  }
  if (!String(formPinjam.divisi || '').trim()) {
    errorModal.value = 'Divisi / Departemen wajib diisi.'
    return
  }
  if (!formPinjam.tglPinjam) {
    errorModal.value = 'Tanggal pinjam wajib diisi.'
    return
  }
  if (!formPinjam.estimasiKembali) {
    errorModal.value = 'Tanggal estimasi kembali wajib diisi.'
    return
  }
  if (formPinjam.estimasiKembali < formPinjam.tglPinjam) {
    errorModal.value = 'Tanggal estimasi kembali tidak boleh lebih awal dari tanggal pinjam.'
    return
  }
  if (!formPinjam.keperluan.trim()) {
    errorModal.value = 'Keperluan pinjam wajib diisi.'
    return
  }

  sedangMenyimpan.value = true
  try {
    await jedaSingkat(350)
    const hasil = peminjamanStore.catatPeminjaman({
      kodeAset: asetDipilih.id,
      kodePeminjam: karyawanTerpilih.value.kode,
      namaPeminjam: karyawanTerpilih.value.nama,
      divisi: karyawanTerpilih.value.divisi,
      tglPinjam: formPinjam.tglPinjam,
      estimasiKembali: formPinjam.estimasiKembali,
      keperluan: formPinjam.keperluan.trim()
    })

    if (!hasil.sukses) {
      errorModal.value = hasil.pesan
      return
    }

    modalPinjamTerbuka.value = false
    pesanSukses.value = `Peminjaman ${hasil.data.namaAset} oleh ${hasil.data.namaPeminjam} berhasil dicatat.`
  } finally {
    sedangMenyimpan.value = false
  }
}

// Membuka modal konfirmasi pengembalian untuk transaksi yang dipilih
function bukaModalKembali(transaksi) {
  pesanSukses.value = ''
  pesanPeringatanScan.value = ''
  sedangMengembalikan.value = false
  transaksiDipilih.value = transaksi
  const asetTerkait = asetStore.ambilAsetById(transaksi.kodeAset)
  formKembali.kondisi = asetTerkait ? asetTerkait.kondisi : 'Baik'
  formKembali.catatan = ''
  modalKembaliTerbuka.value = true
}

// Menyimpan pengembalian aset beserta kondisi fisik dan catatan pengembalian ke store
async function simpanPengembalian() {
  if (!transaksiDipilih.value || sedangMengembalikan.value) return
  const catatanBersih = formKembali.catatan.trim()
  if (!catatanBersih) return
  const namaAset = transaksiDipilih.value.namaAset
  const kodeAset = transaksiDipilih.value.kodeAset

  sedangMengembalikan.value = true
  try {
    await jedaSingkat(350)
    const hasil = peminjamanStore.kembalikanAset(
      transaksiDipilih.value.id,
      catatanBersih,
      formKembali.kondisi
    )

    if (hasil.sukses) {
      modalKembaliTerbuka.value = false
      pesanSukses.value =
        hasil.statusAset === 'Perbaikan'
          ? `Aset ${namaAset} (${kodeAset}) dikembalikan Rusak Berat dan masuk status Maintenance.`
          : `Aset ${namaAset} (${kodeAset}) telah ditandai Dikembalikan dan berstatus Tersedia.`
      transaksiDipilih.value = null
    }
  } finally {
    sedangMengembalikan.value = false
  }
}
</script>

<style scoped>
.modul-pinjam-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.modul-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.modul-badge-row {
  margin-bottom: 6px;
}

.modul-tag {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: #fef3c7;
  color: #b45309;
  border: 1px solid #fde68a;
}

.modul-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
}

.modul-subtitle {
  margin: 4px 0 0 0;
  font-size: 0.85rem;
  color: #64748b;
}

.modul-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* Bar Tombol Scan QR Cepat di dalam Modal Catat Peminjaman */
.qr-quick-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.qr-quick-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #475569;
}

.qr-quick-buttons {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* Skeleton Loading Animation */
.skeleton-box {
  display: inline-block;
  border-radius: 6px;
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.35s ease-in-out infinite;
}

.skel-stat-card {
  padding: 18px 20px !important;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-stat-label {
  width: 92px;
  height: 13px;
}

.skeleton-stat-value {
  width: 50px;
  height: 28px;
}

.skeleton-stat-desc {
  width: 132px;
  height: 12px;
}

.skeleton-panel-title {
  width: 185px;
  height: 15px;
}

.skeleton-panel-sub {
  width: 225px;
  height: 11px;
}

.skeleton-search-box {
  width: 180px;
  height: 34px;
  border-radius: 8px;
}

.skeleton-text-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.skeleton-title {
  width: 130px;
  height: 13px;
}

.skeleton-peminjam {
  width: 110px;
  height: 13px;
}

.skeleton-sub {
  width: 85px;
  height: 10px;
}

.skeleton-pill {
  width: 86px;
  height: 22px;
  border-radius: 999px;
}

.skeleton-aksi {
  width: 74px;
  height: 22px;
}

.skeleton-btn-sm {
  width: 76px;
  height: 28px;
  border-radius: 6px;
  flex-shrink: 0;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.overdue-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.overdue-banner-left {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.overdue-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #dc2626;
  color: #ffffff;
  font-weight: 800;
  font-size: 0.88rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.overdue-title {
  font-size: 0.86rem;
  font-weight: 700;
}

.overdue-chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.overdue-chip-btn {
  background-color: #ffffff;
  color: #b91c1c;
  border: 1px solid #fca5a5;
  border-radius: 6px;
  padding: 4px 9px;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.overdue-chip-btn:hover {
  background-color: #dc2626;
  border-color: #dc2626;
  color: #ffffff;
}

.modul-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.modul-main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.modul-panel {
  padding: 0 !important;
  overflow: hidden;
  min-width: 0;
}

.panel-head {
  padding: 18px 20px 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  border-bottom: 1px solid #f1f5f9;
}

.panel-title {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 700;
  color: #0f172a;
}

.panel-sub {
  margin: 3px 0 0 0;
  font-size: 0.78rem;
  color: #64748b;
}

.panel-search {
  width: 210px;
  max-width: 100%;
}

.panel-sub-search {
  padding: 12px 18px;
  border-bottom: 1px solid #f1f5f9;
}

.modul-table th,
.modul-table td {
  padding: 10px 10px;
  font-size: 0.79rem;
}

.col-aset-info {
  min-width: 130px;
  max-width: 180px;
}

.col-peminjam-info {
  min-width: 110px;
  max-width: 150px;
}

.peminjam-link {
  background: none;
  border: none;
  padding: 0;
  font-family: inherit;
  font-size: inherit;
  font-weight: 600;
  color: #2563eb;
  cursor: pointer;
  text-align: left;
}

.peminjam-link:hover {
  text-decoration: underline;
}

.aksi-inline {
  display: flex;
  align-items: center;
  gap: 6px;
}

.btn-kembalikan-cepat {
  background-color: #dcfce7;
  color: #15803d;
  border: 1px solid #bbf7d0;
  border-radius: 6px;
  font-size: 0.73rem;
  font-weight: 600;
  padding: 4px 8px;
  cursor: pointer;
}

.btn-kembalikan-cepat:hover {
  background-color: #bbf7d0;
}

.ready-aset-list {
  display: flex;
  flex-direction: column;
  max-height: 360px;
  overflow-y: auto;
}

.ready-aset-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px;
  border-bottom: 1px solid #f1f5f9;
}

.ready-aset-row:last-child {
  border-bottom: none;
}

.ready-aset-info {
  min-width: 0;
}

.ready-aset-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: #0f172a;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ready-aset-meta {
  font-size: 0.74rem;
  color: #64748b;
  margin-top: 2px;
}

.btn-pinjam-cepat {
  background-color: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 5px 10px;
  cursor: pointer;
  flex-shrink: 0;
}

.btn-pinjam-cepat:hover {
  background-color: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

.ringkasan-pinjam-box {
  padding: 12px 14px;
  margin-bottom: 16px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.84rem;
  color: #334155;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* Modal Cek Kuota & Riwayat Karyawan / Barang */
.cek-top-bar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cek-top-search {
  flex: 1;
  min-width: 0;
}

.cek-summary-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 0.78rem;
  color: #64748b;
}

.cek-filter-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: #1d4ed8;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  padding: 2px 8px;
  border-radius: 999px;
}

.cek-karyawan-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 310px;
  overflow-y: auto;
  padding-right: 2px;
}

.cek-karyawan-card {
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cek-karyawan-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.cek-karyawan-identitas {
  min-width: 0;
}

.cek-karyawan-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.cek-karyawan-nama {
  font-size: 0.88rem;
  font-weight: 700;
  color: #0f172a;
}

.cek-karyawan-kode {
  font-size: 0.74rem;
  font-weight: 600;
  color: #64748b;
}

.cek-karyawan-meta {
  font-size: 0.75rem;
  color: #64748b;
  margin-top: 2px;
}

.cek-karyawan-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.cek-barang-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cek-barang-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #64748b;
}

.cek-barang-label--aktif {
  color: #b45309;
}

.cek-barang-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.cek-chip {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 6px;
}

.cek-chip--aktif {
  background-color: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
}

.cek-chip--selesai {
  background-color: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}

.cek-barang-kosong {
  font-size: 0.74rem;
  color: #94a3b8;
}

/* Isi Slot Item DsComboBox */
.combo-item-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.combo-item-title {
  font-size: 0.83rem;
  font-weight: 600;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.combo-item-sub {
  font-size: 0.72rem;
  line-height: 1.25;
  color: #64748b;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.combo-item-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.quota-mini-pill {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 999px;
  white-space: nowrap;
}

.quota-mini-pill--ok {
  background-color: #f1f5f9;
  color: #475569;
}

.quota-mini-pill--warn {
  background-color: #fef3c7;
  color: #b45309;
}

.quota-mini-pill--full {
  background-color: #fee2e2;
  color: #b91c1c;
}

.combo-check {
  font-size: 0.78rem;
  font-weight: 700;
  color: #2563eb;
  flex-shrink: 0;
}

.quota-banner {
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 0.78rem;
  line-height: 1.45;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.quota-banner--info {
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1e3a8a;
}

.quota-banner--danger {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.quota-banner-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.quota-banner-badge {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.75);
}

.quota-banner-list {
  font-size: 0.74rem;
}

.quota-banner-warn {
  font-size: 0.74rem;
  font-weight: 600;
}

@media (max-width: 1180px) {
  .modul-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .modul-main-grid {
    grid-template-columns: 1fr;
  }
}

/* Responsif Layar HP (~375px - 640px) */
@media (max-width: 640px) {
  .modul-header {
    align-items: flex-start;
  }

  .modul-title {
    font-size: 1.1rem;
  }

  .modul-header-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    width: 100%;
  }

  .modul-header-actions :deep(button) {
    width: 100%;
    justify-content: center;
  }

  .modul-header-actions .btn-catat-utama {
    grid-column: 1 / -1;
  }

  .panel-head {
    padding: 14px 16px;
  }

  .panel-search {
    width: 100%;
  }

  .skeleton-search-box {
    width: 100%;
  }

  .skel-stat-card {
    padding: 14px 16px !important;
  }

  .panel-sub-search {
    padding: 10px 16px;
  }

  .ready-aset-row {
    padding: 11px 16px;
  }

  .form-row-2 {
    grid-template-columns: 1fr !important;
    gap: 12px;
  }
}
</style>