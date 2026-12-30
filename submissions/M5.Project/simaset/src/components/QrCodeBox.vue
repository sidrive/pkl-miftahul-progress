<template>
  <div class="qr-box-card">
    <div class="qr-preview-frame">
      <img
        v-if="qrDataUrl"
        :src="qrDataUrl"
        :alt="`QR Code ${kode}`"
        class="qr-preview-img"
      />
      <div v-else class="qr-loading-box">Memuat QR...</div>
    </div>

    <div class="qr-info-block">
      <span class="qr-badge-label">{{ labelJenis }}</span>
      <div class="qr-kode-text">{{ kode }}</div>
      <div v-if="nama" class="qr-nama-text">{{ nama }}</div>
      <div v-if="keterangan" class="qr-ket-text">{{ keterangan }}</div>

      <div class="qr-actions">
        <DsButton
          type="button"
          variant="primary"
          size="small"
          :disabled="!qrDataUrl || sedangUnduh"
          @click="unduhLabelPng"
        >
          {{ sedangUnduh ? 'Menyiapkan...' : 'Unduh QR (PNG)' }}
        </DsButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import QRCode from 'qrcode'
import DsButton from './Ds/DsButton.vue'

const props = defineProps({
  kode: {
    type: String,
    required: true
  },
  nama: {
    type: String,
    default: ''
  },
  keterangan: {
    type: String,
    default: ''
  },
  labelJenis: {
    type: String,
    default: 'QR Identitas Permanen'
  },
  isiQr: {
    type: String,
    default: ''
  }
})

const qrDataUrl = ref('')
const sedangUnduh = ref(false)

// Jika isiQr dikirim (detail lengkap untuk scan kamera HP), gunakan itu; jika tidak, pakai kode
const payloadQr = computed(() => {
  const teksDetail = String(props.isiQr || '').trim()
  if (teksDetail) return teksDetail
  return String(props.kode || '').trim()
})

async function buatQrPreview() {
  const konten = payloadQr.value
  if (!konten) {
    qrDataUrl.value = ''
    return
  }

  try {
    qrDataUrl.value = await QRCode.toDataURL(konten, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    })
  } catch (err) {
    console.error('Gagal membuat QR Code:', err)
    qrDataUrl.value = ''
  }
}

watch(payloadQr, buatQrPreview, { immediate: true })

// Memotong teks panjang di canvas agar rapi saat diunduh sebagai stiker PNG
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

// Menggabungkan QR Code + label kode & nama ke dalam 1 gambar PNG siap cetak
async function unduhLabelPng() {
  const isiKode = String(props.kode || '').trim()
  const konten = payloadQr.value
  if (!isiKode || !konten || sedangUnduh.value) return

  sedangUnduh.value = true
  try {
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
    if (!ctx) return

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
    if (props.nama) {
      ctx.fillStyle = '#1e293b'
      ctx.font = 'bold 19px sans-serif'
      ctx.fillText(potongTeksCanvas(ctx, props.nama, 380), lebarCanvas / 2, 458)
    }

    // Keterangan tambahan (Kategori/Lokasi atau Divisi)
    if (props.keterangan) {
      ctx.fillStyle = '#64748b'
      ctx.font = '15px sans-serif'
      ctx.fillText(potongTeksCanvas(ctx, props.keterangan, 380), lebarCanvas / 2, 488)
    }

    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = `QR-${isiKode}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } finally {
    sedangUnduh.value = false
  }
}
</script>

<style scoped>
.qr-box-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background-color: #f8fafc;
}

.qr-preview-frame {
  width: 156px;
  height: 156px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.qr-preview-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.qr-loading-box {
  font-size: 0.75rem;
  color: #64748b;
  text-align: center;
}

.qr-info-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.qr-badge-label {
  display: inline-block;
  width: fit-content;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  margin-bottom: 2px;
}

.qr-kode-text {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 1.05rem;
  font-weight: 700;
  color: #0f172a;
}

.qr-nama-text {
  font-size: 0.88rem;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.35;
}

.qr-ket-text {
  font-size: 0.76rem;
  color: #64748b;
  line-height: 1.35;
}

.qr-actions {
  margin-top: 8px;
}

@media (max-width: 480px) {
  .qr-box-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 16px 14px;
    gap: 12px;
  }

  .qr-preview-frame {
    width: 176px;
    height: 176px;
  }

  .qr-info-block {
    align-items: center;
    width: 100%;
  }

  .qr-badge-label {
    margin-left: auto;
    margin-right: auto;
  }

  .qr-actions {
    width: 100%;
    display: flex;
    justify-content: center;
  }
}
</style>