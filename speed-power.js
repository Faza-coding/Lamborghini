document.addEventListener("DOMContentLoaded", function () {
  // ===================================================
  // LOGIKA PLAY AUDIO EKSPLISIT (Fokus Utama)
  // ===================================================

  // 1. Ambil tombol play yang baru
  const playButton = document.getElementById("play-engine-sound-btn");

  // 2. Ambil elemen audio
  const engineSound = document.getElementById("engine-sound-player");

  if (playButton && engineSound) {
    playButton.addEventListener("click", function () {
      // Hentikan dan set ke awal jika sedang diputar (untuk replay)
      engineSound.pause();
      engineSound.currentTime = 0;

      // Coba memuat ulang (load) untuk memastikan browser siap
      engineSound.load();

      engineSound
        .play()
        .then(() => {
          // Berhasil: Kita bisa tambahkan sedikit feedback ke user
          playButton.textContent = "🔊 ENGINE ROARING!";
          playButton.disabled = true;

          // Setelah audio selesai, kembalikan tombol
          engineSound.onended = () => {
            playButton.textContent = "🔊 PLAY ENGINE SOUND";
            playButton.disabled = false;
            engineSound.onended = null; // Hapus listener agar tidak berulang
          };
        })
        .catch((error) => {
          // Gagal: Kasus yang sangat jarang terjadi dengan tombol klik eksplisit
          console.error("Gagal memutar audio:", error);
          alert(
            "Gagal memutar suara. Pastikan volume Anda aktif dan file audio 'lamborghini-huracan-startup.mp3' ada di folder 'Audio'."
          );
        });
    });
  } else {
    console.warn(
      "Element tombol atau audio tidak ditemukan. Audio Playback tidak berfungsi."
    );
  }

  // ===================================================
  // LOGIKA NAVBAR ACTIVE (KODE BAWAAN)
  // ===================================================

  // Highlight link navbar yang aktif berdasarkan URL halaman
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    // Bandingkan nama file (misal: "speed-power.html")
    if (link.pathname.includes("speed-power.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Anda bisa tambahkan kode observer (reveal animation) lainnya di sini jika diperlukan.
});
