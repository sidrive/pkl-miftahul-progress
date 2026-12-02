<template>
  <div class="app-layout">
    <!-- Sidebar Kiri -->
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-logo">S</div>
        <div class="brand-text">
          <h2 class="brand-title">SIMASET</h2>
          <span class="brand-subtitle">Sistem Manajemen Informasi Aset</span>
        </div>
      </div>

      <div class="menu-label">MENU UTAMA</div>
      <nav class="sidebar-nav">
        <router-link to="/" class="nav-item" exact-active-class="active">
          Dashboard
        </router-link>
        <router-link
          to="/aset"
          class="nav-item"
          :class="{ active: route.path.startsWith('/aset') }"
        >
          Daftar Aset
        </router-link>
        <router-link to="/riwayat" class="nav-item" active-class="active">
          Riwayat Peminjaman
        </router-link>
        <!-- Menu Data Karyawan khusus untuk Superadmin (RBAC) -->
        <router-link
          v-if="userLogin.role === 'superadmin'"
          to="/karyawan"
          class="nav-item"
          active-class="active"
        >
          Data Karyawan
        </router-link>
      </nav>

      <!-- Profil User & Tombol Logout di Bawah Sidebar -->
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="user-avatar">{{ inisialUser }}</div>
          <div class="user-info">
            <div class="user-name">{{ userLogin.nama }}</div>
            <div class="user-email">{{ userLogin.email }}</div>
          </div>
          <DsButton variant="danger" size="small" @click="handleLogout">
            Keluar
          </DsButton>
        </div>
      </div>
    </aside>

    <!-- Area Kanan: Topbar + Konten Halaman -->
    <div class="main-wrapper">
      <header class="topbar">
        <div class="topbar-left">
          <span class="breadcrumb">SIMASET / {{ breadcrumbHalaman }}</span>
          <h1 class="page-title topbar-heading">{{ namaHalaman }}</h1>
        </div>

        <div class="topbar-right">
          <div class="topbar-profile">
            <div class="profile-avatar">{{ inisialUser }}</div>
            <div class="profile-info">
              <span class="font-semibold" style="font-size:0.85rem; color:#0f172a;">
                {{ userLogin.nama }}
              </span>
              <span style="font-size:0.72rem; color:#64748b;">
                {{ userLogin.jabatan }}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DsButton from '../components/Ds/DsButton.vue'

// Inisialisasi route aktif (untuk judul & breadcrumb halaman) dan router (untuk redirect logout)
const route = useRoute()
const router = useRouter()

// Ambil data akun yang sedang login dari sessionStorage secara reaktif
const userLogin = computed(() => {
  const data = sessionStorage.getItem('simaset_user')
  return data
    ? JSON.parse(data)
    : {
        nama: 'Tamu',
        email: '-',
        role: 'staff',
        jabatan: 'Staff'
      }
})

// Ambil huruf depan nama user sebagai inisial lingkaran avatar
const inisialUser = computed(() => {
  return userLogin.value.nama ? userLogin.value.nama.charAt(0).toUpperCase() : 'U'
})

// Petakan nama route aktif menjadi judul utama yang tampil di Topbar
const namaHalaman = computed(() => {
  const mapJudul = {
    dashboard: 'Dashboard',
    'daftar-aset': 'Daftar Aset',
    'detail-aset': 'Detail Aset',
    'tambah-aset': 'Tambah Aset',
    'edit-aset': 'Edit Aset',
    riwayat: 'Riwayat Peminjaman',
    karyawan: 'Data Karyawan'
  }
  return mapJudul[route.name] || 'Portal Utama'
})

// Petakan jalur breadcrumb di atas judul Topbar (khusus sub-halaman aset menampilkan induknya)
const breadcrumbHalaman = computed(() => {
  const mapBreadcrumb = {
    dashboard: 'Dashboard',
    'daftar-aset': 'Daftar Aset',
    'detail-aset': 'Daftar Aset / Detail Aset',
    'tambah-aset': 'Daftar Aset / Tambah Aset',
    'edit-aset': 'Daftar Aset / Edit Aset',
    riwayat: 'Riwayat Peminjaman',
    karyawan: 'Data Karyawan'
  }
  return mapBreadcrumb[route.name] || namaHalaman.value
})

// Hapus sesi user dari sessionStorage dan arahkan kembali ke halaman login
function handleLogout() {
  sessionStorage.removeItem('simaset_user')
  router.push('/login')
}
</script>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  color: #0f172a;
  text-align: left;
}

/* Sidebar */
.sidebar {
  width: 250px;
  height: 100vh;
  position: sticky;
  top: 0;
  background-color: #0f172a;
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
  flex-shrink: 0;
  box-sizing: border-box;
  overflow-y: auto;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 20px;
  border-bottom: 1px solid #1e293b;
}

.brand-logo {
  width: 36px;
  height: 36px;
  background-color: #2563eb;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  color: #ffffff;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #ffffff;
}

.brand-subtitle {
  font-size: 0.72rem;
  color: #94a3b8;
}

.menu-label {
  font-size: 0.7rem;
  font-weight: 700;
  color: #64748b;
  letter-spacing: 0.8px;
  margin: 20px 0 8px 12px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.nav-item {
  display: block;
  padding: 10px 14px;
  border-radius: 8px;
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.nav-item:hover {
  background-color: #1e293b;
  color: #ffffff;
}

.nav-item.active {
  background-color: #1e3a8a;
  color: #ffffff;
  font-weight: 600;
}

.sidebar-footer {
  padding-top: 16px;
  border-top: 1px solid #1e293b;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #1e293b;
  padding: 10px;
  border-radius: 8px;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  color: #ffffff;
  flex-shrink: 0;
}

.user-info {
  flex: 1;
  overflow: hidden;
}

.user-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-email {
  font-size: 0.72rem;
  color: #94a3b8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Main Area */
.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.topbar {
  min-height: 68px;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  padding: 10px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
}

.topbar-left {
  display: flex;
  flex-direction: column;
}

.breadcrumb {
  font-size: 0.72rem;
  color: #64748b;
  font-weight: 600;
  letter-spacing: 0.4px;
}

.topbar-heading {
  font-size: 1.15rem;
}

.topbar-profile {
  display: flex;
  align-items: center;
  gap: 10px;
}

.profile-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: #334155;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.profile-info {
  display: flex;
  flex-direction: column;
}

.content {
  padding: 24px 28px;
  flex: 1;
  color: #0f172a;
}

/* Responsif untuk layar HP (~375px - 768px) */
@media (max-width: 768px) {
  .app-layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    height: auto;
    position: static;
    padding: 14px 16px;
  }

  .sidebar-nav {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .sidebar-footer {
    margin-top: 12px;
    padding-top: 12px;
  }

  .topbar {
    padding: 12px 16px;
    flex-wrap: wrap;
  }

  .topbar-heading {
    font-size: 1rem;
  }

  .content {
    padding: 16px;
  }
}
</style>