<template>
  <div class="page-section">
    <!-- Bar Atas: Tombol Kembali & Aksi Utama Sesuai Hak Akses -->
    <div class="page-header">
      <div class="header-left-group">
        <DsButton
          variant="secondary"
          size="small"
          @click="kembaliKeHalamanAsal"
        >
          &lt;- Kembali
        </DsButton>
        <div v-if="isLoading" class="skeleton-header-info" aria-busy="true">
          <span class="skeleton-box skeleton-header-title"></span>
          <span class="skeleton-box skeleton-header-sub"></span>
        </div>
        <div v-else-if="aset">
          <div class="title-badge-row">
            <h2 class="page-title">{{ aset.nama }}</h2>
            <span
              :class="[
                'status-pill',
                sedangDiperbaikiAdminAset
                  ? 'status-pill--blue'
                  : menungguJadwalPerbaikan
                    ? 'status-pill--red'
                    : warnaStatus(aset.status),
              ]"
            >
              •
              {{
                sedangDiperbaikiAdminAset
                  ? "Sedang Diperbaiki"
                  : menungguJadwalPerbaikan
                    ? "Menunggu Perbaikan"
                    : labelStatus(aset.status)
              }}
            </span>
          </div>
          <p class="page-subtitle">
            Kode Aset: <strong>{{ aset.id }}</strong> • Kategori:
            {{ aset.kategori }}
          </p>
        </div>
      </div>

      <div v-if="!isLoading && aset" class="header-actions-group">
        <!-- Tombol QR Aset (Munculkan Popup QR & Unduh PNG) -->
        <DsButton
          variant="secondary"
          size="medium"
          @click="modalQrAsetTerbuka = true"
        >
          QR Aset
        </DsButton>

        <!-- Aksi Admin 2 (Peminjaman) -->
        <DsButton
          v-if="bisaKelolaPeminjaman && aset.status === 'Tersedia'"
          variant="primary"
          size="medium"
          @click="bukaModalPinjam"
        >
          + Pinjamkan Aset
        </DsButton>
        <DsButton
          v-if="
            bisaKelolaPeminjaman && aset.status === 'Dipinjam' && transaksiAktif
          "
          variant="success"
          size="medium"
          @click="bukaModalKembali"
        >
          Tandai Dikembalikan
        </DsButton>

        <!-- Aksi Admin 1 (Master Aset & Maintenance) -->
        <DsButton
          v-if="bisaKelolaAset && bisaDiperbaiki"
          variant="primary"
          size="medium"
          @click="bukaModalMulaiPerbaikan"
        >
          Perbaiki
        </DsButton>
        <DsButton
          v-if="bisaKelolaAset && sedangDiperbaikiAdminAset"
          variant="secondary"
          size="medium"
          @click="bukaModalPerpanjangPerbaikan"
        >
          Perpanjang Durasi
        </DsButton>
        <DsButton
          v-if="bisaKelolaAset && sedangDiperbaikiAdminAset"
          variant="success"
          size="medium"
          @click="bukaModalSelesaiPerbaikan"
        >
          Selesai Perbaikan
        </DsButton>
        <DsButton
          v-if="bisaKelolaAset"
          variant="secondary"
          size="medium"
          @click="bukaEditAset"
        >
          Edit Aset
        </DsButton>
      </div>
    </div>

    <!-- Notifikasi Sukses -->
    <div
      v-if="pesanSukses"
      class="status-pill status-pill--green"
      style="border-radius: 8px; padding: 10px 14px"
    >
      {{ pesanSukses }}
    </div>

    <!-- State: Skeleton Loading -->
    <template v-if="isLoading">
      <DsCard variant="outlined" class="detail-spec-card" aria-busy="true">
        <span class="skeleton-box skeleton-section-heading"></span>
        <div class="spec-grid">
          <div v-for="n in 8" :key="`skel-spec-${n}`" class="spec-item">
            <span class="skeleton-box skeleton-spec-label"></span>
            <span class="skeleton-box skeleton-spec-value"></span>
          </div>
          <div class="spec-item spec-item--full">
            <span class="skeleton-box skeleton-spec-label"></span>
            <span class="skeleton-box skeleton-spec-full"></span>
          </div>
        </div>
      </DsCard>

      <DsCard variant="outlined" class="table-card" aria-busy="true">
        <div class="card-header-bar">
          <span
            class="skeleton-box skeleton-section-heading"
            style="margin: 0"
          ></span>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>PEMINJAM / TEKNISI</th>
                <th>KEPERLUAN &amp; CATATAN</th>
                <th>WAKTU PINJAM / MULAI</th>
                <th>ESTIMASI / SELESAI</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="n in 3" :key="`skel-det-row-${n}`">
                <td>
                  <div class="skeleton-col-stack">
                    <span class="skeleton-box skeleton-td-title"></span>
                    <span class="skeleton-box skeleton-td-sub"></span>
                  </div>
                </td>
                <td>
                  <span class="skeleton-box skeleton-td-note"></span>
                </td>
                <td class="text-nowrap">
                  <span class="skeleton-box skeleton-td-date"></span>
                </td>
                <td class="text-nowrap">
                  <span class="skeleton-box skeleton-td-date"></span>
                </td>
                <td class="text-nowrap">
                  <span class="skeleton-box skeleton-td-pill"></span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DsCard>
    </template>

    <!-- State: Aset Tidak Ditemukan -->
    <DsCard v-else-if="!aset" variant="outlined" class="table-card">
      <div class="loading-state">
        <p class="font-semibold" style="color: #0f172a; margin-bottom: 6px">
          Aset tidak ditemukan
        </p>
        <p style="margin-bottom: 14px">
          Data aset dengan kode <strong>{{ route.params.id }}</strong> tidak
          tersedia atau sudah dihapus.
        </p>
        <DsButton variant="primary" size="small" @click="router.push('/aset')">
          Ke Daftar Aset
        </DsButton>
      </div>
    </DsCard>

    <!-- Konten Utama Detail Aset -->
    <template v-else>
      <!-- Banner Status Aktif (Sedang Dipinjam / Sedang Perbaikan) -->
      <div
        v-if="aset.status === 'Dipinjam' && transaksiAktif"
        :class="[
          'active-banner',
          isTransaksiTerlambat(transaksiAktif)
            ? 'active-banner--danger'
            : 'active-banner--warn',
        ]"
      >
        <div>
          <div class="active-banner-title">
            Sedang Dipinjam oleh {{ transaksiAktif.namaPeminjam }} ({{
              transaksiAktif.divisi
            }})
          </div>
          <div class="active-banner-sub">
            Waktu Pinjam:
            <strong>{{
              formatTanggalWaktu(
                transaksiAktif.tglPinjam,
                transaksiAktif.jamPinjam,
              )
            }}</strong>
            <template v-if="punyaEstimasiKembali(transaksiAktif)">
              • Estimasi Kembali:
              <strong>
                {{ formatTanggal(transaksiAktif.estimasiKembali) }}
                {{
                  isTransaksiTerlambat(transaksiAktif)
                    ? "(Melewati Estimasi)"
                    : ""
                }}
              </strong>
            </template>
            <template v-if="transaksiAktif.keperluan">
              • Keperluan: {{ transaksiAktif.keperluan }}
            </template>
          </div>
        </div>
        <DsButton
          v-if="bisaKelolaPeminjaman"
          variant="success"
          size="small"
          @click="bukaModalKembali"
        >
          Tandai Dikembalikan
        </DsButton>
      </div>

      <div
        v-else-if="aset.status === 'Perbaikan'"
        :class="[
          'active-banner',
          menungguJadwalPerbaikan || isMaintenanceTerlambat
            ? 'active-banner--danger'
            : 'active-banner--info',
        ]"
      >
        <div>
          <div class="active-banner-title">
            {{
              menungguJadwalPerbaikan
                ? "Aset Rusak Berat — Menunggu Dijadwalkan Perbaikan oleh Admin Aset"
                : isMaintenanceTerlambat
                  ? "Perbaikan Aset Melewati Estimasi Selesai"
                  : "Aset Sedang Diperbaiki oleh Admin Aset"
            }}
          </div>
          <div class="active-banner-sub">
            <template v-if="maintenanceAktif">
              {{ menungguJadwalPerbaikan ? "Dilaporkan:" : "Mulai Perbaikan:" }}
              <strong>{{
                formatTanggalWaktu(
                  maintenanceAktif.tglPinjam,
                  maintenanceAktif.jamPinjam,
                )
              }}</strong>
              <template v-if="punyaEstimasiKembali(maintenanceAktif)">
                • Estimasi Selesai:
                <strong>
                  {{ formatTanggal(maintenanceAktif.estimasiKembali) }}
                  {{ isMaintenanceTerlambat ? "(Melewati Estimasi)" : "" }}
                </strong>
              </template>
              <template v-if="maintenanceAktif.keperluan">
                • Rincian: {{ maintenanceAktif.keperluan }}
              </template>
            </template>
            <template v-else>
              Kondisi saat ini: <strong>{{ aset.kondisi }}</strong
              >. Aset tidak dapat dipinjamkan sampai perbaikan selesai.
            </template>
          </div>
        </div>

        <div v-if="bisaKelolaAset" class="banner-actions-group">
          <DsButton
            v-if="menungguJadwalPerbaikan"
            variant="primary"
            size="small"
            @click="bukaModalMulaiPerbaikan"
          >
            Perbaiki
          </DsButton>
          <template v-else>
            <DsButton
              variant="secondary"
              size="small"
              @click="bukaModalPerpanjangPerbaikan"
            >
              Perpanjang Durasi
            </DsButton>
            <DsButton
              variant="success"
              size="small"
              @click="bukaModalSelesaiPerbaikan"
            >
              Selesai Perbaikan
            </DsButton>
          </template>
        </div>
      </div>

      <!-- Kartu Informasi & Spesifikasi Aset -->
      <DsCard variant="outlined" class="detail-spec-card">
        <h3 class="section-heading">Informasi &amp; Spesifikasi Aset</h3>
        <div class="spec-grid">
          <div class="spec-item">
            <span class="spec-label">Kode Aset</span>
            <span class="spec-value">{{ aset.id }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Nama Aset</span>
            <span class="spec-value">{{ aset.nama }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Kategori</span>
            <span class="spec-value">{{ aset.kategori }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Nomor Seri</span>
            <span class="spec-value">{{ aset.nomorSeri || "-" }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Lokasi Penyimpanan</span>
            <span class="spec-value">{{ aset.lokasi || "-" }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Kondisi Fisik</span>
            <span class="spec-value">
              <span :class="['status-pill', warnaKondisi(aset.kondisi)]">
                • {{ aset.kondisi }}
              </span>
            </span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Tanggal Pembelian</span>
            <span class="spec-value">
              {{ aset.tanggalBeli ? formatTanggal(aset.tanggalBeli) : "-" }}
            </span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Waktu Didaftarkan</span>
            <span class="spec-value">
              {{
                aset.tglDibuat
                  ? formatTanggalWaktu(aset.tglDibuat, aset.jamDibuat)
                  : "-"
              }}
            </span>
          </div>
          <div v-if="aset.tglDiubah" class="spec-item">
            <span class="spec-label">Terakhir Diperbarui</span>
            <span class="spec-value">
              {{ formatTanggalWaktu(aset.tglDiubah, aset.jamDiubah) }}
            </span>
          </div>
          <div class="spec-item spec-item--full">
            <span class="spec-label">Keterangan / Spesifikasi</span>
            <span class="spec-value">{{ aset.keterangan || "-" }}</span>
          </div>
        </div>
      </DsCard>

      <!-- Kartu Tabel Riwayat Peminjaman & Perbaikan Aset Ini -->
      <DsCard variant="outlined" class="table-card">
        <div class="card-header-bar">
          <h3 class="section-heading" style="margin: 0">
            Riwayat Peminjaman &amp; Perbaikan Aset Ini ({{
              riwayatAset.length
            }})
          </h3>
        </div>

        <div v-if="riwayatAset.length === 0" class="loading-state">
          <p>Belum ada riwayat peminjaman maupun perbaikan untuk aset ini.</p>
        </div>

        <div v-else class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>PEMINJAM / TEKNISI</th>
                <th>KEPERLUAN &amp; CATATAN</th>
                <th>WAKTU PINJAM / MULAI</th>
                <th>ESTIMASI / SELESAI</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in riwayatAset" :key="item.id">
                <td>
                  <div class="font-semibold" style="color: #0f172a">
                    {{ item.namaPeminjam }}
                  </div>
                  <div style="font-size: 0.76rem; color: #94a3b8">
                    {{ item.divisi }}
                  </div>
                </td>
                <td>
                  <div
                    v-if="
                      item.keperluan ||
                      (item.status === 'Dikembalikan' &&
                        ambilCatatanKembali(item))
                    "
                    class="riwayat-note-group"
                  >
                    <div
                      v-if="item.keperluan"
                      :class="[
                        'riwayat-note',
                        isSedangDiperbaikiLog(item)
                          ? 'riwayat-note--info'
                          : isLogMaintenance(item)
                            ? 'riwayat-note--danger'
                            : 'riwayat-note--pinjam',
                      ]"
                    >
                      <strong>
                        {{
                          isSedangDiperbaikiLog(item)
                            ? "Sedang Diperbaiki:"
                            : isLogMaintenance(item)
                              ? "Keluhan / Maintenance:"
                              : "Keperluan:"
                        }}
                      </strong>
                      {{ item.keperluan }}
                    </div>
                    <div
                      v-if="
                        item.status === 'Dikembalikan' &&
                        ambilCatatanKembali(item)
                      "
                      :class="[
                        'riwayat-note',
                        tipeCatatanKembali(item) === 'danger'
                          ? 'riwayat-note--danger'
                          : tipeCatatanKembali(item) === 'warning'
                            ? 'riwayat-note--warning'
                            : 'riwayat-note--kembali',
                      ]"
                    >
                      <strong>{{
                        isLogMaintenance(item)
                          ? "Hasil Perbaikan:"
                          : "Catatan Kembali:"
                      }}</strong>
                      {{ ambilCatatanKembali(item) }}
                    </div>
                  </div>
                  <span v-else style="color: #94a3b8">-</span>
                </td>
                <td class="text-nowrap" style="color: #64748b">
                  {{ formatTanggalWaktu(item.tglPinjam, item.jamPinjam) }}
                </td>
                <td class="text-nowrap" style="color: #64748b">
                  <template v-if="item.tglKembali">
                    <span style="color: #15803d; font-weight: 600">
                      {{ formatTanggalWaktu(item.tglKembali, item.jamKembali) }}
                    </span>
                  </template>
                  <template v-else-if="punyaEstimasiKembali(item)">
                    <span
                      :class="[
                        'estimasi-table-badge',
                        isTransaksiTerlambat(item) ||
                        isLogMaintenanceTerlambat(item)
                          ? 'estimasi-table-badge--late'
                          : isSedangDiperbaikiLog(item)
                            ? 'estimasi-table-badge--info'
                            : '',
                      ]"
                    >
                      Est: {{ formatTanggal(item.estimasiKembali) }}
                    </span>
                  </template>
                  <span v-else>-</span>
                </td>
                <td class="text-nowrap">
                  <span
                    :class="[
                      'status-pill',
                      isSedangDiperbaikiLog(item)
                        ? 'status-pill--blue'
                        : item.status === 'Maintenance'
                          ? 'status-pill--red'
                          : warnaStatus(item.status),
                    ]"
                  >
                    •
                    {{
                      isSedangDiperbaikiLog(item)
                        ? "Sedang Diperbaiki"
                        : item.status
                    }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DsCard>
    </template>

    <!-- MODAL 1: Pinjamkan Aset Ini -->
    <DsModal
      v-model="modalPinjamTerbuka"
      title="Pinjamkan Aset"
      subtitle="Pilih divisi atau karyawan terdaftar (maksimal 2 aset aktif per karyawan)"
    >
      <form v-if="aset" class="form-stack" @submit.prevent="simpanPeminjaman">
        <div v-if="errorModal" class="alert-error">{{ errorModal }}</div>

        <div class="ringkasan-pinjam-box">
          <div><strong>Aset:</strong> {{ aset.nama }} ({{ aset.id }})</div>
          <div>
            <strong>Lokasi:</strong> {{ aset.lokasi }} •
            <strong>Kondisi:</strong> {{ aset.kondisi }}
          </div>
        </div>

        <div class="form-row-2">
          <DsCombobox
            v-model="formPinjam.kodeKaryawan"
            label="Nama Peminjam"
            placeholder="Pilih atau cari karyawan . . ."
            :options="opsiKaryawanCombobox"
          />

          <DsCombobox
            v-model="formPinjam.divisi"
            label="Divisi / Departemen"
            placeholder="Semua / pilih divisi . . ."
            :options="opsiDivisiCombobox"
          />
        </div>

        <!-- Indikator Kuota Peminjaman Karyawan Terpilih -->
        <div
          v-if="kuotaPeminjamTerpilih"
          :class="[
            'quota-banner',
            kuotaPeminjamTerpilih.penuh
              ? 'quota-banner--danger'
              : 'quota-banner--info',
          ]"
        >
          <div class="quota-banner-head">
            <span>
              Kuota Peminjaman Aktif ({{ karyawanTerpilih.nama }}):
              <strong
                >{{ kuotaPeminjamTerpilih.jumlahAktif }} /
                {{ kuotaPeminjamTerpilih.batas }} aset</strong
              >
            </span>
            <span class="quota-banner-badge">
              {{
                kuotaPeminjamTerpilih.penuh
                  ? "Batas Maksimal Tercapai"
                  : `Sisa kuota: ${kuotaPeminjamTerpilih.sisa}`
              }}
            </span>
          </div>
          <div
            v-if="kuotaPeminjamTerpilih.daftarAktif.length > 0"
            class="quota-banner-list"
          >
            Sedang dipinjam:
            <strong>
              {{
                kuotaPeminjamTerpilih.daftarAktif
                  .map((item) => `${item.namaAset} (${item.kodeAset})`)
                  .join(", ")
              }}
            </strong>
          </div>
          <div v-if="kuotaPeminjamTerpilih.penuh" class="quota-banner-warn">
            Karyawan ini harus mengembalikan minimal 1 aset terlebih dahulu
            sebelum meminjam aset baru.
          </div>
        </div>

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
            :disabled="sedangMemprosesModal"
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
              sedangMemprosesModal
            "
          >
            {{ sedangMemprosesModal ? "Menyimpan..." : "Simpan Peminjaman" }}
          </DsButton>
        </div>
      </form>
    </DsModal>

    <!-- MODAL 2: Konfirmasi Pengembalian Aset -->
    <DsModal
      v-model="modalKembaliTerbuka"
      title="Konfirmasi Pengembalian Aset"
      subtitle="Periksa kondisi fisik aset sebelum menandai dikembalikan"
    >
      <form
        v-if="aset && transaksiAktif"
        class="form-stack"
        @submit.prevent="simpanPengembalian"
      >
        <div class="ringkasan-pinjam-box">
          <div><strong>Aset:</strong> {{ aset.nama }} ({{ aset.id }})</div>
          <div>
            <strong>Peminjam:</strong> {{ transaksiAktif.namaPeminjam }} ({{
              transaksiAktif.divisi
            }})
          </div>
          <div>
            <strong>Waktu Pinjam:</strong>
            {{
              formatTanggalWaktu(
                transaksiAktif.tglPinjam,
                transaksiAktif.jamPinjam,
              )
            }}
          </div>
          <div v-if="punyaEstimasiKembali(transaksiAktif)">
            <strong>Estimasi Kembali:</strong>
            <span
              :style="
                isTransaksiTerlambat(transaksiAktif)
                  ? 'color:#b91c1c; font-weight:700;'
                  : ''
              "
            >
              {{ formatTanggal(transaksiAktif.estimasiKembali) }}
              {{
                isTransaksiTerlambat(transaksiAktif)
                  ? "(Melewati Estimasi)"
                  : ""
              }}
            </span>
          </div>
          <div v-if="transaksiAktif.keperluan">
            <strong>Keperluan Pinjam:</strong> {{ transaksiAktif.keperluan }}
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
            :disabled="sedangMemprosesModal"
            @click="modalKembaliTerbuka = false"
          >
            Batal
          </DsButton>
          <DsButton
            type="submit"
            variant="success"
            size="medium"
            :disabled="sedangMemprosesModal"
          >
            {{ sedangMemprosesModal ? "Memproses..." : "Tandai Dikembalikan" }}
          </DsButton>
        </div>
      </form>
    </DsModal>

    <!-- MODAL 3: Perbaiki / Maintenance -->
    <DsModal
      v-model="modalMulaiPerbaikanTerbuka"
      title="Perbaiki Aset / Maintenance"
      subtitle="Catat rincian perbaikan serta estimasi selesai perbaikan aset"
    >
      <form
        v-if="aset"
        class="form-stack"
        @submit.prevent="simpanMulaiPerbaikan"
      >
        <div v-if="errorModal" class="alert-error">{{ errorModal }}</div>

        <div class="ringkasan-pinjam-box">
          <div><strong>Aset:</strong> {{ aset.nama }} ({{ aset.id }})</div>
          <div><strong>Lokasi:</strong> {{ aset.lokasi }}</div>
          <div v-if="menungguJadwalPerbaikan && maintenanceAktif?.keperluan">
            <strong>Laporan Awal Admin Peminjaman:</strong>
            {{ maintenanceAktif.keperluan }}
          </div>
        </div>

        <div class="form-row-2">
          <DsSelect
            v-model="formPerbaikan.kondisiAwal"
            label="Tingkat Kerusakan"
            :options="opsiKondisiRusak"
            :disabled="tingkatKerusakanTerkunci"
          />

          <DsInput
            v-model="formPerbaikan.estimasiSelesai"
            label="Estimasi Selesai"
            type="date"
            :min="ambilTanggalHariIniLokal()"
          />
        </div>

        <div class="form-field">
          <label class="form-label">Rincian Perbaikan / Diagnosa Teknisi</label>
          <textarea
            v-model="formPerbaikan.keluhan"
            rows="3"
            class="form-textarea"
            placeholder="Tuliskan hasil pengecekan atau tindakan perbaikan yang akan dilakukan..."
          ></textarea>
        </div>

        <div class="form-actions">
          <DsButton
            type="button"
            variant="secondary"
            size="medium"
            :disabled="sedangMemprosesModal"
            @click="modalMulaiPerbaikanTerbuka = false"
          >
            Batal
          </DsButton>
          <DsButton
            type="submit"
            variant="primary"
            size="medium"
            :disabled="sedangMemprosesModal"
          >
            {{ sedangMemprosesModal ? "Menyimpan..." : "Simpan Perbaikan" }}
          </DsButton>
        </div>
      </form>
    </DsModal>

    <!-- MODAL 4: Perpanjang Durasi Perbaikan / Maintenance -->
    <DsModal
      v-model="modalPerpanjangPerbaikanTerbuka"
      title="Perpanjang Durasi Perbaikan"
      subtitle="Perbarui tanggal estimasi selesai dan catat alasan penambahan waktu perbaikan"
    >
      <form
        v-if="aset && maintenanceAktif"
        class="form-stack"
        @submit.prevent="simpanPerpanjangPerbaikan"
      >
        <div v-if="errorModal" class="alert-error">{{ errorModal }}</div>

        <div class="ringkasan-pinjam-box">
          <div><strong>Aset:</strong> {{ aset.nama }} ({{ aset.id }})</div>
          <div>
            <strong>Mulai Perbaikan:</strong>
            {{
              formatTanggalWaktu(
                maintenanceAktif.tglPinjam,
                maintenanceAktif.jamPinjam,
              )
            }}
          </div>
          <div v-if="punyaEstimasiKembali(maintenanceAktif)">
            <strong>Estimasi Sebelumnya:</strong>
            <span
              :style="
                isMaintenanceTerlambat ? 'color:#b91c1c; font-weight:700;' : ''
              "
            >
              {{ formatTanggal(maintenanceAktif.estimasiKembali) }}
              {{ isMaintenanceTerlambat ? "(Melewati Estimasi)" : "" }}
            </span>
          </div>
          <div v-if="maintenanceAktif.keperluan">
            <strong>Rincian Saat Ini:</strong> {{ maintenanceAktif.keperluan }}
          </div>
        </div>

        <DsInput
          v-model="formPerpanjangPerbaikan.estimasiBaru"
          label="Estimasi Selesai Baru"
          type="date"
          :min="ambilTanggalHariIniLokal()"
        />

        <div class="form-field">
          <label class="form-label">Alasan Perpanjangan Durasi</label>
          <textarea
            v-model="formPerpanjangPerbaikan.catatan"
            rows="3"
            class="form-textarea"
            placeholder="Contoh: Menunggu kedatangan suku cadang dari vendor hingga pekan depan..."
          ></textarea>
        </div>

        <div class="form-actions">
          <DsButton
            type="button"
            variant="secondary"
            size="medium"
            :disabled="sedangMemprosesModal"
            @click="modalPerpanjangPerbaikanTerbuka = false"
          >
            Batal
          </DsButton>
          <DsButton
            type="submit"
            variant="primary"
            size="medium"
            :disabled="
              !formPerpanjangPerbaikan.estimasiBaru ||
              !formPerpanjangPerbaikan.catatan.trim() ||
              sedangMemprosesModal
            "
          >
            {{ sedangMemprosesModal ? "Menyimpan..." : "Simpan Perpanjangan" }}
          </DsButton>
        </div>
      </form>
    </DsModal>

    <!-- MODAL 5: Selesai Perbaikan / Maintenance -->
    <DsModal
      v-model="modalSelesaiPerbaikanTerbuka"
      title="Selesai Perbaikan / Maintenance"
      subtitle="Perbarui kondisi aset setelah perbaikan selesai dilakukan"
    >
      <form
        v-if="aset"
        class="form-stack"
        @submit.prevent="simpanSelesaiPerbaikan"
      >
        <div class="ringkasan-pinjam-box">
          <div><strong>Aset:</strong> {{ aset.nama }} ({{ aset.id }})</div>
          <div v-if="maintenanceAktif">
            <strong>Mulai Perbaikan:</strong>
            {{
              formatTanggalWaktu(
                maintenanceAktif.tglPinjam,
                maintenanceAktif.jamPinjam,
              )
            }}
          </div>
          <div v-if="maintenanceAktif?.keperluan">
            <strong>Keluhan Awal:</strong> {{ maintenanceAktif.keperluan }}
          </div>
        </div>

        <DsSelect
          v-model="formSelesaiPerbaikan.kondisiAkhir"
          label="Kondisi Setelah Perbaikan"
          :options="opsiKondisiSelesaiPerbaikan"
        />

        <div class="form-field">
          <label class="form-label">Hasil Perbaikan / Catatan Teknisi</label>
          <textarea
            v-model="formSelesaiPerbaikan.catatan"
            rows="3"
            class="form-textarea"
            placeholder="Contoh: Baterai diganti baru dan unit sudah diuji normal..."
          ></textarea>
        </div>

        <div class="form-actions">
          <DsButton
            type="button"
            variant="secondary"
            size="medium"
            :disabled="sedangMemprosesModal"
            @click="modalSelesaiPerbaikanTerbuka = false"
          >
            Batal
          </DsButton>
          <DsButton
            type="submit"
            variant="success"
            size="medium"
            :disabled="sedangMemprosesModal"
          >
            {{
              sedangMemprosesModal ? "Memproses..." : "Tandai Selesai Perbaikan"
            }}
          </DsButton>
        </div>
      </form>
    </DsModal>

    <!-- MODAL 6: Edit Aset -->
    <FormAsetModal
      v-model="modalEditAsetTerbuka"
      :asetId="aset ? aset.id : ''"
      @saved="setelahEditAset"
      @deleted="setelahHapusAset"
    />

    <!-- MODAL 7: QR Label Aset -->
    <DsModal
      v-model="modalQrAsetTerbuka"
      title="QR Code Identitas Aset"
      subtitle="Scan dengan kamera HP untuk melihat spesifikasi atau unduh stiker label PNG"
    >
      <div v-if="aset" class="form-stack">
        <div class="qr-modal-top-bar">
          <span class="qr-modal-hint"
            >Berisi kode, nama, lokasi, spek, kategori, tgl beli &amp; no.
            seri</span
          >
          <DsButton
            type="button"
            variant="secondary"
            size="small"
            @click="modalQrAsetTerbuka = false"
          >
            Tutup
          </DsButton>
        </div>

        <QrCodeBox
          :kode="aset.id"
          :nama="aset.nama"
          :keterangan="`${aset.kategori}${aset.lokasi ? ' • ' + aset.lokasi : ''}`"
          :isi-qr="payloadQrAset"
          label-jenis="QR Label Aset"
        />
      </div>
    </DsModal>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAsetStore } from "../stores/asetStore";
