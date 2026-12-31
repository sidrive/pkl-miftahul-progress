import QRCode from 'qrcode'
import JSZip from 'jszip'
import { jsPDF } from 'jspdf'

// 1. Konfigurasi ukuran grid cetak label QR pada kertas A4 (210mm x 297mm)
export const OPSI_UKURAN_PDF = [
  {
    value: 'standar',
    label: 'Standar — 3×4 (12 / hal • QR ~4,1 cm)',
    kolom: 3,
    baris: 4,
    jarakX: 6,
    jarakY: 6
  },
  {
    value: 'sedang',
    label: 'Sedang — 4×5 (20 / hal • QR ~3,0 cm)',
    kolom: 4,
    baris: 5,
    jarakX: 5,
    jarakY: 5
  },
  {
    value: 'kecil',
    label: 'Kecil — 5×6 (30 / hal • QR ~2,5 cm)',
    kolom: 5,
    baris: 6,
    jarakX: 4,
    jarakY: 4
  }
]

// 2. Helper format tanggal & jam lokal (YYYY-MM-DD_HH-MM-SS) agar nama file selalu unik
function ambilWaktuFileLokal() {
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const tanggal = String(sekarang.getDate()).padStart(2, '0')
  const jam = String(sekarang.getHours()).padStart(2, '0')
  const menit = String(sekarang.getMinutes()).padStart(2, '0')
  const detik = String(sekarang.getSeconds()).padStart(2, '0')
  return `${tahun}-${bulan}-${tanggal}_${jam}-${menit}-${detik}`
}

// Sisipkan tanggal & jam sebelum ekstensi (.zip / .pdf)
function sisipkanWaktuNamaFile(namaFile) {
  const bersih = String(namaFile || 'QR-SIMASET').trim()
  const stempelWaktu = ambilWaktuFileLokal()
  const cocokEkstensi = bersih.match(/^(.*?)(\.[a-z0-9]+)$/i)

  if (cocokEkstensi) {
    return `${cocokEkstensi[1]}-${stempelWaktu}${cocokEkstensi[2]}`
  }
  return `${bersih}-${stempelWaktu}`
}

// 3. Membersihkan karakter aneh agar nama file di dalam ZIP aman di Windows, macOS, & HP
function bersihkanNamaFile(teks) {
  return String(teks || '')
    .trim()
    .replace(/[^a-zA-Z0-9-_ ]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 40)
}

// 4. Memotong teks panjang di canvas agar tidak keluar dari bingkai stiker
function potongTeksCanvas(ctx, teks, maxLebar) {
  const bersih = String(teks || '').trim()
  if (!bersih) return ''
  if (ctx.measureText(bersih).width <= maxLebar) return bersih

  let hasil = bersih
  while (hasil.length > 0 && ctx.measureText(`${hasil}...`).width > maxLebar) {
    hasil = hasil.slice(0, -1)
  }
  return `${hasil}...`
}

// 5. Menghasilkan gambar stiker QR (Data URL PNG 440x540) persis seperti QrCodeBox.vue
export async function buatStikerQrDataUrl(item) {
  const isiKode = String(item?.kode || '').trim()
  const konten = String(item?.isiQr || isiKode).trim()
  if (!isiKode || !konten) return ''

  const qrHighRes = await QRCode.toDataURL(konten, {
    width: 400,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#0f172a',
      light: '#ffffff'
    }
  })

  const img = new Image()
  img.src = qrHighRes
  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = reject
  })

  const lebarCanvas = 440
  const tinggiCanvas = 540
  const canvas = document.createElement('canvas')
  canvas.width = lebarCanvas
  canvas.height = tinggiCanvas

  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  // Latar putih & bingkai stiker
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, lebarCanvas, tinggiCanvas)

  ctx.strokeStyle = '#cbd5e1'
  ctx.lineWidth = 4
  ctx.strokeRect(12, 12, lebarCanvas - 24, tinggiCanvas - 24)

  // Header kecil SIMASET
  ctx.fillStyle = '#64748b'
  ctx.font = 'bold 16px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('SIMASET • IDENTITAS QR', lebarCanvas / 2, 46)

  // Gambar QR di tengah
  const ukuranQr = 320
  const posX = (lebarCanvas - ukuranQr) / 2
  ctx.drawImage(img, posX, 64, ukuranQr, ukuranQr)

  // Kode Permanen (AST-xxx / KRY-xxx)
  ctx.fillStyle = '#0f172a'
  ctx.font = 'bold 30px monospace'
  ctx.fillText(isiKode, lebarCanvas / 2, 424)

  // Nama Aset / Karyawan
  if (item?.nama) {
    ctx.fillStyle = '#1e293b'
    ctx.font = 'bold 19px sans-serif'
    ctx.fillText(potongTeksCanvas(ctx, item.nama, 380), lebarCanvas / 2, 458)
  }

  // Keterangan tambahan (Kategori/Lokasi atau Divisi)
  if (item?.keterangan) {
    ctx.fillStyle = '#64748b'
    ctx.font = '15px sans-serif'
    ctx.fillText(potongTeksCanvas(ctx, item.keterangan, 380), lebarCanvas / 2, 488)
  }

  return canvas.toDataURL('image/png')
}

