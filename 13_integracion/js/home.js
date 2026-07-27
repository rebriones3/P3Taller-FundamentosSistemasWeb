const API_PAISES = "https://countries.dev/countries";
const API_CLIMA = "https://api.open-meteo.com/v1/forecast";

const nombreSesion = document.getElementById("nombreSesion");
const btnCerrarSesion = document.getElementById("btnCerrarSesion");

const kpiPaises = document.getElementById("kpiPaises");
const kpiUltimoPais = document.getElementById("kpiUltimoPais");
const kpiCiudad = document.getElementById("kpiCiudad");
const kpiTemperatura = document.getElementById("kpiTemperatura");

const selectPais = document.getElementById("selectPais");
const btnGuardarPais = document.getElementById("btnGuardarPais");
const resultadoPais = document.getElementById("resultadoPais");

const selectCiudad = document.getElementById("selectCiudad");
const btnConsultarClima = document.getElementById("btnConsultarClima");
const resultadoClima = document.getElementById("resultadoClima");

const campoMensaje = document.getElementById("campoMensaje");
const estadoMensaje = document.getElementById("estadoMensaje");

const btnSweet = document.getElementById("btnSweet");
const btnToast = document.getElementById("btnToast");

const btnActualizarGrafico = document.getElementById("btnActualizarGrafico");
const datosSession = document.getElementById("datosSession");
const datosLocal = document.getElementById("datosLocal");
const btnGuardarLocal = document.getElementById("btnGuardarLocal");
const btnLimpiarLocal = document.getElementById("btnLimpiarLocal");
const btnVerStorage = document.getElementById("btnVerStorage");

let paises = [];
let temporizador;
let graficoPractica;

document.addEventListener("DOMContentLoaded", iniciarPagina);

function iniciarPagina() {
  const usuario = sessionStorage.getItem("usuarioActivo");
  if (!usuario) {
    window.location.href = "index.html";
    return;
  }
  nombreSesion.textContent = usuario;
  cargarPaises();
  crearGrafico();
  actualizarStorageEnPantalla();
  actualizarKpis();
}

btnCerrarSesion.addEventListener("click", function() {
  sessionStorage.removeItem("usuarioActivo");
  window.location.href = "index.html";
});

btnGuardarPais.addEventListener("click", function() {
  const codigo = selectPais.value;
  if (codigo === "") {
    mostrarToast("Seleccione un país antes de guardar.");
    return;
  }
  const pais = paises.find(p => p.alpha2Code === codigo);
  localStorage.setItem("nacionalidad", codigo);
  localStorage.setItem("nacionalidadNombre", pais ? pais.name : codigo);
  mostrarPaisSeleccionado();
  actualizarKpis();
  actualizarStorageEnPantalla();
  mostrarToast("Nacionalidad guardada correctamente.");
});

btnConsultarClima.addEventListener("click", function() {
  consultarClima();
});

campoMensaje.addEventListener("input", function() {
  estadoMensaje.textContent = "Escribiendo...";
  clearTimeout(temporizador);
  temporizador = setTimeout(function() {
    estadoMensaje.textContent = "";
  }, 1000);
});

btnSweet.addEventListener("click", function() {
  Swal.fire({
    icon: "question",
    title: "¿Confirma la acción?",
    text: "Este es un ejemplo de confirmación con SweetAlert2.",
    showCancelButton: true,
    confirmButtonText: "Sí, confirmar",
    cancelButtonText: "Cancelar"
  }).then(function(resultado) {
    if (resultado.isConfirmed) {
      mostrarToast("Acción confirmada con SweetAlert2.");
    }
  });
});

btnToast.addEventListener("click", function() {
  mostrarToast("Esta es una notificación de práctica con Toastify.");
});

btnActualizarGrafico.addEventListener("click", function() {
  actualizarGraficoAleatorio();
});

btnGuardarLocal.addEventListener("click", function() {
  const fecha = new Date().toLocaleTimeString();
  localStorage.setItem("datoPrueba", `Dato guardado a las ${fecha}`);
  actualizarStorageEnPantalla();
  mostrarToast("Dato de prueba guardado en localStorage.");
});

btnLimpiarLocal.addEventListener("click", function() {
  localStorage.clear();
  actualizarStorageEnPantalla();
  actualizarKpis();
  mostrarToast("localStorage limpiado.");
});

btnVerStorage.addEventListener("click", function() {
  actualizarStorageEnPantalla();
});

function codigoABandera(alpha2Code) {
  if (!alpha2Code) return "🏳️";
  const puntosCodigo = alpha2Code
    .toUpperCase()
    .split("")
    .map(letra => 127397 + letra.charCodeAt(0));
  return String.fromCodePoint(...puntosCodigo);
}