import {
  usePeminjamanStore,
  ambilTanggalHariIniLokal,
} from "../stores/peminjamanStore";
import { useKaryawan } from "../composables/useKaryawan";
import { useFormat } from "../composables/useFormat";
import { useAuth } from "../composables/useAuth";
import DsButton from "../components/Ds/DsButton.vue";
import DsCard from "../components/Ds/DsCard.vue";
import DsInput from "../components/Ds/DsInput.vue";
import DsSelect from "../components/Ds/DsSelect.vue";
import DsModal from "../components/Ds/DsModal.vue";
import DsCombobox from "../components/Ds/DsCombobox.vue";
import FormAsetModal from "../components/FormAsetModal.vue";
import QrCodeBox from "../components/QrCodeBox.vue";

// 1. Inisialisasi router, store, & composables
const route = useRoute();
const router = useRouter();
const asetStore = useAsetStore();
const peminjamanStore = usePeminjamanStore();
const { daftarKaryawan, muatKaryawan } = useKaryawan();
const { formatTanggal, formatTanggalWaktu, warnaStatus, labelStatus } =
  useFormat();
const { bisaKelolaAset, bisaKelolaPeminjaman } = useAuth();

const isLoading = ref(true);
const pesanSukses = ref("");
const errorModal = ref("");
const sedangMemprosesModal = ref(false);

