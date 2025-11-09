// script.js


alert('Script cargado correctamente');
console.log('API Key:', API_KEY);

const input = document.getElementById("ciudadInput");
const boton = document.getElementById("buscarBtn");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", buscarClima);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") buscarClima();
});

async function buscarClima() {
    console.log('por la verga el david');
  const ciudad = input.value.trim();
  if (!ciudad) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`;

  try {
    const res = await fetch(url);
    console.log(res);
    if (!res.ok) throw new Error("Ciudad no encontrada");
    const data = await res.json();
    mostrarClima(data);
  } catch (err) {
    resultado.style.display = "block";
    resultado.innerHTML = `<p>⚠️ ${err.message}</p>`;
  }
}

function mostrarClima(data) {
  const { name, main, weather } = data;
  resultado.style.display = "block";
  resultado.innerHTML = `
    <h2>${name}</h2>
    <p>${weather[0].description}</p>
    <h3>${main.temp.toFixed(1)}°C</h3>
  `;
}
