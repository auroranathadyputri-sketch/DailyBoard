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

// ==================== MINGGU 11 ====================
async function ambilCuaca(kota) {
    const infoCuaca = document.getElementById("info-cuaca");
    if (!infoCuaca) return;
    infoCuaca.textContent = "⏳ Sedang mengambil data cuaca...";
    try {
        const response = await fetch(`https://wttr.in/${encodeURIComponent(kota)}?format=j1`);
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
    await Promise.all([
        ambilKutipan(),
        ambilCuaca("Jakarta")
    ]);
    const status = document.getElementById("status");
    if (status) status.textContent = "Data berhasil dimuat";
}