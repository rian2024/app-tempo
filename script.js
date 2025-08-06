const API_KEY = 'e06dfeb20821a44008dd483aea5fb86e'; // Substitua pela sua chave da OpenWeatherMap

const form = document.getElementById('form');
const cidadeInput = document.getElementById('cidade');
const card = document.getElementById('previsao');
const erro = document.getElementById('mensagem-erro');
const temaBtn = document.getElementById('toggle-tema');

// Elementos de dados
const nomeCidade = document.getElementById('nome-cidade');
const icone = document.getElementById('icone');
const descricao = document.getElementById('descricao');
const temp = document.getElementById('temp');
const sensacao = document.getElementById('sensacao');
const min = document.getElementById('min');
const max = document.getElementById('max');
const umidade = document.getElementById('umidade');
const vento = document.getElementById('vento');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cidade = cidadeInput.value.trim();
    if (cidade) {
        buscarTempo(cidade);
    }
});

temaBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    temaBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

async function buscarTempo(cidade) {
    erro.textContent = '';
    card.classList.add('oculto');

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${API_KEY}&units=metric&lang=pt_br`;
        const resp = await fetch(url);

        if (!resp.ok) throw new Error('Cidade não encontrada.');

        const data = await resp.json();

        nomeCidade.textContent = `${data.name}, ${data.sys.country}`;
        descricao.textContent = data.weather[0].description;
        temp.textContent = Math.round(data.main.temp);
        sensacao.textContent = Math.round(data.main.feels_like);
        min.textContent = Math.round(data.main.temp_min);
        max.textContent = Math.round(data.main.temp_max);
        umidade.textContent = data.main.humidity;
        vento.textContent = (data.wind.speed * 3.6).toFixed(1); // m/s para km/h

        const iconeCode = data.weather[0].icon;
        icone.src = `https://openweathermap.org/img/wn/${iconeCode}@2x.png`;
        icone.alt = data.weather[0].description;

        card.classList.remove('oculto');
    } catch (err) {
        erro.textContent = err.message;
    }
}
