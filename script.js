document.getElementById('searchBtn').addEventListener('click', async function() {
    const city = document.getElementById('cityInput').value;
    
    if (!city.trim()) {
        document.getElementById('weatherResult').innerHTML = `
            <div class="error">
                Введите название города
            </div>
        `;
        return;
    }
    
    console.log('Ищем погоду для:', city);
    // Вставьте ваш API ключ от OpenWeatherMap
    // Получите бесплатно: https://home.openweathermap.org/api_keys
    const API_KEY = 'ВСТАВЬТЕ_ВАШ_КЛЮЧ_ЗДЕСЬ';

    try {
        console.log('Делаем запрос к API...');
        
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`
        );
        
        const data = await response.json();
        console.log('Ответ API:', data);
      
        if (data.cod !== 200) {
            throw new Error(data.message);
        }
        
        console.log(`✅ Температура в ${data.name}:`, data.main.temp, '°C');
        
        document.getElementById('weatherResult').innerHTML = `
            <div class="weather-card">
                <h2>Погода в городе ${data.name}</h2>
                <div class="temp">${Math.round(data.main.temp)}°C</div>
                <div class="feels-like">Ощущается: ${Math.round(data.main.feels_like)}°C</div>
                <div class="description">${data.weather[0].description}</div>
                <div class="details">
                    <div>Влажность: ${data.main.humidity}%</div>
                    <div>Ветер: ${data.wind.speed} м/с</div>
                    <div>Давление: ${data.main.pressure} гПа</div>
                </div>
            </div>
        `;
        
    } catch (error) {
        console.log(' Ошибка:', error.message);
        
        let errorMessage = 'Произошла ошибка';
        
        if (error.message.includes('city not found') || error.message.includes('404')) {
            errorMessage = `Город "${city}" не найден. Проверьте написание.`;
        } else if (error.message.includes('Invalid API key')) {
            errorMessage = 'Проблема с API ключом. Обратитесь к разработчику.';
        } else if (error.message.includes('network') || !navigator.onLine) {
            errorMessage = 'Нет подключения к интернету. Проверьте соединение.';
        } else {
            errorMessage = `Ошибка: ${error.message}`;
        }
        
        document.getElementById('weatherResult').innerHTML = `
            <div class="error">
                 ${errorMessage}
            </div>
        `;
    }
});