const jedaSingkat = (ms = 350) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const modalPinjamTerbuka = ref(false);
const modalKembaliTerbuka = ref(false);
const modalMulaiPerbaikanTerbuka = ref(false);
const modalPerpanjangPerbaikanTerbuka = ref(false);
const modalSelesaiPerbaikanTerbuka = ref(false);
const modalEditAsetTerbuka = ref(false);
const modalQrAsetTerbuka = ref(false);

onMounted(() => {
  setTimeout(() => {
    asetStore.muatAset();
    peminjamanStore.muatPeminjaman();
    muatKaryawan();
    isLoading.value = false;
  }, 200);
});

// 2. Data aset aktif & riwayat sirkulasi khusus aset ini
const aset = computed(() => asetStore.ambilAsetById(route.params.id));

// Data teks lengkap yang disematkan ke dalam QR Code agar terbaca saat di-scan kamera HP
const payloadQrAset = computed(() => {
  if (!aset.value) return "";
  const tglBeli = aset.value.tanggalBeli
    ? formatTanggal(aset.value.tanggalBeli)
    : "-";
  return [
    `Kode Aset: ${aset.value.id}`,
    `Nama Aset: ${aset.value.nama}`,
    `Kategori: ${aset.value.kategori || "-"}`,
    `Nomor Seri: ${aset.value.nomorSeri || "-"}`,
    `Lokasi: ${aset.value.lokasi || "-"}`,
    `Tanggal Pembelian: ${tglBeli}`,
    `Spesifikasi: ${aset.value.keterangan || "-"}`,
  ].join("\n");
});

