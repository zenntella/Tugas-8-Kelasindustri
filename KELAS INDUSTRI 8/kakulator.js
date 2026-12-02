
document.addEventListener("DOMContentLoaded", function () {
    const btnHitung = document.getElementById("btnHitungNilai");
    const btnReset = document.getElementById("btnResetNilai");
    const hasil = document.getElementById("hasilNilai");

    if (!btnHitung || !btnReset || !hasil) return;

    btnHitung.addEventListener("click", function () {
        const tugas = document.getElementById("nilaiTugas").value;
        const harian = document.getElementById("nilaiHarian").value;
        const uts = document.getElementById("nilaiUTS").value;
        const uas = document.getElementById("nilaiUAS").value;

        if ([tugas, harian, uts, uas].some(n => n.trim() === "")) {
            hasil.innerHTML = `
                <h3>Perhatian!</h3>
                <p>Semua nilai wajib diisi.</p>
            `;
            return;
        }

        const nilai = [tugas, harian, uts, uas].map(Number);

        if (nilai.some(n => !Number.isFinite(n) || n < 0 || n > 100)) {
            hasil.innerHTML = `
                <h3>Nilai Tidak Valid!</h3>
                <p>Masukkan nilai antara 0 sampai 100.</p>
            `;
            return;
        }

        const nilaiAkhir =
            nilai[0] * 0.20 +
            nilai[1] * 0.20 +
            nilai[2] * 0.30 +
            nilai[3] * 0.30;

        let predikat;
        let keterangan;

        if (nilaiAkhir >= 90) {
            predikat = "A";
            keterangan = "Sangat Baik";
        } else if (nilaiAkhir >= 80) {
            predikat = "B";
            keterangan = "Baik";
        } else if (nilaiAkhir >= 70) {
            predikat = "C";
            keterangan = "Cukup";
        } else if (nilaiAkhir >= 60) {
            predikat = "D";
            keterangan = "Perlu Belajar Lagi";
        } else {
            predikat = "E";
            keterangan = "Perlu Bimbingan";
        }

        hasil.innerHTML = `
            <h3>Hasil Nilai Kamu</h3>
            <div class="angka-nilai">${nilaiAkhir.toFixed(2)}</div>
            <p>Predikat: <strong>${predikat}</strong></p>
            <p>Keterangan: <strong>${keterangan}</strong></p>
        `;
    });

    btnReset.addEventListener("click", function () {
        ["nilaiTugas", "nilaiHarian", "nilaiUTS", "nilaiUAS"]
            .forEach(id => {
                document.getElementById(id).value = "";
            });

        hasil.innerHTML = `
            <h3>Hasil Nilai</h3>
            <p>Masukkan nilai terlebih dahulu.</p>
        `;
    });
});
