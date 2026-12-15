import { ref, computed } from "vue";
import { labelRoleTampil } from "./useAuth";

// State bersama (Single Source of Truth) agar seluruh halaman membaca data yang sama
const daftarKaryawan = ref([]);
const sudahDimuat = ref(false);

const dataAwalKaryawan = [
  {
    kode: "KRY-01",
    nama: "Agus Supriadidi",
    alamat: "Jl. Raden Patah No. 11, Batam Center",
    divisi: "Divisi IT",
    role: "superadmin",
    email: "superadmin@simaset.id",
    password: "123456",
  },
  {
    kode: "KRY-02",
    nama: "Bambang Yudi Sadeo",
    alamat: "Bengkong Langit, blok B no 223",
    divisi: "Divisi Inventaris",
    role: "admin_aset",
    email: "admin.aset@simaset.id",
    password: "123456",
  },
  {
    kode: "KRY-03",
    nama: "Siti Rahmawati",
    alamat: "Perum. Dutamas Blok E No. 8, Batam Kota",
    divisi: "Divisi Operasional",
    role: "admin_pinjam",
    email: "admin.pinjam@simaset.id",
    password: "123456",
  },
  {
    kode: "KRY-04",
    nama: "Mariana Budy",
    alamat: "Taman Raya thp 3, Batam Kota",
    divisi: "Divisi Keuangan",
    role: "staff",
    email: "budy@simaset.id",
    password: "123456",
  },
  {
    kode: "KRY-05",
    nama: "Alex Santoso",
    alamat: "Bengkong Harapan II Blok P no. 161",
    divisi: "Divisi Operasional",
    role: "staff",
    email: "alex@simaset.id",
    password: "123456",
  },
  {
    kode: "KRY-06",
    nama: "Rina Kusuma",
    alamat: "Komp. Orchid Blok D no. 2",
    divisi: "Divisi Sales",
    role: "staff",
    email: "rina@simaset.id",
    password: "123456",
  },
  {
    kode: "KRY-07",
    nama: "Hendra Wijaya",
    alamat: "Komp. Tiban Indah Permai Blok C No. 14",
    divisi: "Divisi HRD",
    role: "admin_karyawan",
    email: "admin.karyawan@simaset.id",
    password: "123456",
  },
];

function simpanKeStorage() {
  localStorage.setItem(
    "simaset_karyawan",
    JSON.stringify(daftarKaryawan.value),
  );
}

export function useKaryawan() {
  function muatKaryawan() {
    const tersimpan = localStorage.getItem("simaset_karyawan");
    if (tersimpan) {
      const parsed = JSON.parse(tersimpan);
      let adaPerubahan = false;
      const hasilMap = parsed.map((k) => {
        if (!k.password || k.password.length < 6) {
          adaPerubahan = true;
          return { ...k, password: "123456" };
        }
        return k;
      });

      // Migrasi otomatis akun demo Admin 3 (admin_karyawan) jika belum ada di localStorage lama
      const sudahAdaAdminKaryawan = hasilMap.some(
        (k) =>
          String(k.role || "").toLowerCase() === "admin_karyawan" ||
          String(k.email || "").toLowerCase() === "admin.karyawan@simaset.id",
      );
      if (!sudahAdaAdminKaryawan) {
        const kodeBaru = hasilMap.some((k) => k.kode === "KRY-07")
          ? `KRY-${String(hasilMap.length + 1).padStart(2, "0")}`
          : "KRY-07";
        hasilMap.push({
          kode: kodeBaru,
          nama: "Hendra Wijaya",
          alamat: "Komp. Tiban Indah Permai Blok C No. 14",
          divisi: "Divisi HRD",
          role: "admin_karyawan",
          email: "admin.karyawan@simaset.id",
          password: "123456",
        });
        adaPerubahan = true;
      }

      daftarKaryawan.value = hasilMap;
      if (adaPerubahan) simpanKeStorage();
    } else {
      daftarKaryawan.value = dataAwalKaryawan;
      simpanKeStorage();
    }
    sudahDimuat.value = true;
  }

  if (!sudahDimuat.value) {
    muatKaryawan();
  }

  const daftarDivisiUnik = computed(() => {
    const semua = daftarKaryawan.value
      .map((k) => k.divisi.trim())
      .filter(Boolean);
    return [...new Set(semua)];
  });

  function buatKodeOtomatis() {
    const maxAngka = daftarKaryawan.value.reduce((max, item) => {
      const angka = parseInt(item.kode.replace("KRY-", ""), 10);
      return !isNaN(angka) && angka > max ? angka : max;
    }, 0);
    return `KRY-${String(maxAngka + 1).padStart(2, "0")}`;
  }

  function tambahKaryawan(dataBaru) {
    const emailBersih = (
      dataBaru.email || `${dataBaru.kode.toLowerCase()}@simaset.id`
    )
      .trim()
      .toLowerCase();

    daftarKaryawan.value.push({
      ...dataBaru,
      email: emailBersih,
      password:
        dataBaru.password && dataBaru.password.length >= 6
          ? dataBaru.password
          : "123456",
    });
    simpanKeStorage();
  }

  function ubahKaryawan(kodeLama, dataUpdate) {
    const index = daftarKaryawan.value.findIndex((k) => k.kode === kodeLama);
    if (index !== -1) {
      const emailBersih = (
        dataUpdate.email || `${dataUpdate.kode.toLowerCase()}@simaset.id`
      )
        .trim()
        .toLowerCase();

      daftarKaryawan.value[index] = {
        ...dataUpdate,
        email: emailBersih,
      };
      simpanKeStorage();
    }
  }

  function hapusKaryawanByKode(kode) {
    daftarKaryawan.value = daftarKaryawan.value.filter((k) => k.kode !== kode);
    simpanKeStorage();
  }

  function cekLoginKaryawan(identitasInput, passwordInput) {
    const input = identitasInput.trim();
    const cocok = daftarKaryawan.value.find((k) => {
      const emailKaryawan = (
        k.email || `${k.kode.toLowerCase()}@simaset.id`
      ).trim();
      return (
        (emailKaryawan === input || k.kode === input) &&
        (k.password || "123456") === passwordInput
      );
    });

    if (!cocok) return null;

    const roleNormal = cocok.role.toLowerCase();
    return {
      kode: cocok.kode,
      email: cocok.email || `${cocok.kode.toLowerCase()}@simaset.id`,
      nama: cocok.nama,
      role: roleNormal,
      jabatan: `${labelRoleTampil(roleNormal)} - ${cocok.divisi}`,
    };
  }

  return {
    daftarKaryawan,
    daftarDivisiUnik,
    muatKaryawan,
    buatKodeOtomatis,
    tambahKaryawan,
    ubahKaryawan,
    hapusKaryawanByKode,
    cekLoginKaryawan,
  };
}