const riwayatAset = computed(() => {
  if (!aset.value) return [];
  return peminjamanStore.daftarPeminjaman.filter(
    (item) =>
      String(item.kodeAset || "").toLowerCase() === aset.value.id.toLowerCase(),
  );
});

const transaksiAktif = computed(
  () => riwayatAset.value.find((item) => item.status === "Dipinjamkan") || null,
);

const maintenanceAktif = computed(
  () =>
    riwayatAset.value.find(
      (item) => item.status === "Maintenance" && !item.tglKembali,
    ) || null,
);

// Aset Rusak Berat yang baru dilaporkan Admin Peminjaman tetap menunggu Admin Aset klik "Perbaiki"
const menungguJadwalPerbaikan = computed(
  () =>
    aset.value?.status === "Perbaikan" &&
    maintenanceAktif.value?.namaPeminjam === "Admin Peminjaman",
);

const sedangDiperbaikiAdminAset = computed(
  () => aset.value?.status === "Perbaikan" && !menungguJadwalPerbaikan.value,
);

const bisaDiperbaiki = computed(() => {
  if (!aset.value) return false;
  if (menungguJadwalPerbaikan.value) return true;
  return (
    aset.value.status === "Tersedia" &&
    (aset.value.kondisi === "Rusak Ringan" ||
      aset.value.kondisi === "Rusak Berat")
  );
});

