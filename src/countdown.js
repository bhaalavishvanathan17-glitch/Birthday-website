/**
 * Live Birthday Countdown Timer
 * Updates Days, Hours, Minutes, and Seconds every second with smooth tick transitions.
 */
export function initCountdown(config) {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const boxesEl = document.getElementById('countdown-boxes');
  const reachedEl = document.getElementById('countdown-celebration-msg');

  const targetMs = new Date(config.birthdayDate).getTime();
  const prevValues = { d: '', h: '', m: '', s: '' };

  function setDigit(el, value, key) {
    const formatted = String(value).padStart(2, '0');
    if (prevValues[key] !== formatted) {
      prevValues[key] = formatted;
      el.textContent = formatted;
      el.classList.remove('is-ticking');
      // Force reflow to replay subtle tick animation
      void el.offsetWidth;
      el.classList.add('is-ticking');
    }
  }

  function update() {
    if (Number.isNaN(targetMs)) {
      reachedEl.textContent = config.celebrationReachedMessage;
      reachedEl.classList.remove('hidden');
      return;
    }

    const diff = targetMs - Date.now();
    if (diff <= 0) {
      setDigit(daysEl, 0, 'd');
      setDigit(hoursEl, 0, 'h');
      setDigit(minutesEl, 0, 'm');
      setDigit(secondsEl, 0, 's');
      boxesEl.classList.add('hidden');
      reachedEl.textContent = config.celebrationReachedMessage;
      reachedEl.classList.remove('hidden');
      return;
    }

    reachedEl.classList.add('hidden');
    boxesEl.classList.remove('hidden');

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    setDigit(daysEl, days, 'd');
    setDigit(hoursEl, hours, 'h');
    setDigit(minutesEl, minutes, 'm');
    setDigit(secondsEl, seconds, 's');
  }

  update();
  return window.setInterval(update, 1000);
}