async function cargarPaises() {
  try {
    const respuesta = await fetch(API_PAISES);
    if (!respuesta.ok) {
      throw new Error("No se pudo obtener el listado de países");
    }
    const datos = await respuesta.json();
    paises = Array.isArray(datos) ? datos : (datos.countries || datos.data || []);
    paises.sort((a, b) => a.name.localeCompare(b.name));
    selectPais.innerHTML = '<option value="">Seleccione...</option>';
    for (const pais of paises) {
      const opcion = document.createElement("option");
      opcion.value = pais.alpha2Code;
      opcion.textContent = `${codigoABandera(pais.alpha2Code)} ${pais.name}`;
      selectPais.appendChild(opcion);
    }
    kpiPaises.textContent = paises.length;
    if (localStorage.getItem("nacionalidad")) {
      selectPais.value = localStorage.getItem("nacionalidad");
      mostrarPaisSeleccionado();
    }
  } catch (error) {
    console.error("Error al cargar países:", error);
    selectPais.innerHTML = '<option value="">No se pudo cargar la lista</option>';
    resultadoPais.innerHTML = '<p class="text-danger">No se pudo consultar la API de países.</p>';
  }
}

function mostrarPaisSeleccionado() {
  const codigo = selectPais.value;
  const pais = paises.find(p => p.alpha2Code === codigo);
  if (!pais) {
    resultadoPais.innerHTML = "";
    return;
  }
  kpiUltimoPais.textContent = pais.name;
  resultadoPais.innerHTML = `
    <div class="country-card">
      <div class="flag-view mb-2">${codigoABandera(pais.alpha2Code)}</div>
      <h3 class="h5">${pais.name}</h3>
      <p class="mb-1"><strong>Capital:</strong> ${pais.capital || "No disponible"}</p>
      <p class="mb-1"><strong>Región:</strong> ${pais.region || "No disponible"}</p>
      <p class="mb-0"><strong>Población:</strong> ${(pais.population || 0).toLocaleString()}</p>
    </div>
  `;
}

async function consultarClima() {
  const [latitud, longitud, ciudad] = selectCiudad.value.split(",");
  resultadoClima.innerHTML = '<p class="text-muted">Consultando clima...</p>';
  try {
    const url = `${API_CLIMA}?latitude=${latitud}&longitude=${longitud}&current_weather=true`;
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error("No se pudo obtener el clima");
    }
    const datos = await respuesta.json();
    const clima = datos.current_weather;
    resultadoClima.innerHTML = `
      <div class="weather-card">
        <h3 class="h5">${ciudad}</h3>
        <p class="mb-1"><strong>Temperatura:</strong> ${clima.temperature} °C</p>
        <p class="mb-1"><strong>Velocidad del viento:</strong> ${clima.windspeed} km/h</p>
        <p class="mb-0"><strong>Hora de la medición:</strong> ${clima.time}</p>
      </div>
    `;
    localStorage.setItem("ultimaCiudad", ciudad);
    localStorage.setItem("ultimaTemperatura", `${clima.temperature} °C`);
    actualizarKpis();
    actualizarStorageEnPantalla();
  } catch (error) {
    console.error("Error al consultar el clima:", error);
    resultadoClima.innerHTML = '<p class="text-danger">No se pudo consultar la API de clima.</p>';
  }
}

function crearGrafico() {
  const contexto = document.getElementById("graficoPractica").getContext("2d");
  graficoPractica = new Chart(contexto, {
    type: "bar",
    data: {
      labels: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
      datasets: [{
        label: "Valores de práctica",
        data: [12, 19, 8, 15, 10],
        backgroundColor: "#1d4ed8"
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

function actualizarGraficoAleatorio() {
  const nuevosValores = graficoPractica.data.labels.map(() => Math.floor(Math.random() * 20) + 1);
  graficoPractica.data.datasets[0].data = nuevosValores;
  graficoPractica.update();
}

function actualizarStorageEnPantalla() {
  let textoSession = "";
  for (let i = 0; i < sessionStorage.length; i++) {
    const clave = sessionStorage.key(i);
    textoSession += `${clave}: ${sessionStorage.getItem(clave)}\n`;
  }
  datosSession.textContent = textoSession || "sessionStorage está vacío.";

  let textoLocal = "";
  for (let i = 0; i < localStorage.length; i++) {
    const clave = localStorage.key(i);
    textoLocal += `${clave}: ${localStorage.getItem(clave)}\n`;
  }
  datosLocal.textContent = textoLocal || "localStorage está vacío.";
}

function actualizarKpis() {
  kpiUltimoPais.textContent = localStorage.getItem("nacionalidad")
    ? `${codigoABandera(localStorage.getItem("nacionalidad"))} ${localStorage.getItem("nacionalidadNombre")}`
    : "-";
  kpiCiudad.textContent = localStorage.getItem("ultimaCiudad") || "-";
  kpiTemperatura.textContent = localStorage.getItem("ultimaTemperatura") || "-";
}

function mostrarToast(mensaje) {
  Toastify({
    text: mensaje,
    duration: 2000,
    gravity: "top",
    position: "right",
    style: { background: "#1d4ed8" }
  }).showToast();
}