const isMaintenanceTerlambat = computed(() => {
  if (!sedangDiperbaikiAdminAset.value || !maintenanceAktif.value) return false;
  if (!punyaEstimasiKembali(maintenanceAktif.value)) return false;
  return (
    String(maintenanceAktif.value.estimasiKembali).trim() <
    ambilTanggalHariIniLokal()
  );
});

// 3. Helper tampilan status, tanggal, catatan, & navigasi kembali
function warnaKondisi(kondisi) {
  if (kondisi === "Rusak Berat") return "status-pill--red";
  if (kondisi === "Rusak Ringan") return "status-pill--yellow";
  return "status-pill--green";
}

function ambilCatatanKembali(item) {
  if (!item) return "";
  return (
    item.catatanPengembalian ||
    item.catatanKembali ||
    item.catatan ||
    ""
  ).trim();
}

function isLogMaintenance(item) {
  return Boolean(
    item?.isMaintenance ||
    item?.status === "Maintenance" ||
    item?.kodePeminjam === "MAINTENANCE",
  );
}

function isSedangDiperbaikiLog(item) {
  return (
    item?.status === "Maintenance" && item?.namaPeminjam !== "Admin Peminjaman"
  );
}

function isLogMaintenanceTerlambat(item) {
  if (!isSedangDiperbaikiLog(item) || !punyaEstimasiKembali(item)) return false;
  return String(item.estimasiKembali).trim() < ambilTanggalHariIniLokal();
}

