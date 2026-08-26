document.addEventListener("DOMContentLoaded", () => {
console.log("DailyBoard siap dijalankan!");

// ==================== MINGGU 2 ====================
const app = document.getElementById("app");
if (app) {
    const judul = document.createElement("h2");
    app.appendChild(judul);
    judul.style.color = "#2563eb";
}

// ==================== MINGGU 3 ====================
function buatSection(namaId, judulSection) {
    const section = document.createElement("section");
    section.id = namaId;
    const heading = document.createElement("h3");
    heading.textContent = judulSection;
    const isi = document.createElement("div");
    isi.classList.add("isi-section");
    isi.textContent = "Konten masih kosong...";
    section.append(heading, isi);
    return section;
}

// ==================== MINGGU 4 ====================
const tugasDefault = [
    {id: 1, nama: "Belajar Javascript", selesai: false},
    {id: 2, nama: "Olahraga pagi", selesai: false}
];

const dataTugas = localStorage.getItem("daftarTugas");
let daftarTugas = dataTugas ? JSON.parse(dataTugas) : tugasDefault;
if (daftarTugas.length === 0) daftarTugas = tugasDefault;

let nextId = Date.now();
let filterAktif = "semua";

// ==================== MINGGU 5 ====================
function tambahTugas(nama) {
    if (nama.trim() === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }
    daftarTugas.push({id: nextId++, nama: nama, selesai: false});
    simpankeStorage();
    renderTugas();
}

function hapusTugas(id) {
    daftarTugas = daftarTugas.filter(tugas => tugas.id !== id);
    simpankeStorage();
    renderTugas();
}

// ==================== MINGGU 6 ====================
function toggleSelesai(id) {
    daftarTugas = daftarTugas.map(tugas => {
        if (tugas.id === id) return {...tugas, selesai: !tugas.selesai};
        return tugas;
    });
    simpankeStorage();
    renderTugas();
}

// ==================== MINGGU 7 ====================
function simpankeStorage() {
    localStorage.setItem("daftarTugas", JSON.stringify(daftarTugas));
}

// ==================== MINGGU 8 ====================
let daftarCatatan = JSON.parse(localStorage.getItem("daftarCatatan")) || [];

function simpanCatatan() {
    localStorage.setItem("daftarCatatan", JSON.stringify(daftarCatatan));
}

function tambahCatatan(isi) {
    if (isi.trim() === "") {
        alert("Catatan tidak boleh kosong!");
        return;
    }
    daftarCatatan.push({
        id: Date.now(),
        isi: isi,
        tanggal: new Date().toLocaleString("id-ID")
    });
    simpanCatatan();
    renderCatatan();
}

function hapusCatatan(id) {
    daftarCatatan = daftarCatatan.filter(catatan => catatan.id !== id);
    simpanCatatan();
    renderCatatan();
}

function renderCatatan() {
    const container = document.getElementById("daftar-catatan");
    if (!container) return;
    container.innerHTML = "";

    if (daftarCatatan.length === 0) {
        const pesan = document.createElement("p");
        pesan.textContent = "Belum ada catatan.";
        container.appendChild(pesan);
        return;
    }

    daftarCatatan.forEach(catatan => {
        const div = document.createElement("div");
        div.className = "catatan-item";

        const isi = document.createElement("p");
        isi.textContent = catatan.isi;

        const tanggal = document.createElement("small");
        tanggal.textContent = catatan.tanggal;

        const tombolHapus = document.createElement("button");
        tombolHapus.type = "button";
        tombolHapus.textContent = "Hapus";
        tombolHapus.addEventListener("click", () => hapusCatatan(catatan.id));

        div.append(isi, tanggal, tombolHapus);
        container.appendChild(div);
    });
}

// ==================== MINGGU 9 ====================
function validasiInput(nilai) {
    if (nilai.trim() === "") {
        alert("Input tidak boleh kosong!");
        return false;
    }
    if (nilai.length > 100) {
        alert("Input maksimal 100 karakter!");
        return false;
    }
    return true;
}

function editTugas(id, namaBaru) {
    if (!validasiInput(namaBaru)) return;
    daftarTugas = daftarTugas.map(tugas => {
        if (tugas.id === id) return {...tugas, nama: namaBaru};
        return tugas;
    });
    simpankeStorage();
    renderTugas();
}

// ==================== MINGGU 10 ====================
async function ambilKutipan() {
    const tempatKutipan = document.getElementById("kutipan-harian");
    if (!tempatKutipan) return;

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) throw new Error("Gagal mengambil kutipan");

        const data = await response.json();
        tempatKutipan.textContent = `"${data.quote}" — ${data.author}`;
    } catch (error) {
        tempatKutipan.textContent = "Kutipan tidak dapat dimuat.";
        console.error("Gagal mengambil kutipan:", error);
    }
}

