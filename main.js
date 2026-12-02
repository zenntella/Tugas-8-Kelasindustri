
const usernameGitHub = "andiwanglin-gif";
// Elemen keahlian
const daftarSkill = document.querySelector("#daftar-skill");
const jumlahSkill = document.querySelector("#jumlah-skill");

// Memuat data keahlian dari file JSON
async function muatKeahlian() {
  if (!daftarSkill || !jumlahSkill) return;

  jumlahSkill.textContent = "Memuat keahlian...";
  daftarSkill.innerHTML = "";

  try {
    const response = await fetch("data/keahlian.json");

    if (!response.ok) {
      throw new Error(`Gagal mengambil data keahlian. Status: ${response.status}`);
    }

    const skills = await response.json();

    if (!Array.isArray(skills)) {
      throw new Error("Format data keahlian harus berupa array JSON.");
    }

    if (skills.length === 0) {
      jumlahSkill.textContent = "Belum ada data keahlian.";
      return;
    }

    skills.forEach((skill) => {
      const item = document.createElement("li");
      item.className = "skill-badge";
      item.textContent = `${skill.nama} (${skill.level})`;
      daftarSkill.appendChild(item);
    });

    jumlahSkill.textContent =
      `Ada ${skills.length} keahlian yang sedang saya kembangkan.`;
  } catch (error) {
    jumlahSkill.textContent = "Daftar keahlian gagal dimuat.";
    console.error("Kesalahan keahlian:", error);
  }
}

// Elemen proyek
let proyek = [];
const daftarProyek = document.querySelector("#daftar-proyek");
const statusProyek = document.querySelector("#status-proyek");

// Menampilkan data proyek ke halaman
function tampilkanProyek(dataProyek) {
  if (!daftarProyek) return;

  daftarProyek.innerHTML = "";

  if (!Array.isArray(dataProyek) || dataProyek.length === 0) {
    daftarProyek.textContent = "Belum ada proyek yang ditambahkan.";
    return;
  }

  dataProyek.forEach((itemProyek) => {
    const kartu = document.createElement("article");
    kartu.className = "project-card";

    const judul = document.createElement("h3");
    judul.textContent = itemProyek.nama || "Proyek tanpa nama";

    const deskripsi = document.createElement("p");
    deskripsi.textContent = itemProyek.deskripsi || "Belum ada deskripsi.";

    kartu.append(judul, deskripsi);

    if (itemProyek.link) {
      const tautan = document.createElement("a");
      tautan.href = itemProyek.link;
      tautan.target = "_blank";
      tautan.rel = "noopener noreferrer";
      tautan.textContent = "Lihat proyek";
      kartu.appendChild(tautan);
    }

    daftarProyek.appendChild(kartu);
  });
}

// Memuat data proyek dari file JSON
async function muatProyek() {
  if (!daftarProyek || !statusProyek) return;

  statusProyek.textContent = "Memuat proyek...";
  daftarProyek.innerHTML = "";

  try {
    const response = await fetch("data/proyek.json");

    if (!response.ok) {
      throw new Error(`Gagal mengambil data proyek. Status: ${response.status}`);
    }

    proyek = await response.json();

    if (!Array.isArray(proyek)) {
      throw new Error("Format data proyek harus berupa array JSON.");
    }

    tampilkanProyek(proyek);
    statusProyek.textContent = `${proyek.length} proyek berhasil dibaca dari JSON.`;
  } catch (error) {
    statusProyek.textContent = "Data proyek gagal dimuat.";
    console.error("Kesalahan proyek:", error);
  }
}

// Elemen repositori GitHub
const daftarRepo = document.querySelector("#daftar-repo");
const statusRepo = document.querySelector("#status-repo");

// Mengambil repositori publik dari GitHub API
async function ambilRepo() {
  if (!daftarRepo || !statusRepo) return;

  statusRepo.textContent = "Memuat repositori GitHub...";
  daftarRepo.innerHTML = "";

  const alamatRepo =
    `https://api.github.com/users/${encodeURIComponent(usernameGitHub)}/repos`;
  const pilihan = "?sort=updated&per_page=6";

  try {
    const response = await fetch(alamatRepo + pilihan);

    if (!response.ok) {
      throw new Error(`GitHub API mengembalikan status ${response.status}`);
    }

    const repos = await response.json();

    if (!Array.isArray(repos)) {
      throw new Error("Format data repositori tidak sesuai.");
    }

    if (repos.length === 0) {
      statusRepo.textContent = "Belum ada repositori publik.";
      return;
    }

    repos.forEach((repo) => {
      const item = document.createElement("li");
      const tautan = document.createElement("a");

      tautan.href = repo.html_url;
      tautan.target = "_blank";
      tautan.rel = "noopener noreferrer";
      tautan.textContent = repo.name;

      item.appendChild(tautan);
      daftarRepo.appendChild(item);
    });

    statusRepo.textContent =
      `${repos.length} repositori publik terakhir diperbarui:`;
  } catch (error) {
    statusRepo.textContent =
      "Repositori gagal dimuat. Periksa username atau koneksi internet.";
    console.error("Kesalahan GitHub:", error);
  }
}

// Tombol ganti tema
const tombolTema = document.querySelector("#btnToggleTema");

if (tombolTema) {
  tombolTema.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const modeTerang = document.body.classList.contains("light-mode");
    tombolTema.textContent = modeTerang ? "🌙 Mode Gelap" : "☀️ Mode Terang";
  });
}

// Modal kontak
const modalKontak = document.querySelector("#modalKontak");
const tombolKontak = document.querySelector("#btnKontak");
const tombolTutupModal = document.querySelector("#btnTutupModal");

function bukaModal() {
  if (!modalKontak) return;
  modalKontak.classList.add("active");
  modalKontak.setAttribute("aria-hidden", "false");
}

function tutupModal() {
  if (!modalKontak) return;
  modalKontak.classList.remove("active");
  modalKontak.setAttribute("aria-hidden", "true");
}

if (tombolKontak) tombolKontak.addEventListener("click", bukaModal);
if (tombolTutupModal) tombolTutupModal.addEventListener("click", tutupModal);

if (modalKontak) {
  modalKontak.addEventListener("click", (event) => {
    if (event.target === modalKontak) tutupModal();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") tutupModal();
});

// Jalankan semua fitur setelah elemen HTML tersedia
muatKeahlian();
muatProyek();
ambilRepo();
