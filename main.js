// Acceder a la variable de entorno protegida en Vite
const API_KEY = "e8bd9f0378639545f89b229ec730f0cb";

// Elementos del DOM
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherContainer = document.getElementById('weatherContainer');

// Evento: Click en el botón de búsqueda
searchBtn.addEventListener('click', getWeather);

// Evento: Tecla 'Enter' en el input
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
});

async function getWeather() {
    const city = cityInput.value.trim();
    
    if (city === '') {
        alert('⚠️ Por favor, ingresa el nombre de una ciudad.');
        return;
    }

    try {
        // Fetch a la API de OpenWeatherMap (unidades métricas y en español)
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`);
        
        if (!response.ok) {
            throw new Error('Ciudad no encontrada');
        }

        const data = await response.json();
        createWeatherCard(data);
        cityInput.value = ''; // Limpiar input tras éxito

    } catch (error) {
        alert(`❌ Error: ${error.message}. Verifica el nombre de la ciudad.`);
    }
}

function createWeatherCard(data) {
    // Extraer datos necesarios
    const { name, sys, main, weather } = data;
    const temp = Math.round(main.temp);
    const description = weather[0].description;
    const iconCode = weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`; // @4x para icono grande

    // Crear div de la tarjeta
    const card = document.createElement('div');
    card.classList.add('weather-card', 'd-flex', 'flex-column', 'align-items-center', 'text-center');

    // Construir contenido HTML de la tarjeta
    card.innerHTML = `
        <button class="close-btn"><i class="fa-solid fa-xmark"></i></button>
        <h4 class="mt-2 neon-text">${name}, ${sys.country}</h4>
        <img src="${iconUrl}" alt="Clima" class="weather-icon">
        <h2 class="display-5 fw-bold neon-text">${temp}°C 🌡️</h2>
        <p class="text-capitalize fs-5 mb-0">${description}</p>
    `;

    // Agregar funcionalidad al botón de cerrar de esta tarjeta específica
    card.querySelector('.close-btn').addEventListener('click', () => {
        card.remove();
    });

    // Agregar la tarjeta al inicio del contenedor
    weatherContainer.prepend(card);
}