function tipeCatatanKembali(item) {
  const kondisi = String(item?.kondisiKembali || "").toLowerCase();
  if (kondisi === "rusak berat") return "danger";
  if (kondisi === "rusak ringan") return "warning";
  if (kondisi === "baik" || kondisi === "sangat baik") return "kembali";

  const catatan = ambilCatatanKembali(item).toLowerCase();
  if (/rusak berat|patah|pecah|hancur|total/i.test(catatan)) {
    return "danger";
  }
  if (/rusak ringan|retak|lecet|perlu perbaikan/i.test(catatan)) {
    return "warning";
  }
  return "kembali";
}

function punyaEstimasiKembali(item) {
  const est = String(item?.estimasiKembali || "").trim();
  return Boolean(est && est !== "-");
}

function isTransaksiTerlambat(item) {
  if (item?.status !== "Dipinjamkan" || !punyaEstimasiKembali(item))
    return false;
  return String(item.estimasiKembali).trim() < ambilTanggalHariIniLokal();
}

function kembaliKeHalamanAsal() {
  const asal = route.query.from;
  const queryLama = {};
  if (route.query.page) queryLama.page = route.query.page;
  if (route.query.q) queryLama.q = route.query.q;
  if (route.query.status) queryLama.status = route.query.status;

  if (asal === "riwayat") {
    router.push({ path: "/riwayat", query: queryLama });
  } else if (asal === "notifikasi") {
    router.push("/notifikasi");
  } else if (asal === "karyawan" && route.query.kodeKaryawan) {
    router.push({
      path: `/karyawan/${route.query.kodeKaryawan}`,
      query: queryLama,
    });
  } else {
    router.push({ path: "/aset", query: queryLama });
  }
}

function bukaEditAset() {
  if (!aset.value) return;
  pesanSukses.value = "";
  modalEditAsetTerbuka.value = true;
}

function setelahEditAset({ aset: asetTerbaru }) {
  pesanSukses.value = `Data aset ${asetTerbaru.nama} (${asetTerbaru.id}) berhasil diperbarui.`;
}

function setelahHapusAset() {
  router.push("/aset");
}

// 4. Opsi Select & DsCombobox Dua Arah (Divisi <-> Karyawan)
const opsiKondisi = [
  { value: "Sangat Baik", label: "Sangat Baik" },
  { value: "Baik", label: "Baik" },
  { value: "Rusak Ringan", label: "Rusak Ringan" },
  { value: "Rusak Berat", label: "Rusak Berat" },
];

const opsiKondisiRusak = [
  { value: "Rusak Ringan", label: "Rusak Ringan" },
  { value: "Rusak Berat", label: "Rusak Berat" },
];

const opsiKondisiSelesaiPerbaikan = [
  { value: "Sangat Baik", label: "Sangat Baik" },
  { value: "Baik", label: "Baik" },
  { value: "Rusak Ringan", label: "Rusak Ringan" },
];

const formPinjam = reactive({
  kodeKaryawan: "",
  divisi: "",
  tglPinjam: "",
  estimasiKembali: "",
  keperluan: "",
});

const opsiDivisiCombobox = computed(() => {
  const unik = [
    ...new Set(daftarKaryawan.value.map((k) => k.divisi).filter(Boolean)),
  ];
  return unik.map((div) => ({
    value: div,
    label: div,
  }));
});

const opsiKaryawanCombobox = computed(() => {
  const sumber = formPinjam.divisi
    ? daftarKaryawan.value.filter((k) => k.divisi === formPinjam.divisi)
    : daftarKaryawan.value;

  return sumber.map((k) => {
    const kuota = peminjamanStore.cekKuotaKaryawan(k.kode, k.nama);
    return {
      value: k.kode,
      label: `${k.nama} (${k.kode})`,
      sublabel: `${k.divisi} • ${kuota.jumlahAktif}/${kuota.batas} aktif`,
    };
  });
});

const karyawanTerpilih = computed(
  () =>
    daftarKaryawan.value.find((k) => k.kode === formPinjam.kodeKaryawan) ||
    null,
);

const kuotaPeminjamTerpilih = computed(() => {
  if (!karyawanTerpilih.value) return null;
  return peminjamanStore.cekKuotaKaryawan(
    karyawanTerpilih.value.kode,
    karyawanTerpilih.value.nama,
  );
});

const formPinjamLengkap = computed(() =>
  Boolean(
    karyawanTerpilih.value &&
    String(formPinjam.divisi || "").trim() &&
    formPinjam.tglPinjam &&
    formPinjam.estimasiKembali &&
    formPinjam.keperluan.trim(),
  ),
);

watch(
  () => formPinjam.kodeKaryawan,
  (kodeBaru) => {
    if (!kodeBaru) return;
    const cocok = daftarKaryawan.value.find((k) => k.kode === kodeBaru);
    if (cocok && formPinjam.divisi !== cocok.divisi) {
      formPinjam.divisi = cocok.divisi;
    }
  },
);

watch(
  () => formPinjam.divisi,
  (divisiBaru) => {
    if (!divisiBaru || !formPinjam.kodeKaryawan) return;
    const cocok = daftarKaryawan.value.find(
      (k) => k.kode === formPinjam.kodeKaryawan,
    );
    if (cocok && cocok.divisi !== divisiBaru) {
      formPinjam.kodeKaryawan = "";
    }
  },
);

// 5. Aksi Modal Peminjaman
function bukaModalPinjam() {
  errorModal.value = "";
  pesanSukses.value = "";
  sedangMemprosesModal.value = false;
  Object.assign(formPinjam, {
    kodeKaryawan: "",
    divisi: "",
    tglPinjam: ambilTanggalHariIniLokal(),
    estimasiKembali: "",
    keperluan: "",
  });
  modalPinjamTerbuka.value = true;
}

