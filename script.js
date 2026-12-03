// Fitur Filter Destinasi - Sesuai syarat tugas
const tombolFilter = document.querySelectorAll('.filter-btn');
const semuaCard = document.querySelectorAll('.card');
const pesanKosong = document.getElementById('pesanKosong');

tombolFilter.forEach(tombol => {
  tombol.addEventListener('click', () => {
    // 1. Ubah tombol yang aktif
    tombolFilter.forEach(t => t.classList.remove('active'));
    tombol.classList.add('active');

    // 2. Ambil kategori yang dipilih
    const kategori = tombol.dataset.filter;
    let jumlahTampil = 0;

    // 3. Tampilkan / sembunyikan card
    semuaCard.forEach(card => {
      const kategoriCard = card.dataset.kategori;
      if (kategori === 'semua' || kategori === kategoriCard) {
        card.style.display = 'block';
        jumlahTampil++;
      } else {
        card.style.display = 'none';
      }
    });

    // 4. Kalau kosong, tampilkan pesan
    pesanKosong.style.display = jumlahTampil === 0 ? 'block' : 'none';
  });
});