function picuUnduhanBlob(blob, namaFile) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = namaFile
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// 6. Opsi 1: Unduh banyak stiker QR dalam 1 file ZIP berisi file PNG terpisah + progres
export async function unduhQrSebagaiZip(
  daftarItem,
  namaZip = 'QR-SIMASET.zip',
  onProgress = null
) {
  if (!Array.isArray(daftarItem) || daftarItem.length === 0) return

  const zip = new JSZip()
  const total = daftarItem.length

  for (let i = 0; i < total; i++) {
    if (typeof onProgress === 'function') {
      onProgress(i + 1, total)
    }

    const item = daftarItem[i]
    const dataUrl = await buatStikerQrDataUrl(item)
    if (!dataUrl) continue

    const base64Png = dataUrl.split(',')[1]
    const kodeAman = bersihkanNamaFile(item.kode) || 'QR'
    const namaAman = bersihkanNamaFile(item.nama)
    const namaFilePng = namaAman ? `QR-${kodeAman}-${namaAman}.png` : `QR-${kodeAman}.png`

    zip.file(namaFilePng, base64Png, { base64: true })
  }

  const namaFileFinal = sisipkanWaktuNamaFile(namaZip)
  const blobZip = await zip.generateAsync({ type: 'blob' })
  picuUnduhanBlob(blobZip, namaFileFinal)
  return namaFileFinal
}

// 7. Opsi 2: Unduh banyak stiker QR dalam 1 file PDF siap cetak sesuai pilihan ukuran grid A4
export async function unduhQrSebagaiPdf(
  daftarItem,
  judulDokumen = 'Label QR Code SIMASET',
  namaPdf = 'QR-SIMASET.pdf',
  onProgress = null,
  ukuranId = 'standar'
) {
  if (!Array.isArray(daftarItem) || daftarItem.length === 0) return

  const preset =
    OPSI_UKURAN_PDF.find((opsi) => opsi.value === ukuranId) || OPSI_UKURAN_PDF[0]

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  // Hitung dimensi kartu agar muat rapi di area cetak A4 (210mm x 297mm) tanpa terpotong bawahnya
  const marginKiri = 14
  const marginAtas = 22
  const marginBawah = 12
  const { kolom, baris, jarakX, jarakY } = preset
  const perHalaman = kolom * baris

  const lebarArea = 210 - marginKiri * 2
  const tinggiArea = 297 - marginAtas - marginBawah
  const rasioKartu = 540 / 440

  let lebarKartu = (lebarArea - jarakX * (kolom - 1)) / kolom
  let tinggiKartu = lebarKartu * rasioKartu

  // Jaga agar total tinggi baris selalu aman di dalam batas bawah kertas A4
  const tinggiMaksPerKartu = (tinggiArea - jarakY * (baris - 1)) / baris
  if (tinggiKartu > tinggiMaksPerKartu) {
    tinggiKartu = tinggiMaksPerKartu
    lebarKartu = tinggiKartu / rasioKartu
  }

  // Pusatkan posisi grid secara horizontal di kertas A4
  const totalLebarGrid = kolom * lebarKartu + (kolom - 1) * jarakX
  const offsetX = (210 - totalLebarGrid) / 2
  const total = daftarItem.length

  const gambarHeaderHalaman = (nomorHalaman, totalHalaman) => {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(15, 23, 42)
    doc.text(judulDokumen, marginKiri, 13)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    doc.setTextColor(100, 116, 139)
    doc.text(
      `Total: ${total} label • Grid ${kolom}×${baris} • Hal ${nomorHalaman}/${totalHalaman}`,
      210 - marginKiri,
      13,
      { align: 'right' }
    )
  }

  const totalHalaman = Math.ceil(total / perHalaman)
  gambarHeaderHalaman(1, totalHalaman)

  for (let i = 0; i < total; i++) {
    if (typeof onProgress === 'function') {
      onProgress(i + 1, total)
    }

    if (i > 0 && i % perHalaman === 0) {
      doc.addPage()
      gambarHeaderHalaman(Math.floor(i / perHalaman) + 1, totalHalaman)
    }

    const dataUrl = await buatStikerQrDataUrl(daftarItem[i])
    if (!dataUrl) continue

    const posisiDiHalaman = i % perHalaman
    const idxKolom = posisiDiHalaman % kolom
    const idxBaris = Math.floor(posisiDiHalaman / kolom)

    const x = offsetX + idxKolom * (lebarKartu + jarakX)
    const y = marginAtas + idxBaris * (tinggiKartu + jarakY)

    doc.addImage(dataUrl, 'PNG', x, y, lebarKartu, tinggiKartu)
  }

  const namaFileFinal = sisipkanWaktuNamaFile(namaPdf)
  doc.save(namaFileFinal)
  return namaFileFinal
}