async function simpanPeminjaman() {
  if (sedangMemprosesModal.value) return;
  errorModal.value = "";
  if (!aset.value || !karyawanTerpilih.value) {
    errorModal.value = "Silakan pilih karyawan peminjam terlebih dahulu.";
    return;
  }
  if (!String(formPinjam.divisi || "").trim()) {
    errorModal.value = "Divisi / Departemen wajib diisi.";
    return;
  }
  if (!formPinjam.estimasiKembali) {
    errorModal.value = "Tanggal estimasi kembali wajib diisi.";
    return;
  }
  if (formPinjam.estimasiKembali < formPinjam.tglPinjam) {
    errorModal.value =
      "Tanggal estimasi kembali tidak boleh lebih awal dari tanggal pinjam.";
    return;
  }
  if (!formPinjam.keperluan.trim()) {
    errorModal.value = "Keperluan pinjam wajib diisi.";
    return;
  }

  sedangMemprosesModal.value = true;
  try {
    await jedaSingkat(350);
    const hasil = peminjamanStore.catatPeminjaman({
      kodeAset: aset.value.id,
      kodePeminjam: karyawanTerpilih.value.kode,
      namaPeminjam: karyawanTerpilih.value.nama,
      divisi: karyawanTerpilih.value.divisi,
      tglPinjam: formPinjam.tglPinjam,
      estimasiKembali: formPinjam.estimasiKembali,
      keperluan: formPinjam.keperluan.trim(),
    });

    if (!hasil.sukses) {
      errorModal.value = hasil.pesan;
      return;
    }

    modalPinjamTerbuka.value = false;
    pesanSukses.value = `Aset ${aset.value.nama} berhasil dipinjamkan kepada ${karyawanTerpilih.value.nama}.`;
  } finally {
    sedangMemprosesModal.value = false;
  }
}

// 6. Aksi Modal Pengembalian
const formKembali = reactive({
  kondisi: "Baik",
  catatan: "",
});

function bukaModalKembali() {
  if (!aset.value || !transaksiAktif.value) return;
  pesanSukses.value = "";
  sedangMemprosesModal.value = false;
  formKembali.kondisi = aset.value.kondisi || "Baik";
  formKembali.catatan = "";
  modalKembaliTerbuka.value = true;
}

async function simpanPengembalian() {
  if (!aset.value || !transaksiAktif.value || sedangMemprosesModal.value)
    return;
  sedangMemprosesModal.value = true;
  try {
    await jedaSingkat(350);
    const hasil = peminjamanStore.kembalikanAset(
      transaksiAktif.value.id,
      formKembali.catatan.trim(),
      formKembali.kondisi,
    );

    if (hasil.sukses) {
      modalKembaliTerbuka.value = false;
      pesanSukses.value =
        hasil.statusAset === "Perbaikan"
          ? `Aset ${aset.value.nama} dikembalikan dengan kondisi Rusak Berat dan otomatis masuk status Maintenance.`
          : `Aset ${aset.value.nama} telah ditandai Dikembalikan dan kini berstatus Tersedia.`;
    }
  } finally {
    sedangMemprosesModal.value = false;
  }
}

// 7. Aksi Modal Perbaiki, Perpanjang Durasi, & Selesai Perbaikan
const formPerbaikan = reactive({
  kondisiAwal: "Rusak Ringan",
  estimasiSelesai: "",
  keluhan: "",
});

const formPerpanjangPerbaikan = reactive({
  estimasiBaru: "",
  catatan: "",
});

const formSelesaiPerbaikan = reactive({
  kondisiAkhir: 'Baik',
  catatan: ''
})

// Tolak otomatis jika picker iOS/browser memilih tanggal sebelum hari ini / tanggal pinjam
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

watch(
  () => formPerbaikan.estimasiSelesai,
  (nilaiBaru) => {
    if (!nilaiBaru) return
    if (nilaiBaru < ambilTanggalHariIniLokal()) {
      formPerbaikan.estimasiSelesai = ''
      errorModal.value = 'Tanggal estimasi selesai tidak boleh lebih awal dari hari ini.'
    } else if (
      errorModal.value === 'Tanggal estimasi selesai tidak boleh lebih awal dari hari ini.'
    ) {
      errorModal.value = ''
    }
  }
)

watch(
  () => formPerpanjangPerbaikan.estimasiBaru,
  (nilaiBaru) => {
    if (!nilaiBaru) return
    if (nilaiBaru < ambilTanggalHariIniLokal()) {
      formPerpanjangPerbaikan.estimasiBaru = ''
      errorModal.value = 'Tanggal estimasi selesai baru tidak boleh lebih awal dari hari ini.'
    } else if (
      errorModal.value === 'Tanggal estimasi selesai baru tidak boleh lebih awal dari hari ini.'
    ) {
      errorModal.value = ''
    }
  }
)

const tingkatKerusakanTerkunci = computed(
  () =>
    menungguJadwalPerbaikan.value ||
    aset.value?.kondisi === "Rusak Ringan" ||
    aset.value?.kondisi === "Rusak Berat",
);

function bukaModalMulaiPerbaikan() {
  if (!aset.value || !bisaDiperbaiki.value) return;
  errorModal.value = "";
  pesanSukses.value = "";
  sedangMemprosesModal.value = false;
  formPerbaikan.kondisiAwal =
    aset.value.kondisi === "Rusak Berat" ? "Rusak Berat" : "Rusak Ringan";
  formPerbaikan.estimasiSelesai = "";
  formPerbaikan.keluhan = "";
  modalMulaiPerbaikanTerbuka.value = true;
}

async function simpanMulaiPerbaikan() {
  if (!aset.value || sedangMemprosesModal.value) return;
  errorModal.value = "";
  if (!formPerbaikan.keluhan.trim()) {
    errorModal.value =
      "Tuliskan rincian perbaikan atau diagnosa kerusakan aset.";
    return;
  }
  if (
    formPerbaikan.estimasiSelesai &&
    formPerbaikan.estimasiSelesai < ambilTanggalHariIniLokal()
  ) {
    errorModal.value =
      "Tanggal estimasi selesai tidak boleh lebih awal dari hari ini.";
    return;
  }

  sedangMemprosesModal.value = true;
  try {
    await jedaSingkat(350);
    if (
      !tingkatKerusakanTerkunci.value &&
      aset.value.kondisi !== formPerbaikan.kondisiAwal
    ) {
      await asetStore.ubahAset(aset.value.id, {
        ...aset.value,
        kondisi: formPerbaikan.kondisiAwal,
      });
    }

    const hasil = peminjamanStore.mulaiPerbaikanAset({
      kodeAset: aset.value.id,
      estimasiSelesai: formPerbaikan.estimasiSelesai,
      catatan: formPerbaikan.keluhan.trim(),
    });

    if (!hasil.sukses) {
      errorModal.value = hasil.pesan;
      return;
    }

    modalMulaiPerbaikanTerbuka.value = false;
    pesanSukses.value = `Aset ${aset.value.nama} telah dijadwalkan perbaikan oleh Admin Aset.`;
  } finally {
    sedangMemprosesModal.value = false;
  }
}

