// --- SIMULASI API KEY (dalam dunia nyata, ini akan menjadi kunci API cuaca Anda) ---
const SIMULATED_API_KEY = "1234567890"; 
// Ganti ini dengan KUNCI API nyata jika Anda ingin menjalankannya secara online

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const weatherResultDiv = document.querySelector('.weather-result');

// Fungsi utama yang dipicu saat tombol diklik
searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        // Panggil fungsi untuk mengambil data (simulasi)
        fetchWeatherData(city);
    } else {
        displayError("Mohon masukkan nama kota.");
    }
});

// Fungsi yang disimulasikan untuk "mengambil" data cuaca
// AI menyarankan simulasi ini karena API Key nyata sensitif dan tidak bisa diberikan.
function fetchWeatherData(city) {
    // Tampilkan pesan loading
    weatherResultDiv.innerHTML = '<p>Mencari data cuaca untuk ' + city + '...</p>';

    // Simulasikan penundaan jaringan (2 detik)
    setTimeout(() => {
        // Logika sederhana untuk menghasilkan cuaca berdasarkan input
        const lowerCaseCity = city.toLowerCase();
        
        let temperature, condition, iconClass;
        
        if (lowerCaseCity.includes("jakarta") || lowerCaseCity.includes("surabaya")) {
            temperature = (Math.random() * (34 - 28) + 28).toFixed(1);
            condition = "Cerah Berawan";
            iconClass = "fas fa-cloud-sun";
        } else if (lowerCaseCity.includes("bandung") || lowerCaseCity.includes("malang")) {
            temperature = (Math.random() * (26 - 20) + 20).toFixed(1);
            condition = "Hujan Ringan";
            iconClass = "fas fa-cloud-showers-heavy";
        } else if (lowerCaseCity.includes("london") || lowerCaseCity.includes("berlin")) {
            temperature = (Math.random() * (15 - 5) + 5).toFixed(1);
            condition = "Berawan dan Dingin";
            iconClass = "fas fa-snowflake";
        } else if (Math.random() > 0.8) { // 20% kemungkinan kota tidak ditemukan
            displayError(`Data cuaca untuk **${city}** tidak ditemukan dalam simulasi ini.`);
            return;
        } else {
            // Cuaca acak untuk kota lainnya
            temperature = (Math.random() * (30 - 25) + 25).toFixed(1);
            condition = "Cerah";
            iconClass = "fas fa-sun";
        }
        
        const data = {
            city: city.toUpperCase(),
            temp: temperature,
            condition: condition,
            humidity: (Math.random() * (90 - 50) + 50).toFixed(0),
            windSpeed: (Math.random() * (20 - 5) + 5).toFixed(1)
        };
        
        displayWeather(data, iconClass);

    }, 2000); // 2000 ms = 2 detik simulasi loading
}

// Fungsi untuk menampilkan hasil cuaca
function displayWeather(data, iconClass) {
    weatherResultDiv.innerHTML = `
        <h2>Cuaca di ${data.city}</h2>
        <i class="${iconClass}" style="font-size: 50px; color: #f39c12; margin: 10px 0;"></i>
        <p>Suhu: **${data.temp}°C**</p>
        <p>Kondisi: **${data.condition}**</p>
        <p>Kelembaban: ${data.humidity}%</p>
        <p>Kecepatan Angin: ${data.windSpeed} km/jam</p>
    `;
}

// Fungsi untuk menampilkan pesan error
function displayError(message) {
    weatherResultDiv.innerHTML = `<p class="error-message">Error: ${message}</p>`;
}