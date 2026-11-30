import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginView.vue"),
    meta: { tanpaLayout: true, publik: true }, // layar penuh tanpa sidebar & boleh diakses sebelum login
  },
  {
    path: "/",
    name: "dashboard",
    component: () => import("../views/DashboardView.vue"),
  },
  {
    path: "/aset",
    name: "daftar-aset",
    component: () => import("../views/DaftarAsetView.vue"),
  },
  {
    path: "/aset/tambah",
    name: "tambah-aset",
    component: () => import("../views/FormAsetView.vue"),
    meta: { roles: ["superadmin", "admin"] }, // bisa diakses Superadmin & Admin
  },
  {
    path: "/aset/:id",
    name: "detail-aset",
    component: () => import("../views/DetailAsetView.vue"),
  },
  {
    path: "/riwayat",
    name: "riwayat",
    component: () => import("../views/RiwayatPeminjamanView.vue"),
  },
  {
    path: "/karyawan",
    name: "karyawan",
    component: () => import("../views/DataKaryawanView.vue"),
    meta: { roles: ["superadmin"] }, // khusus Superadmin
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// Navigation Guard (Satpam Pengecek Login & Role Otomatis)
router.beforeEach((to, from) => {
  const dataSesi = localStorage.getItem("simaset_user");
  const userLogin = dataSesi ? JSON.parse(dataSesi) : null;

  // kalau belum login dan coba masuk halaman selain /login -> lempar ke /login
  if (!userLogin && !to.meta.publik) {
    return "/login";
  }

  // kalau udah login tapi coba buka /login lagi -> kembalikan ke Dashboard
  if (userLogin && to.path === "/login") {
    return "/";
  }

  // cek kecocokan role dengan izin halaman
  if (to.meta.roles && !to.meta.roles.includes(userLogin.role)) {
    alert(`Akses ditolak! Halaman ini tidak tersedia untuk role ${userLogin.role}.`);
    return "/";
  }
});

export default router;