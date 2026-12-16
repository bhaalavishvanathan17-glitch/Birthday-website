/**
 * Background Birthday Music Player
 * Synchronizes the top-right circular music toggle and the Vinyl Player card.
 */
export function initMusicPlayer(config) {
  const headerBtn = document.getElementById('header-music-btn');
  const playPauseBtn = document.getElementById('btn-play-pause');
  const prevBtn = document.getElementById('btn-prev');
  const nextBtn = document.getElementById('btn-next');
  const repeatBtn = document.getElementById('btn-repeat');
  const shuffleBtn = document.getElementById('btn-shuffle');
  const seekBar = document.getElementById('music-seek');
  const curTimeEl = document.getElementById('music-current-time');
  const totTimeEl = document.getElementById('music-total-time');
  const vinylWrap = document.getElementById('vinyl-disc');
  const statusEl = document.getElementById('music-status-msg');

  const audio = new Audio();
  audio.preload = 'metadata';
  audio.loop = true;

  let isAvailable = true;
  let isPlaying = false;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function syncUI() {
    headerBtn.classList.toggle('is-playing', isPlaying);
    playPauseBtn.classList.toggle('is-playing', isPlaying);
    vinylWrap.classList.toggle('is-spinning', isPlaying);
    headerBtn.setAttribute('aria-pressed', String(isPlaying));
    playPauseBtn.setAttribute('aria-pressed', String(isPlaying));
  }

  function disablePlayer(message) {
    isAvailable = false;
    isPlaying = false;
    syncUI();
    headerBtn.disabled = true;
    playPauseBtn.disabled = true;
    seekBar.disabled = true;
    statusEl.textContent = message;
  }

  audio.addEventListener('loadedmetadata', () => {
    totTimeEl.textContent = formatTime(audio.duration);
    statusEl.textContent = '';
  });

  audio.addEventListener('timeupdate', () => {
    curTimeEl.textContent = formatTime(audio.currentTime);
    if (audio.duration > 0) {
      seekBar.value = String((audio.currentTime / audio.duration) * 100);
    }
  });

  audio.addEventListener('ended', () => {
    if (!audio.loop) {
      isPlaying = false;
      syncUI();
    }
  });

  audio.addEventListener('error', () => {
    disablePlayer('Add an audio file at ' + config.musicPath + ' to enable music.');
  });

  audio.src = config.musicPath;

  async function togglePlay() {
    if (!isAvailable) return;
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      syncUI();
      return;
    }

    try {
      await audio.play();
      isPlaying = true;
      statusEl.textContent = '';
      syncUI();
    } catch {
      statusEl.textContent = 'Click again to play birthday music.';
    }
  }

  function restartSong() {
    if (!isAvailable) return;
    audio.currentTime = 0;
    if (!isPlaying) {
      togglePlay();
    }
  }

  headerBtn.addEventListener('click', togglePlay);
  playPauseBtn.addEventListener('click', togglePlay);
  prevBtn.addEventListener('click', restartSong);
  nextBtn.addEventListener('click', restartSong);

  repeatBtn.addEventListener('click', () => {
    audio.loop = !audio.loop;
    repeatBtn.classList.toggle('is-toggled', audio.loop);
  });

  shuffleBtn.addEventListener('click', () => {
    shuffleBtn.classList.toggle('is-toggled');
    if (isAvailable && audio.duration > 0) {
      audio.currentTime = Math.random() * Math.max(0, audio.duration - 4);
    }
  });

  seekBar.addEventListener('input', () => {
    if (!isAvailable || !audio.duration) return;
    audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
  });

  return { togglePlay };
}
