const audio = document.getElementById("audio");

const playButton = document.getElementById("playButton");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const volume = document.getElementById("volume");

const progress = document.getElementById("progress");

const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");

const songTitle = document.getElementById("songTitle");
const artist = document.getElementById("artist");
const vinyl = document.querySelector(".vinyl");

// 歌曲列表
const songs = [
  {
    title: "Song 1",
    artist: "Artist 1",
    file: "song.m4a"
  },

  {
    title: "Song 2",
    artist: "Artist 2",
    file: "song2.m4a"
  },

  {
    title: "Song 3",
    artist: "Artist 3",
    file: "song3.m4a"
  }
];


let currentSongIndex = 0;


// 加载歌曲
function loadSong(index) {
  const song = songs[index];

  audio.src = song.file;

  songTitle.textContent = song.title;
  artist.textContent = song.artist;
}


// 播放 / 暂停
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


// 下一首
nextButton.addEventListener("click", function () {

  currentSongIndex++;

  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }

  loadSong(currentSongIndex);

  audio.play();

  playButton.textContent = "⏸";
});


// 上一首
prevButton.addEventListener("click", function () {

  currentSongIndex--;

  if (currentSongIndex < 0) {
    currentSongIndex = songs.length - 1;
  }

  loadSong(currentSongIndex);

  audio.play();

  playButton.textContent = "⏸";
});


// 更新时间和进度条
audio.addEventListener("timeupdate", function () {

  if (!audio.duration) {
    return;
  }

  const percent = (audio.currentTime / audio.duration) * 100;

  progress.value = percent;

  currentTimeText.textContent = formatTime(audio.currentTime);

  durationText.textContent = formatTime(audio.duration);
});


// 拖动进度条
progress.addEventListener("input", function () {

  if (!audio.duration) {
    return;
  }

  const newTime = (progress.value / 100) * audio.duration;

  audio.currentTime = newTime;
});


// 一首播放结束后自动下一首
audio.addEventListener("ended", function () {

  currentSongIndex++;

  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }

  loadSong(currentSongIndex);

  audio.play();

  playButton.textContent = "⏸";
});


// 秒数转换成 3:25
function formatTime(seconds) {

  const minutes = Math.floor(seconds / 60);

  const secs = Math.floor(seconds % 60);

  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

//音量控制
volume.addEventListener("input", function () {
  audio.volume = volume.value;
});

// 初始加载第一首
loadSong(currentSongIndex);