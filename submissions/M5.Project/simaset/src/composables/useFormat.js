export function useFormat() {
  // Format tanggal YYYY-MM-DD menjadi tampilan Indonesia (contoh: 21 Des 2026)
  function formatTanggal(tgl) {
    if (!tgl || tgl === '-') return '-'
    const [bagianTanggal] = String(tgl).trim().split(' ')
    const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
    const bagian = bagianTanggal.split('-')
    if (bagian.length !== 3) return tgl
    const namaBulan = bulan[parseInt(bagian[1], 10) - 1] || bagian[1]
    return `${parseInt(bagian[2], 10)} ${namaBulan} ${bagian[0]}`
  }

  // Ambil jam lokal sekarang format HH:mm (contoh: 09:15)
  function ambilJamSekarang() {
    const sekarang = new Date()
    const jam = String(sekarang.getHours()).padStart(2, '0')
    const menit = String(sekarang.getMinutes()).padStart(2, '0')
    return `${jam}:${menit}`
  }

  // Format tanggal + jam WIB (contoh: 21 Des 2026, 09:15 WIB)
  function formatTanggalWaktu(tgl, jam = '') {
    if (!tgl || tgl === '-') return '-'
    const bagian = String(tgl).trim().split(' ')
    const tglFormatted = formatTanggal(bagian[0])
    const waktu = jam || bagian[1] || ''
    return waktu ? `${tglFormatted}, ${waktu} WIB` : tglFormatted
  }

  // Warna badge pill berdasarkan status aset atau status peminjaman
  function warnaStatus(status) {
    if (status === 'Tersedia' || status === 'Dikembalikan' || status === 'Selesai') {
      return 'status-pill--green'
    }
    if (status === 'Dipinjam' || status === 'Dipinjamkan') {
      return 'status-pill--yellow'
    }
    return 'status-pill--red'
  }

  // Label teks status yang ramah dibaca pengguna
  function labelStatus(status) {
    return status === 'Perbaikan' ? 'Maintenance' : status
  }

  return {
    formatTanggal,
    ambilJamSekarang,
    formatTanggalWaktu,
    warnaStatus,
    labelStatus
  }
}