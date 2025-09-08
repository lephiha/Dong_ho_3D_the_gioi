const cities = [
    { name: 'Hà Nội', timezone: 'Asia/Ho_Chi_Minh', country: '🇻🇳' },
    { name: 'Tokyo', timezone: 'Asia/Tokyo', country: '🇯🇵' },
    { name: 'New York', timezone: 'America/New_York', country: '🇺🇸' },
    { name: 'London', timezone: 'Europe/London', country: '🇬🇧' },
    { name: 'Paris', timezone: 'Europe/Paris', country: '🇫🇷' },
    { name: 'Sydney', timezone: 'Australia/Sydney', country: '🇦🇺' },
    { name: 'Dubai', timezone: 'Asia/Dubai', country: '🇦🇪' },
    { name: 'Los Angeles', timezone: 'America/Los_Angeles', country: '🇺🇸' },
    { name: 'Moscow', timezone: 'Europe/Moscow', country: '🇷🇺' },
    { name: 'Singapore', timezone: 'Asia/Singapore', country: '🇸🇬' },
    { name: 'Seoul', timezone: 'Asia/Seoul', country: '🇰🇷' },
    { name: 'Bangkok', timezone: 'Asia/Bangkok', country: '🇹🇭' }
];

function createClock(city) {
    const clockCard = document.createElement('div');
    clockCard.className = 'clock-card';
    
    // Generate hour marks
    let hourMarksHTML = '<div class="hour-marks">';
    for (let i = 0; i < 12; i++) {
        const angle = i * 30;
        const isMajor = i % 3 === 0;
        hourMarksHTML += `<div class="hour-mark ${isMajor ? 'major' : ''}" style="transform: translateX(-50%) rotate(${angle}deg);"></div>`;
    }
    hourMarksHTML += '</div>';

    // Generate numbers
    let numbersHTML = '';
    for (let i = 1; i <= 12; i++) {
        const angle = (i * 30 - 90) * Math.PI / 180;
        const x = 75 * Math.cos(angle) + 100;
        const y = 75 * Math.sin(angle) + 100;
        numbersHTML += `<div class="number" style="left: ${x}px; top: ${y}px;">${i}</div>`;
    }

    clockCard.innerHTML = `
        <div class="weather-icon" id="weather-${city.name.replace(' ', '')}">☀️</div>
        <div class="city-name">${city.country} ${city.name}</div>
        <div class="timezone">${city.timezone}</div>
        <div class="clock-container">
            <div class="clock">
                ${hourMarksHTML}
                ${numbersHTML}
                <div class="hand hour-hand" id="hour-${city.name.replace(' ', '')}"></div>
                <div class="hand minute-hand" id="minute-${city.name.replace(' ', '')}"></div>
                <div class="hand second-hand" id="second-${city.name.replace(' ', '')}"></div>
            </div>
        </div>
        <div class="digital-time" id="digital-${city.name.replace(' ', '')}"></div>
        <div class="date-info" id="date-${city.name.replace(' ', '')}"></div>
    `;
    
    return clockCard;
}

function updateClock(city) {
    const now = new Date();
    const cityTime = new Date(now.toLocaleString("en-US", {timeZone: city.timezone}));
    
    const hours = cityTime.getHours();
    const minutes = cityTime.getMinutes();
    const seconds = cityTime.getSeconds();
    
    const cityId = city.name.replace(' ', '');
    
    // Update hands
    const hourHand = document.getElementById(`hour-${cityId}`);
    const minuteHand = document.getElementById(`minute-${cityId}`);
    const secondHand = document.getElementById(`second-${cityId}`);
    
    if (hourHand && minuteHand && secondHand) {
        const hourDeg = (hours % 12) * 30 + minutes * 0.5;
        const minuteDeg = minutes * 6 + seconds * 0.1;
        const secondDeg = seconds * 6;
        
        hourHand.style.transform = `rotate(${hourDeg}deg)`;
        minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
        secondHand.style.transform = `rotate(${secondDeg}deg)`;
    }
    
    // Update digital time
    const digitalTime = document.getElementById(`digital-${cityId}`);
    if (digitalTime) {
        digitalTime.textContent = cityTime.toLocaleTimeString('vi-VN');
    }
    
    // Update date
    const dateInfo = document.getElementById(`date-${cityId}`);
    if (dateInfo) {
        dateInfo.textContent = cityTime.toLocaleDateString('vi-VN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    // Update weather icon based on time
    const weatherIcon = document.getElementById(`weather-${cityId}`);
    if (weatherIcon) {
        if (hours >= 6 && hours < 12) {
            weatherIcon.textContent = '🌅'; // Morning
        } else if (hours >= 12 && hours < 18) {
            weatherIcon.textContent = '☀️'; // Day
        } else if (hours >= 18 && hours < 21) {
            weatherIcon.textContent = '🌇'; // Evening
        } else {
            weatherIcon.textContent = '🌙'; // Night
        }
    }
}

function updateBackgroundTheme() {
    const now = new Date();
    const vnTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Ho_Chi_Minh"}));
    const hours = vnTime.getHours();
    
    const body = document.body;
    body.className = ''; // Reset classes
    
    if (hours >= 5 && hours < 12) {
        body.classList.add('morning');
    } else if (hours >= 12 && hours < 17) {
        body.classList.add('day');
    } else if (hours >= 17 && hours < 20) {
        body.classList.add('evening');
    } else {
        body.classList.add('night');
    }
}

// Initialize clocks
function init() {
    const clocksGrid = document.getElementById('clocksGrid');
    
    cities.forEach(city => {
        const clockElement = createClock(city);
        clocksGrid.appendChild(clockElement);
    });
    
    // Update clocks immediately
    cities.forEach(updateClock);
    updateBackgroundTheme();
    
    // Update every second
    setInterval(() => {
        cities.forEach(updateClock);
    }, 1000);
    
    // Update background theme every minute
    setInterval(updateBackgroundTheme, 60000);
}

// Start when page loads
document.addEventListener('DOMContentLoaded', init);