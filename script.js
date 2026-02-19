const audio = document.getElementById("audio");
const fileInput = document.getElementById("fileInput");
const songList = document.getElementById("songList");
const songTitle = document.getElementById("songTitle");
const songDuration = document.getElementById("songDuration");
const progressBar = document.getElementById("progressBar");
const playBtn = document.getElementById("playBtn");
const volumeControl = document.getElementById("volumeControl");

let songs = [];
let currentIndex = 0;

// Upload Songs
fileInput.addEventListener("change", (e) => {
  songs = Array.from(e.target.files);
  renderPlaylist();
  if (songs.length > 0) {
    loadSong(0);
  }
});

function renderPlaylist() {
  songList.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.name;
    li.onclick = () => loadSong(index);
    songList.appendChild(li);
  });
}

function loadSong(index) {
  currentIndex = index;
  audio.src = URL.createObjectURL(songs[index]);
  songTitle.textContent = songs[index].name;
  audio.play();
  updateActive();
}

function playPause() {
  if (!audio.src) return;
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
}

function nextSong() {
  if (songs.length === 0) return;
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
}

function prevSong() {
  if (songs.length === 0) return;
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
}

audio.addEventListener("timeupdate", () => {
  progressBar.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

audio.addEventListener("loadedmetadata", () => {
  let minutes = Math.floor(audio.duration / 60);
  let seconds = Math.floor(audio.duration % 60);
  songDuration.textContent = `${minutes}:${seconds < 10 ? '0'+seconds : seconds}`;
});

volumeControl.addEventListener("input", () => {
  audio.volume = volumeControl.value;
});

audio.addEventListener("ended", nextSong);

function updateActive() {
  const items = document.querySelectorAll("#songList li");
  items.forEach(item => item.classList.remove("active"));
  if (items[currentIndex]) {
    items[currentIndex].classList.add("active");
  }
}
