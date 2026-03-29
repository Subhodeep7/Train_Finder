// ── Allow Enter key to trigger search ──
document.querySelectorAll('input').forEach(el =>
  el.addEventListener('keydown', e => { if (e.key === 'Enter') searchTrains(); })
);

// ── Swap source and destination codes ──
function swapCodes() {
  const src = document.getElementById('src');
  const dst = document.getElementById('dst');
  [src.value, dst.value] = [dst.value, src.value];
}

// ── Calculate journey duration ──
function calcDuration(dep, arr) {
  const [dh, dm] = dep.split(':').map(Number);
  let [ah, am] = arr.split(':').map(Number);
  let mins = (ah * 60 + am) - (dh * 60 + dm);
  if (mins < 0) mins += 24 * 60;
  const h = Math.floor(mins / 60), m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

// ── Format 24h time to 12h AM/PM ──
function formatTime(t) {
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hr = h % 12 || 12;
  return `${String(hr).padStart(2,'0')}:${String(m).padStart(2,'0')} <span style="font-size:0.55em;letter-spacing:1px">${ampm}</span>`;
}

// ── Show error message ──
function showError(msg) {
  const el = document.getElementById('errorMsg');
  el.innerHTML = '⚠ ' + msg;
  el.classList.add('visible');
}

// ── Render train result cards ──
function renderResults(data, src, dst) {
  const results = document.getElementById('results');

  if (!Array.isArray(data) || data.length === 0) {
    results.innerHTML = `
      <div class="no-results">
        <div class="icon">🔍</div>
        <h3>No Trains Found</h3>
        <p>No routes available from ${src} to ${dst}. Try a different pair.</p>
      </div>`;
    return;
  }

  const header = `
    <div class="results-header">
      <span class="results-label">Available Trains</span>
      <span class="results-count">${data.length} route${data.length > 1 ? 's' : ''} found</span>
    </div>`;

  const cards = data.map((item, i) => {
    const duration = calcDuration(item.departureTime, item.arrivalTime);
    return `
      <div class="train-card" style="animation-delay:${i * 0.07}s">
        <div class="train-top">
          <div>
            <div class="train-name">${item.train.trainName}</div>
            <div class="train-number"># ${item.train.trainNumber}</div>
          </div>
          <span class="badge">Available</span>
        </div>

        <div class="journey">
          <div class="station">
            <div class="station-time">${formatTime(item.departureTime)}</div>
            <div class="station-name">${item.source.stationName}</div>
            <div class="station-code">${item.source.stationCode}</div>
          </div>

          <div class="track-vis">
            <div class="duration-label">${duration}</div>
            <div class="track-line">
              <div class="track-dot"></div>
              <div class="track-rail"></div>
              <div class="track-loco">🚆</div>
              <div class="track-rail"></div>
              <div class="track-dot"></div>
            </div>
            <div class="duration-label">direct</div>
          </div>

          <div class="station destination">
            <div class="station-time">${formatTime(item.arrivalTime)}</div>
            <div class="station-name">${item.destination.stationName}</div>
            <div class="station-code">${item.destination.stationCode}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  results.innerHTML = header + cards;
}

// ── Main search function ──
async function searchTrains() {
  const src = document.getElementById('src').value.trim().toUpperCase();
  const dst = document.getElementById('dst').value.trim().toUpperCase();
  const btn = document.getElementById('searchBtn');
  const status = document.getElementById('status');
  const errorEl = document.getElementById('errorMsg');
  const results = document.getElementById('results');

  if (!src || !dst) {
    showError('Please enter both source and destination station codes.');
    return;
  }

  if (src === dst) {
    showError('Source and destination stations cannot be the same.');
    return;
  }

  // Reset state
  errorEl.classList.remove('visible');
  errorEl.textContent = '';
  status.classList.add('visible');
  btn.disabled = true;
  results.innerHTML = '';

  try {
    const url = `http://localhost:8086/search/by-code?sourceCode=${src}&destinationCode=${dst}`;
    const res = await fetch(url);

    if (!res.ok) throw new Error(`Server responded with status ${res.status}`);

    const data = await res.json();
    status.classList.remove('visible');
    btn.disabled = false;
    renderResults(data, src, dst);
  } catch (err) {
    status.classList.remove('visible');
    btn.disabled = false;
    showError(`Could not connect to the API. Make sure the server is running at localhost:8086.<br><small style="opacity:0.6">${err.message}</small>`);
    results.innerHTML = '';
  }
}