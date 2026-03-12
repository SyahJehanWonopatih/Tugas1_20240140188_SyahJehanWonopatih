function showDate() {
    // Mengambil waktu saat ini
    let waktuSekarang = new Date();
    
    // Mengubah format ke bahasa Indonesia agar lebih enak dibaca
    // Format: Hari, Tanggal, Bulan, Tahun, Jam
    let opsi = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    
    let formatWaktu = waktuSekarang.toLocaleString('id-ID', opsi);
    
    // Munculin di Pop Up (Alert)
    alert("Waktu Saat Ini:\n" + formatWaktu);
}