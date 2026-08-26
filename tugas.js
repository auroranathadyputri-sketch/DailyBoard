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

    daftarTugas.push({
        id: nextId++,
        nama: nama,
        selesai: false
    });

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
        if (tugas.id === id) {
            return {
                ...tugas,
                selesai: !tugas.selesai
            };
        }
        return tugas;
    });

    simpankeStorage();
    renderTugas();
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
        if (tugas.id === id) {
            return {
                ...tugas,
                nama: namaBaru
            };
        }
        return tugas;
    });

    simpankeStorage();
    renderTugas();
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

        li.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text/plain", tugas.id);
            li.classList.add("dragging");
        });

        li.addEventListener("dragend", () => {
            li.classList.remove("dragging");
        });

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

            const idDipindahkan = Number(e.dataTransfer.getData("text/plain"));
            const idTujuan = Number(li.dataset.id);

            pindahkanTugas(idDipindahkan, idTujuan);
        });

        list.appendChild(li);
    });
}