const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");

// Başlat / Durdur
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸ Durdur";
  } else {
    audio.pause();
    playBtn.textContent = "▶ Başlat";
  }
});

// Progress bar güncelle
audio.addEventListener("timeupdate", () => {
  if (!isNaN(audio.duration)) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

// Progress bar ile ileri / geri sarma
progress.addEventListener("input", () => {
  if (!isNaN(audio.duration)) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

// Ses bitince sıfırla
audio.addEventListener("ended", () => {
  playBtn.textContent = "▶ Başlat";
  progress.value = 0;
});

/* ============================= */
/* 🔊 ARKAPLAN SESİ OTOMATİK */
/* ============================= */

const bgAudio = document.getElementById("bgAudio");

// İlk kullanıcı etkileşiminde sesi aç
document.addEventListener("click", () => {
  if (bgAudio.muted) {
    bgAudio.muted = false;
    bgAudio.volume = 0.2; // hafif ortam sesi
    bgAudio.play();
  }
}, { once: true });
