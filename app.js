const targetDate = new Date("2026-06-02T08:00:00-07:00");

const countdownParts = {
  days: document.querySelector('[data-countdown-part="days"]'),
  hours: document.querySelector('[data-countdown-part="hours"]'),
  minutes: document.querySelector('[data-countdown-part="minutes"]'),
  seconds: document.querySelector('[data-countdown-part="seconds"]'),
};

const statusElement = document.querySelector("[data-status]");
const timeFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Los_Angeles",
  timeZoneName: "short",
});

function pad(value) {
  return String(value).padStart(2, "0");
}

function renderCountdown() {
  const now = new Date();
  const remainingMilliseconds = targetDate.getTime() - now.getTime();

  if (remainingMilliseconds <= 0) {
    countdownParts.days.textContent = "00";
    countdownParts.hours.textContent = "00";
    countdownParts.minutes.textContent = "00";
    countdownParts.seconds.textContent = "00";
    statusElement.textContent = "Microsoft Build 2026 is underway in San Francisco and online.";
    document.title = "Microsoft Build 2026 is live";
    return;
  }

  const totalSeconds = Math.floor(remainingMilliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownParts.days.textContent = String(days);
  countdownParts.hours.textContent = pad(hours);
  countdownParts.minutes.textContent = pad(minutes);
  countdownParts.seconds.textContent = pad(seconds);
  statusElement.textContent = `Counting down to ${timeFormatter.format(targetDate)}.`;
  document.title = `${days}d ${pad(hours)}h ${pad(minutes)}m to Build 2026`;
}

renderCountdown();
setInterval(renderCountdown, 1000);