const refreshKutipan = document.getElementById("refresh-kutipan");

if (refreshKutipan) {
    refreshKutipan.addEventListener("click", () => {
        ambilKutipan();
    });
}
// ==================== MINGGU 11 ====================
async function ambilCuaca(kota) {
    const infoCuaca = document.getElementById("info-cuaca");
    if (!infoCuaca) return;

    infoCuaca.textContent = "⏳ Sedang mengambil data cuaca...";

    try {
        const response = await fetch(
            `https://wttr.in/${encodeURIComponent(kota)}?format=j1`
        );
        if (!response.ok) throw new Error("Kota tidak ditemukan");

        const data = await response.json();
        const cuaca = data.current_condition[0];

        infoCuaca.innerHTML = `
            <p><strong>${kota}</strong></p>
            <p>Suhu: ${cuaca.temp_C}°C</p>
            <p>Kondisi: ${cuaca.weatherDesc[0].value}</p>
            <p>Kelembapan: ${cuaca.humidity}%</p>
        `;
    } catch (error) {
        infoCuaca.textContent = "Cuaca tidak dapat dimuat.";
        console.error("Gagal mengambil data cuaca:", error);
    }
}

// ==================== MINGGU 12 ====================
async function muatSemuaWidget() {
    await Promise.all([ambilKutipan(), ambilCuaca("Jakarta")]);
    const status = document.getElementById("status");
    if (status) status.textContent = "Data berhasil dimuat";
}

// ==================== MINGGU 13 ====================
function pindahkanTugas(idDipindahkan, idTujuan) {
    if (idDipindahkan === idTujuan) return;

    const indexAwal = daftarTugas.findIndex(tugas => tugas.id === idDipindahkan);
    const indexTujuan = daftarTugas.findIndex(tugas => tugas.id === idTujuan);

    if (indexAwal === -1 || indexTujuan === -1) return;

    const [tugasDipindahkan] = daftarTugas.splice(indexAwal, 1);
    daftarTugas.splice(indexTujuan, 0, tugasDipindahkan);

    simpankeStorage();
    renderTugas(filterAktif);
}

function renderTugas(filter = filterAktif) {
    filterAktif = filter;
    const list = document.getElementById("daftar-tugas");
    if (!list) return;

    list.innerHTML = "";

    const tugasTersaring = daftarTugas.filter(tugas => {
        if (filter === "selesai") return tugas.selesai;
        if (filter === "belum") return !tugas.selesai;
        return true;
    });

    if (tugasTersaring.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Tidak ada tugas.";
        list.appendChild(li);
        return;
    }

    tugasTersaring.forEach(tugas => {
        const li = document.createElement("li");
        li.className = "tugas-item";
        li.setAttribute("draggable", "true");
        li.dataset.id = tugas.id;

        const span = document.createElement("span");
        span.textContent = tugas.nama;
        span.style.textDecoration = tugas.selesai ? "line-through" : "none";
        span.addEventListener("click", () => toggleSelesai(tugas.id));

        const tombolEdit = document.createElement("button");
        tombolEdit.type = "button";
        tombolEdit.textContent = "Edit";
        tombolEdit.addEventListener("click", e => {
            e.stopPropagation();
            const namaBaru = prompt("Edit nama tugas:", tugas.nama);
            if (namaBaru !== null) editTugas(tugas.id, namaBaru.trim());
        });

        const tombolHapus = document.createElement("button");
        tombolHapus.type = "button";
        tombolHapus.textContent = "Hapus";
        tombolHapus.addEventListener("click", e => {
            e.stopPropagation();
            hapusTugas(tugas.id);
        });

        li.append(span, tombolEdit, tombolHapus);

        li.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text/plain", tugas.id);
            li.classList.add("dragging");
        });

        li.addEventListener("dragend", () => li.classList.remove("dragging"));

        li.addEventListener("dragover", e => {
            e.preventDefault();
            li.classList.add("drag-over");
        });

        li.addEventListener("dragleave", () => {
            li.classList.remove("drag-over");
        });

        li.addEventListener("drop", e => {
            e.preventDefault();
            li.classList.remove("drag-over");

            const idDipindahkan = Number(
                e.dataTransfer.getData("text/plain")
            );
            const idTujuan = Number(li.dataset.id);

            pindahkanTugas(idDipindahkan, idTujuan);
        });

        list.appendChild(li);
    });
}

