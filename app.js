const audio = document.getElementById("audio");

const playButton = document.getElementById("playButton");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");

const songTitle = document.getElementById("songTitle");
const artist = document.getElementById("artist");

const cover = document.querySelector(".cover");
const vinyl = document.querySelector(".vinyl");

const songList = document.getElementById("songList");
const searchInput = document.getElementById("searchInput");

let songs = [];

let currentSongIndex = 0;


/* =========================
   读取 songs.json
========================= */

fetch("songs.json")
  .then(response => response.json())
  .then(data => {

    songs = data;

    createSongList();

    loadSong(0);

  })
  .catch(error => {
    console.error("歌曲列表读取失败：", error);
  });


/* =========================
   加载歌曲
========================= */

function loadSong(index) {

  const song = songs[index];

  audio.src = song.file;

  songTitle.textContent = song.title;

  artist.textContent = song.artist;

  cover.src = song.cover;

  currentSongIndex = index;

  updatePlayingIndicator();
}


/* =========================
   生成右边播放列表
========================= */

function createSongList(filteredSongs = songs) {

  songList.innerHTML = "";

  filteredSongs.forEach(function (song) {

    const originalIndex = songs.indexOf(song);

    const item = document.createElement("div");

    item.className = "song-item";
    item.dataset.index = originalIndex;
    item.innerHTML = `
      <span>${song.title}</span>
      <span>${song.artist}</span>
    `;

    item.addEventListener("click", function () {

      loadSong(originalIndex);

      audio.play();

      playButton.textContent = "⏸";

      vinyl.classList.add("playing");

    });

    songList.appendChild(item);

  });
  updatePlayingIndicator();
}

function updatePlayingIndicator() {

  const items = document.querySelectorAll(".song-item");

  items.forEach(function (item) {

    const index = Number(item.dataset.index);

    if (index === currentSongIndex) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }

  });

}

searchInput.addEventListener("input", function () {

  const keyword = searchInput.value.toLowerCase().trim();

  const filteredSongs = songs.filter(function (song) {

    return (
      song.title.toLowerCase().includes(keyword) ||
      song.artist.toLowerCase().includes(keyword)
    );

  });

  createSongList(filteredSongs);

});

/* =========================
   播放 / 暂停
========================= */

playButton.addEventListener("click", function () {

  if (audio.paused) {

    audio.play();

    playButton.textContent = "⏸";

    vinyl.classList.add("playing");

  } else {

    audio.pause();

    playButton.textContent = "▶";

    vinyl.classList.remove("playing");

  }

});


/* =========================
   下一首
========================= */

nextButton.addEventListener("click", function () {

  currentSongIndex++;

  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }

  loadSong(currentSongIndex);

  audio.play();

  playButton.textContent = "⏸";

  vinyl.classList.add("playing");

});


/* =========================
   上一首
========================= */

prevButton.addEventListener("click", function () {

  currentSongIndex--;

  if (currentSongIndex < 0) {
    currentSongIndex = songs.length - 1;
  }

  loadSong(currentSongIndex);

  audio.play();

  playButton.textContent = "⏸";

  vinyl.classList.add("playing");

});


/* =========================
   自动下一首
========================= */

audio.addEventListener("ended", function () {

  currentSongIndex++;

  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }

  loadSong(currentSongIndex);

  audio.play();

  vinyl.classList.add("playing");

});


/* =========================
   进度条
========================= */

audio.addEventListener("timeupdate", function () {

  if (!audio.duration) {
    return;
  }

  const percent =
    (audio.currentTime / audio.duration) * 100;

  progress.value = percent;

  currentTimeText.textContent =
    formatTime(audio.currentTime);

  durationText.textContent =
    formatTime(audio.duration);

});


progress.addEventListener("input", function () {

  if (!audio.duration) {
    return;
  }

  audio.currentTime =
    (progress.value / 100) * audio.duration;

});


/* =========================
   音量
========================= */

volume.addEventListener("input", function () {

  audio.volume = volume.value;

});


/* =========================
   时间格式
========================= */

function formatTime(seconds) {

  const minutes =
    Math.floor(seconds / 60);

  const secs =
    Math.floor(seconds % 60);

  return `${minutes}:${secs
    .toString()
    .padStart(2, "0")}`;
}