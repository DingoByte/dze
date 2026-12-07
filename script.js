const startDate = new Date("2016-05-01");
const endDate = new Date("2028-04-30");

const currency = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR"
});
const percent = new Intl.NumberFormat("de-DE", {
  style: "percent",
  maximumFractionDigits: 1
});

const byId = (id) => document.getElementById(id);
const days = byId("days");
const hours = byId("hours");
const minutes = byId("minutes");
const progress = byId("service-progress");
const progressPercent = byId("progress-percent");

const benefits = [
  ["abfindung", 16853.35],
  ["bfd", 19000],
  ["ugb-75", 127970.28],
  ["ugb-100", 163123.74]
].map(([id, maximum]) => ({ current: byId(`${id}-current`), maximum }));

function updateDashboard() {
  const now = Date.now();
  const remainingMinutes = Math.max(0, Math.floor((endDate - now) / 60000));
  const serviceFraction = Math.min(1, Math.max(0, (now - startDate) / (endDate - startDate)));

  days.textContent = Math.floor(remainingMinutes / 1440);
  hours.textContent = String(Math.floor(remainingMinutes / 60) % 24).padStart(2, "0");
  minutes.textContent = String(remainingMinutes % 60).padStart(2, "0");

  progress.value = serviceFraction * 100;
  const formattedProgress = percent.format(serviceFraction);
  progress.setAttribute("aria-valuetext", formattedProgress);
  progressPercent.textContent = formattedProgress;

  for (const { current, maximum } of benefits) {
    current.textContent = currency.format(maximum * serviceFraction);
  }
}

updateDashboard();
setInterval(updateDashboard, 1000);