// Form tugas
const formTugas = document.getElementById("form-tugas");

if (formTugas) {
    formTugas.addEventListener("submit", e => {
        e.preventDefault();

        const input = document.getElementById("input-tugas");
        const namaTugas = input.value.trim();

        if (namaTugas === "") {
            alert("Tugas tidak boleh kosong!");
            return;
        }

        if (namaTugas.length > 100) {
            alert("Tugas maksimal 100 karakter!");
            return;
        }

        tambahTugas(namaTugas);
        input.value = "";
    });
}

// ==================== MINGGU 14 ====================
// Dark Mode
const toggleTema = document.getElementById("toggle-tema");

if (toggleTema) {
    if (localStorage.getItem("tema") === "gelap") {
        document.body.classList.add("dark-mode");
        toggleTema.textContent = "☀️ Mode Terang";
    }

    toggleTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const modeAktif =
            document.body.classList.contains("dark-mode");

        localStorage.setItem("tema", modeAktif ? "gelap" : "terang");
        toggleTema.textContent =
            modeAktif ? "Mode Terang" : "Ganti Tema";
    });
}

// Pencarian
const inputCari = document.getElementById("cari-tugas");

if (inputCari) {
    inputCari.addEventListener("input", () => {
        const kataKunci = inputCari.value.toLowerCase().trim();
        const list = document.getElementById("daftar-tugas");
        if (!list) return;

        list.innerHTML = "";

        const hasil = daftarTugas.filter(tugas => {
            const sesuaiFilter =
                filterAktif === "semua" ||
                (filterAktif === "selesai" && tugas.selesai) ||
                (filterAktif === "belum" && !tugas.selesai);

            return sesuaiFilter &&
                tugas.nama.toLowerCase().includes(kataKunci);
        });

        if (hasil.length === 0) {
            const li = document.createElement("li");
            li.textContent = "Tugas tidak ditemukan.";
            list.appendChild(li);
            return;
        }

        hasil.forEach(tugas => {
            const li = document.createElement("li");
            li.className = "tugas-item";
            li.dataset.id = tugas.id;

            const span = document.createElement("span");
            span.textContent = tugas.nama;
            span.style.textDecoration =
                tugas.selesai ? "line-through" : "none";

            span.addEventListener("click", () => toggleSelesai(tugas.id));

            const tombolEdit = document.createElement("button");
            tombolEdit.type = "button";
            tombolEdit.textContent = "Edit";

            tombolEdit.addEventListener("click", e => {
                e.stopPropagation();
                const namaBaru = prompt("Edit nama tugas:", tugas.nama);
                if (namaBaru !== null) {
                    editTugas(tugas.id, namaBaru.trim());
                }
            });

            const tombolHapus = document.createElement("button");
            tombolHapus.type = "button";
            tombolHapus.textContent = "Hapus";

            tombolHapus.addEventListener("click", e => {
                e.stopPropagation();
                hapusTugas(tugas.id);
            });

            li.append(span, tombolEdit, tombolHapus);
            list.appendChild(li);
        });
    });
}

// Form catatan
const formCatatan = document.getElementById("form-catatan");

if (formCatatan) {
    formCatatan.addEventListener("submit", e => {
        e.preventDefault();

        const input = document.getElementById("input-catatan");
        tambahCatatan(input.value);
        input.value = "";
    });
}

// Form cuaca
const formCuaca = document.getElementById("form-cuaca");

if (formCuaca) {
    formCuaca.addEventListener("submit", e => {
        e.preventDefault();

        const inputKota = document.getElementById("input-kota");
        const kota = inputKota.value.trim();

        if (kota === "") {
            alert("Masukkan nama kota terlebih dahulu!");
            return;
        }

        ambilCuaca(kota);
    });
}

// Jalankan awal
renderTugas();
renderCatatan();
ambilKutipan();
muatSemuaWidget();

});

// ==================== MINGGU KE-15 ====================
// REFACTORING & TESTING MANUAL

function ambilDataTugas() {
    const data = localStorage.getItem("daftarTugas");
    if (!data) return tugasDefault;

    try {
        const hasil = JSON.parse(data);
        if (!Array.isArray(hasil)) return tugasDefault;
        return hasil;
    } catch (error) {
        console.error("Data tugas tidak dapat dibaca:", error);
        return tugasDefault;
    }
}

function hitungTugas() {
    const total = daftarTugas.length;
    const selesai = daftarTugas.filter(tugas => tugas.selesai).length;
    const belum = daftarTugas.filter(tugas => !tugas.selesai).length;

    return {total: total, selesai: selesai, belum: belum};
}

