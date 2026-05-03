// Basic digital clocks for multiple time zones
const defaultZones = [
  'Local',
  'UTC',
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Asia/Tokyo',
  'Asia/Kolkata',
  'Australia/Sydney'
];

const tzSelect = document.getElementById('tz-select');
const addBtn = document.getElementById('add-btn');
const clocksContainer = document.getElementById('clocks');
const localTzSpan = document.getElementById('local-tz');
const tzCustom = document.getElementById('tz-custom');

const detectedLocal = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
localTzSpan.textContent = detectedLocal;

// Populate select with common IANA timezones (excludes 'Local' special entry)
const commonZones = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Asia/Kolkata',
  'Asia/Dubai',
  'Australia/Sydney',
  'Pacific/Auckland'
];

commonZones.forEach(tz => {
  const opt = document.createElement('option');
  opt.value = tz;
  opt.textContent = tz;
  tzSelect.appendChild(opt);
});

let clocks = []; // {tz, el}

function formatTimeForTZ(date, tz) {
  try {
    const time = date.toLocaleTimeString([], { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const day = date.toLocaleDateString([], { timeZone: tz, weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
    return { time, day, valid: true };
  } catch (e) {
    return { time: 'Invalid timezone', day: '', valid: false };
  }
}

function createClockElement(tz) {
  const container = document.createElement('div');
  container.className = 'clock';

  const removeBtn = document.createElement('button');
  removeBtn.className = 'remove';
  removeBtn.textContent = '×';
  removeBtn.title = 'Remove clock';
  container.appendChild(removeBtn);

  const title = document.createElement('div');
  title.className = 'tz';
  title.textContent = tz === 'Local' ? `${detectedLocal} (Local)` : tz;
  container.appendChild(title);

  const timeEl = document.createElement('div');
  timeEl.className = 'time';
  timeEl.textContent = '--:--:--';
  container.appendChild(timeEl);

  const dateEl = document.createElement('div');
  dateEl.className = 'date';
  container.appendChild(dateEl);

  removeBtn.addEventListener('click', () => {
    clocks = clocks.filter(c => c.el !== container);
    container.remove();
  });

  return { container, timeEl, dateEl, title };
}

function addClock(tz) {
  // avoid duplicate tz entries
  if (clocks.some(c => c.tz === tz)) return;
  const el = createClockElement(tz);
  clocksContainer.appendChild(el.container);
  clocks.push({ tz, el: el.container, timeEl: el.timeEl, dateEl: el.dateEl });

  // immediately update this clock
  updateClockFor({ tz, timeEl: el.timeEl, dateEl: el.dateEl });
}

function updateClockFor(clock) {
  const now = new Date();
  const { time, day, valid } = formatTimeForTZ(now, clock.tz === 'Local' ? detectedLocal : clock.tz);
  clock.timeEl.textContent = time;
  clock.dateEl.textContent = valid ? day : 'Invalid timezone';
}

function tick() {
  clocks.forEach(updateClockFor);
}

// Add default clocks
defaultZones.forEach(z => addClock(z));

// wire add button
addBtn.addEventListener('click', () => {
  const custom = tzCustom.value.trim();
  const selected = tzSelect.value;
  const tz = custom || selected;
  if (!tz) return;
  addClock(tz);
  tzCustom.value = '';
});

// allow Enter to add from custom input
tzCustom.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addBtn.click();
});

// start timer
setInterval(tick, 1000);
// one immediate tick so UI isn't blank
tick();
