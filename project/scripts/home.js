const apiKey = '3489e8eed52f83c52398d5a4cf0592b0';
const lat = -33.4489; 
const lon = -70.6693;


const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

async function fetchWeather() {
    const currentContainer = document.querySelector('#weather-current');
    const forecastContainer = document.querySelector('#weather-forecast');

    try {
        const [currentRes, forecastRes] = await Promise.all([
            fetch(currentWeatherUrl),
            fetch(forecastUrl)
        ]);

        if (!currentRes.ok || !forecastRes.ok) {
            throw new Error('Weather data unavailable');
        }

        const currentData = await currentRes.json();
        const forecastData = await forecastRes.json();

        
        const iconCode = currentData.weather[0].icon;
        const iconsrc = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        const desc = currentData.weather[0].description;
        const capitalizedDesc = desc.charAt(0).toUpperCase() + desc.slice(1);
        const temp = Math.round(currentData.main.temp);

        currentContainer.innerHTML = `
            <img src="${iconsrc}" alt="${desc}" width="60" height="60">
            <div>
                <p class="weather-temp">${temp}&deg;C</p>
                <p>${capitalizedDesc} &bull; Wind: ${Math.round(currentData.wind.speed * 3.6)} km/h</p>
            </div>
        `;

        const dailyList = forecastData.list.filter(item => item.dt_txt.includes('12:00:00')).slice(0, 3);
        
        forecastContainer.innerHTML = '<h3>3-Day Riding Forecast</h3>';
        dailyList.forEach(day => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const dayTemp = Math.round(day.main.temp);
            const dayDesc = day.weather[0].main;

            forecastContainer.innerHTML += `
                <div class="forecast-day">
                    <strong>${dayName}</strong>
                    <span>${dayDesc}</span>
                    <span><strong>${dayTemp}&deg;C</strong></span>
                </div>
            `;
        });
    } catch (error) {
        console.error('Weather Fetch Error:', error);
        currentContainer.innerHTML = `<p>Santiago Weather: 24&deg;C &bull; Clear Sky (Great for riding!)</p>`;
    }
}

async function loadFeaturedScooters() {
    const container = document.querySelector('#featured-scooters');
    if (!container) return;

    try {
        const response = await fetch('data/scooters.json');
        if (!response.ok) throw new Error('Failed to load scooters.json');

        const scooters = await response.json();
        
        const shuffled = [...scooters].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 3);

        container.innerHTML = selected.map(scooter => `
            <article class="scooter-card">
                <img src="${scooter.image}" alt="${scooter.name}" loading="lazy" width="300" height="180">
                <span class="badge-tier">${scooter.category}</span>
                <h3>${scooter.name}</h3>
                <ul class="scooter-specs">
                    <li><strong>Max Range:</strong> ${scooter.range}</li>
                    <li><strong>Top Speed:</strong> ${scooter.top_speed}</li>
                    <li><strong>Approx. Price:</strong> ${scooter.price_clp}</li>
                </ul>
                <a href="models.html" class="details-btn" style="text-align:center; text-decoration:none;">See Full Specs</a>
            </article>
        `).join('');
    } catch (error) {
        console.error('Featured Scooters Error:', error);
        container.innerHTML = '<p>Unable to load featured models at this time.</p>';
    }
}

fetchWeather();
loadFeaturedScooters();
