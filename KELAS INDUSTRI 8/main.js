
/* ==============================
   DATA KEAHLIAN
============================== */

const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Responsive Design",
    "Web Development",
    "Git & GitHub"
];

const daftarSkill = document.getElementById("daftar-skill");
const jumlahSkill = document.getElementById("jumlah-skill");

skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    daftarSkill.appendChild(li);
});

jumlahSkill.textContent = `Total ${skills.length} keahlian`;


/* ==============================
   DATA PROYEK
============================== */

const projects = [
    {
        name: "Website Profil Digital",
        description: "Website profil pribadi menggunakan HTML, CSS, dan JavaScript.",
        link: "https://github.com/zenntella"
    },
    {
        name: "Belajar Web Development",
        description: "Kumpulan pembelajaran dan latihan pengembangan website.",
        link: "https://github.com/zenntella"
    }
];

const daftarProyek = document.getElementById("daftar-proyek");
const statusProyek = document.getElementById("status-proyek");

projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const link = document.createElement("a");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Lihat Proyek →";

    card.append(title, description, link);
    daftarProyek.appendChild(card);
});

statusProyek.textContent = `${projects.length} proyek ditampilkan`;


/* ==============================
   GITHUB API
============================== */

const usernameGitHub = "zenntella";

const daftarRepo = document.getElementById("daftar-repo");
const statusRepo = document.getElementById("status-repo");

async function tampilkanGitHub() {
    statusRepo.textContent = "Mengambil data GitHub...";

    try {
        const response = await fetch(
            `https://api.github.com/users/${usernameGitHub}/repos?sort=updated&per_page=6&type=public`
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data repository");
        }

        const repos = await response.json();

        daftarRepo.innerHTML = "";

        if (repos.length === 0) {
            statusRepo.textContent = "Belum ada repository publik.";
            return;
        }

        repos.forEach(repo => {
            const li = document.createElement("li");
            li.className = "repo-item";

            const nama = document.createElement("h3");
            nama.textContent = repo.name;

            const deskripsi = document.createElement("p");
            deskripsi.textContent =
                repo.description || "Tidak ada deskripsi repository.";

            const bahasa = document.createElement("span");
            bahasa.className = "repo-language";
            bahasa.textContent = repo.language || "Belum ditentukan";

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Lihat Repository →";

            li.appendChild(nama);
            li.appendChild(deskripsi);
            li.appendChild(bahasa);
            li.appendChild(link);

            daftarRepo.appendChild(li);
        });

        statusRepo.textContent =
            `Berhasil memuat ${repos.length} repository terbaru dari @${usernameGitHub}`;

    } catch (error) {
        console.error("GitHub Error:", error);

        statusRepo.textContent =
            "Gagal memuat GitHub. Periksa koneksi internet atau coba lagi nanti.";
    }
}

tampilkanGitHub();


/* ==============================
   GANTI TEMA
============================== */

const btnToggleTema = document.getElementById("btnToggleTema");

btnToggleTema.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const modeGelap = document.body.classList.contains("dark-mode");

    btnToggleTema.textContent = modeGelap
        ? "☀️ Mode Terang"
        : "🌙 Mode Gelap";
});


/* ==============================
   MODAL KONTAK
============================== */

const btnKontak = document.getElementById("btnKontak");
const modalKontak = document.getElementById("modalKontak");
const btnTutupModal = document.getElementById("btnTutupModal");

function bukaModal() {
    modalKontak.classList.add("active");
    modalKontak.setAttribute("aria-hidden", "false");
    btnTutupModal.focus();
}

function tutupModal() {
    modalKontak.classList.remove("active");
    modalKontak.setAttribute("aria-hidden", "true");
    btnKontak.focus();
}

btnKontak.addEventListener("click", bukaModal);

btnTutupModal.addEventListener("click", tutupModal);

modalKontak.addEventListener("click", function (event) {
    if (event.target === modalKontak) {
        tutupModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        modalKontak.classList.contains("active")
    ) {
        tutupModal();
    }
});

