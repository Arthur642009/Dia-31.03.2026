import { db } from "./firebaseConfig.js";
import {
  ref,
  push,
  onChildAdded
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const ctx = document.getElementById("grafico").getContext("2d");

const btnStart = document.getElementById("btnStart");
const btnStop = document.getElementById("btnStop");

const tempAtualEl = document.getElementById("tempAtual");
const tempMediaEl = document.getElementById("tempMedia");
const tempMaxEl = document.getElementById("tempMax");
const tempMinEl = document.getElementById("tempMin");

let intervalo = null;
let listaTemperaturas = [];

// gráfico
const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [{
      label: "Temperatura (°C)",
      data: [],
      borderWidth: 2,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

const caminho = "temperaturas";

// 🔥 temperatura aleatória
function gerarTemperatura() {
  return (Math.random() * 15 + 20).toFixed(1);
}

// enviar pro Firebase
function enviarTemperatura() {
  const temp = gerarTemperatura();

  push(ref(db, caminho), {
    valor: temp,
    timestamp: Date.now()
  });
}

// START
btnStart.addEventListener("click", () => {
  if (!intervalo) {
    intervalo = setInterval(enviarTemperatura, 2000);
  }
});

// STOP
btnStop.addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
});

// tempo real
onChildAdded(ref(db, caminho), (snapshot) => {
  const dado = snapshot.val();

  const temp = Number(dado.valor);
  const hora = new Date(dado.timestamp).toLocaleTimeString();

  chart.data.labels.push(hora);
  chart.data.datasets[0].data.push(temp);

  listaTemperaturas.push(temp);

  const media = (listaTemperaturas.reduce((a, b) => a + b, 0) / listaTemperaturas.length).toFixed(1);
  const max = Math.max(...listaTemperaturas).toFixed(1);
  const min = Math.min(...listaTemperaturas).toFixed(1);

  tempAtualEl.textContent = temp + " °C";
  tempMediaEl.textContent = media + " °C";
  tempMaxEl.textContent = max + " °C";
  tempMinEl.textContent = min + " °C";

  if (chart.data.labels.length > 20) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }

  chart.update();
});

// 🔥 registrar service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js");
}