function tampilkanStatistik() {
    const statistik = hitungTugas();
    console.log("===== STATISTIK DAILYBOARD =====");
    console.log("Total tugas:", statistik.total);
    console.log("Tugas selesai:", statistik.selesai);
    console.log("Tugas belum selesai:", statistik.belum);
}

tampilkanStatistik();

function testingElemen() {
    console.log("===== TESTING DAILYBOARD =====");

    if (formTugas) {
        console.log("✅ Form tugas ditemukan");
    } else {
        console.error("❌ Form tugas tidak ditemukan");
    }

    const inputTugas = document.getElementById("input-tugas");
    if (inputTugas) {
        console.log("✅ Input tugas ditemukan");
    } else {
        console.error("❌ Input tugas tidak ditemukan");
    }

    const daftarTugasElement = document.getElementById("daftar-tugas");
    if (daftarTugasElement) {
        console.log("✅ Daftar tugas ditemukan");
    } else {
        console.error("❌ Daftar tugas tidak ditemukan");
    }

    if (toggleTema) {
        console.log("✅ Tombol dark mode ditemukan");
    } else {
        console.error("❌ Tombol dark mode tidak ditemukan");
    }

    console.log("===== TESTING SELESAI =====");
}

testingElemen();

// ==================== MINGGU KE-16 ====================
// OPTIMASI PERFORMA

function debounce(fn, delay = 300) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}

function lakukanPencarian() {
    const kataKunci = inputCari ? inputCari.value.toLowerCase().trim() : "";
    const list = document.getElementById("daftar-tugas");

    if (!list) return;

    const hasil = daftarTugas.filter(tugas => {
        const sesuaiFilter =
            filterAktif === "semua" ||
            (filterAktif === "selesai" && tugas.selesai) ||
            (filterAktif === "belum" && !tugas.selesai);

        const sesuaiCari = tugas.nama.toLowerCase().includes(kataKunci);
        return sesuaiFilter && sesuaiCari;
    });

    list.innerHTML = "";

    if (hasil.length === 0) {
        const li = document.createElement("li");
        li.textContent = kataKunci === "" ? "Tidak ada tugas." : "Tugas tidak ditemukan.";
        list.appendChild(li);
        return;
    }

    hasil.forEach(tugas => {
        const li = document.createElement("li");
        li.className = "tugas-item";
        li.setAttribute("draggable", "true");
        li.dataset.id = tugas.id;

        const span = document.createElement("span");
        span.textContent = tugas.nama;
        span.style.textDecoration = tugas.selesai ? "line-through" : "none";
        span.addEventListener("click", () => toggleSelesai(tugas.id));

        const tombolEdit = document.createElement("button");
        tombolEdit.type = "button";
        tombolEdit.textContent = "Edit";

        tombolEdit.addEventListener("click", e => {
            e.stopPropagation();
            const namaBaru = prompt("Edit nama tugas:", tugas.nama);

            if (namaBaru !== null) {
                editTugas(tugas.id, namaBaru.trim());
            }
        });

        const tombolHapus = document.createElement("button");
        tombolHapus.type = "button";
        tombolHapus.textContent = "Hapus";

        tombolHapus.addEventListener("click", e => {
            e.stopPropagation();
            hapusTugas(tugas.id);
        });

        li.append(span, tombolEdit, tombolHapus);
        list.appendChild(li);
    });
}

const pencarianDebounce = debounce(lakukanPencarian, 300);

if (inputCari) {
    inputCari.addEventListener("input", pencarianDebounce);
}

function renderTugasOptimasi() {
    const list = document.getElementById("daftar-tugas");

    if (!list) {
        console.warn("Render dibatalkan: #daftar-tugas tidak ditemukan.");
        return;
    }

    renderTugas(filterAktif);
}

function cekUkuranLayar() {
    const lebar = window.innerWidth;

    if (lebar <= 480) {
        console.log("📱 Mode smartphone aktif");
    } else if (lebar <= 768) {
        console.log("📱 Mode tablet aktif");
    } else {
        console.log("💻 Mode desktop aktif");
    }
}

cekUkuranLayar();
window.addEventListener("resize", debounce(cekUkuranLayar, 300));

console.log("================================");
console.log("DailyBoard Minggu 15 & 16 aktif!");
console.log("✅ Refactoring");
console.log("✅ Testing manual");
console.log("✅ Debounce pencarian");
console.log("✅ Optimasi render");
console.log("✅ Responsive check");
console.log("================================");

// ==================== JALANKAN AWAL ====================
renderTugas();
renderCatatan();
ambilKutipan();
muatSemuaWidget();

});