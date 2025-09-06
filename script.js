
document.addEventListener("DOMContentLoaded", () => {
  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("active"));
  }, { threshold: 0.16 });
  reveals.forEach(el => observer.observe(el));

  // Year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Player
  const container = document.querySelector(".custom-player");
  const player = document.getElementById("player");
  const playPause = document.getElementById("playPause");
  const progress = document.getElementById("progress");
  const volume = document.getElementById("volume");

  const setPlayingVisual = (playing) => {
    if (!container) return;
    container.classList.toggle("playing", playing);
    if (playPause) playPause.textContent = playing ? "⏸️" : "▶️";
  };

  if (player && playPause && progress && volume) {
    playPause.addEventListener("click", () => { if (player.paused) player.play(); else player.pause(); });
    player.addEventListener("play", () => setPlayingVisual(true));
    player.addEventListener("pause", () => setPlayingVisual(false));
    player.addEventListener("ended", () => setPlayingVisual(false));
    player.addEventListener("loadedmetadata", () => { progress.max = Math.floor(player.duration || 0); });
    player.addEventListener("timeupdate", () => { progress.value = Math.floor(player.currentTime || 0); });
    progress.addEventListener("input", () => { player.currentTime = progress.value; });
    volume.addEventListener("input", () => { player.volume = volume.value; });
  }
});
