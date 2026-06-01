// -- Elements --
const setupEl = document.getElementById('setup');
const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const shiftLengthInput = document.getElementById('shift-length');
const startTimeInput = document.getElementById('start-time');
const timeLeftEl = document.getElementById('time-left');
const percentDoneEl = document.getElementById('percent-done');
const endTimeEl = document.getElementById('end-time');
const elapsedEl = document.getElementById('elapsed');
const ring = document.getElementById('ring');

const CIRCUMFERENCE = 565;
let interval = null;

// -- Format seconds into HH:MM:SS --
function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// -- Format elapsed time into HH:MM --
function formatElapsed(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) /60);
    return `${h}:${String(m).padStart(2, '0')}`;
}

// -- Update the ring progress --
function updateRing(percent) {
    const offset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;
    ring.style.strokeDashoffset = offset;
}

// -- Start button clicked --
startBtn.addEventListener('click', () => {
    const shiftHours = parseInt(shiftLengthInput.value);
    const startTimeValue = startTimeInput.value;

    if (!startTimeValue || isNaN(shiftHours)) {
        alert('Please enter a valid shift length and start time.');
        return;
    }

    // Build start and end Date object for today
    const [startHour, startMin] = startTimeValue.split(':').map(Number);
    const now = new Date();
    const start = new Date();
    start.setHours(startHour, startMin, 0, 0);

    const totalSeconds = shiftHours * 3600;
    const end = new Date(start.getTime() + totalSeconds * 1000);

    // Format end time display
    const endHour = String(end.getHours()).padStart(2, '0');
    const endMin = String(end.getMinutes()).padStart(2, '0');
    endTimeEl.textContent = `${endHour}:${endMin}`;

    //Switch views
    setupEl.style.display = 'none';
    timerEl.style.display = 'block';

    // Tick ever second
    function tick() {
        const now = new Date();
        const elapsedSeconds = Math.floor((now - start) / 1000);
        const remaining = totalSeconds - elapsedSeconds;

        if (remaining <= 0) {
            clearInterval(interval);
            timeLeftEl.textContent = '00:00:00';
            percentDoneEl.textContent = '100%';
            elapsedEl.textContent = formatElapsed(totalSeconds);
            updateRing(100);
            timeLeftEl.style.color = '#2ecc71';
            return;
        }

        const percent = Math.floor((elapsedSeconds / totalSeconds) * 100);
        timeLeftEl.textContent = formatTime(remaining);
        percentDoneEl.textContent = `${percent}%`;
        elapsedEl.textContent = formatElapsed(elapsedSeconds);
        updateRing(percent);
    }

    tick();
    interval = setInterval(tick, 1000);
});

// -- Reset button --
resetBtn.addEventListener('click', () => {
    clearInterval(interval);
    timerEl.style.display = 'none';
    setupEl.style.display = 'flex';
    timeLeftEl.style.color = '#f0f0f0';
    updateRing(0);
});