function bukaModalPerpanjangPerbaikan() {
  if (!aset.value || !maintenanceAktif.value) return;
  errorModal.value = "";
  pesanSukses.value = "";
  sedangMemprosesModal.value = false;
  formPerpanjangPerbaikan.estimasiBaru = "";
  formPerpanjangPerbaikan.catatan = "";
  modalPerpanjangPerbaikanTerbuka.value = true;
}

async function simpanPerpanjangPerbaikan() {
  if (!aset.value || sedangMemprosesModal.value) return;
  errorModal.value = "";

  if (!formPerpanjangPerbaikan.estimasiBaru) {
    errorModal.value = "Tanggal estimasi selesai baru wajib diisi.";
    return;
  }
  if (formPerpanjangPerbaikan.estimasiBaru < ambilTanggalHariIniLokal()) {
    errorModal.value =
      "Tanggal estimasi selesai baru tidak boleh lebih awal dari hari ini.";
    return;
  }
  if (!formPerpanjangPerbaikan.catatan.trim()) {
    errorModal.value = "Tuliskan alasan perpanjangan durasi perbaikan.";
    return;
  }

  sedangMemprosesModal.value = true;
  try {
    await jedaSingkat(350);
    const hasil = peminjamanStore.perpanjangPerbaikanAset({
      kodeAset: aset.value.id,
      estimasiBaru: formPerpanjangPerbaikan.estimasiBaru,
      catatan: formPerpanjangPerbaikan.catatan.trim(),
    });

    if (!hasil.sukses) {
      errorModal.value = hasil.pesan;
      return;
    }

    modalPerpanjangPerbaikanTerbuka.value = false;
    pesanSukses.value = `Estimasi selesai perbaikan ${aset.value.nama} berhasil diperpanjang hingga ${formatTanggal(hasil.estimasiBaru)}.`;
  } finally {
    sedangMemprosesModal.value = false;
  }
}

function bukaModalSelesaiPerbaikan() {
  if (!aset.value) return;
  pesanSukses.value = "";
  sedangMemprosesModal.value = false;
  formSelesaiPerbaikan.kondisiAkhir = "Baik";
  formSelesaiPerbaikan.catatan = "";
  modalSelesaiPerbaikanTerbuka.value = true;
}

async function simpanSelesaiPerbaikan() {
  if (!aset.value || sedangMemprosesModal.value) return;
  const catatanBersih = formSelesaiPerbaikan.catatan.trim();

  sedangMemprosesModal.value = true;
  try {
    await jedaSingkat(350);
    const hasil = peminjamanStore.selesaiPerbaikanAset(
      aset.value.id,
      catatanBersih,
      formSelesaiPerbaikan.kondisiAkhir,
    );

    if (hasil.sukses) {
      modalSelesaiPerbaikanTerbuka.value = false;
      pesanSukses.value = `Perbaikan ${aset.value.nama} selesai. Aset kini berstatus Tersedia.`;
    }
  } finally {
    sedangMemprosesModal.value = false;
  }
}
</script>

<style scoped>
.header-left-group {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.title-badge-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.header-actions-group,
.banner-actions-group {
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

.skeleton-header-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.skeleton-header-title {
  width: 210px;
  height: 22px;
}

.skeleton-header-sub {
  width: 165px;
  height: 14px;
}

.skeleton-section-heading {
  width: 220px;
  height: 16px;
  margin-bottom: 14px;
}

.skeleton-spec-label {
  width: 95px;
  height: 11px;
}

.skeleton-spec-value {
  width: 150px;
  height: 15px;
}

.skeleton-spec-full {
  width: 75%;
  max-width: 420px;
  height: 15px;
}

.skeleton-col-stack {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.skeleton-td-title {
  width: 125px;
  height: 14px;
}

.skeleton-td-sub {
  width: 85px;
  height: 11px;
}

.skeleton-td-note {
  width: 190px;
  height: 24px;
}

.skeleton-td-date {
  width: 110px;
  height: 14px;
}

.skeleton-td-pill {
  width: 98px;
  height: 22px;
  border-radius: 999px;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.status-pill--blue {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.active-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}

.active-banner--info {
  background-color: #eff6ff;
  border-color: #bfdbfe;
  color: #1e40af;
}

.active-banner--warn {
  background-color: #fffbeb;
  border-color: #fde68a;
  color: #92400e;
}

.active-banner--danger {
  background-color: #fef2f2;
  border-color: #fecaca;
  color: #991b1b;
}

.active-banner-title {
  font-size: 0.9rem;
  font-weight: 700;
}

.active-banner-sub {
  font-size: 0.8rem;
  margin-top: 2px;
}

.detail-spec-card {
  padding: 18px 20px;
}

.section-heading {
  font-size: 0.96rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 14px 0;
}

.spec-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px 18px;
}

.spec-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.spec-item--full {
  grid-column: 1 / -1;
}

.spec-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.spec-value {
  font-size: 0.88rem;
  font-weight: 600;
  color: #0f172a;
}

.qr-modal-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.qr-modal-hint {
  font-size: 0.76rem;
  color: #64748b;
}

.card-header-bar {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
}

.ringkasan-pinjam-box {
  padding: 12px 14px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.84rem;
  color: #334155;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.riwayat-note-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.riwayat-note {
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 0.74rem;
  line-height: 1.4;
}

.riwayat-note--pinjam {
  background-color: #f8fafc;
  color: #475569;
  border: 1px solid #e2e8f0;
}

.riwayat-note--info {
  background-color: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
}

.riwayat-note--kembali {
  background-color: #f0fdf4;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.riwayat-note--warning {
  background-color: #fff7ed;
  color: #c2410c;
  border: 1px solid #fed7aa;
}

.riwayat-note--danger {
  background-color: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.estimasi-table-badge {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 600;
  color: #b45309;
  background-color: #fffbeb;
  border: 1px solid #fde68a;
  padding: 2px 7px;
  border-radius: 6px;
}

.estimasi-table-badge--info {
  color: #1d4ed8;
  background-color: #eff6ff;
  border-color: #bfdbfe;
}

.estimasi-table-badge--late {
  color: #b91c1c;
  background-color: #fef2f2;
  border-color: #fecaca;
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

@media (max-width: 640px) {
  .skeleton-header-title {
    width: 165px;
  }

  .skeleton-header-sub {
    width: 135px;
  }

  .skeleton-td-note {
    width: 140px;
  }
}
</style>