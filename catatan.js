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