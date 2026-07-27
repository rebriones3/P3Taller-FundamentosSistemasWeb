const formLogin = document.getElementById("formLogin");
const nombreUsuario = document.getElementById("nombreUsuario");
const claveUsuario = document.getElementById("claveUsuario");
const estadoEscritura = document.getElementById("estadoEscritura");
const btnCodigo = document.getElementById("btnCodigo");
const resultadoCodigo = document.getElementById("resultadoCodigo");

let temporizador;

nombreUsuario.addEventListener("input", function() {
  estadoEscritura.textContent = "Escribiendo...";
  clearTimeout(temporizador);
  temporizador = setTimeout(function() {
    estadoEscritura.textContent = "";
  }, 1000);
});

btnCodigo.addEventListener("click", function() {
  const codigo = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
  resultadoCodigo.textContent = `Código de prueba: ${codigo}`;
});

formLogin.addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = nombreUsuario.value.trim();
  const clave = claveUsuario.value.trim();

  if (nombre === "" || clave === "") {
    Swal.fire({
      icon: "warning",
      title: "Datos incompletos",
      text: "Escriba un nombre y una contraseña de práctica antes de continuar."
    });
    return;
  }

  sessionStorage.setItem("usuarioActivo", nombre);
  localStorage.setItem("ultimoUsuario", nombre);

  Toastify({
    text: `Bienvenido, ${nombre}. Ingresando al panel...`,
    duration: 1500,
    gravity: "top",
    position: "right",
    style: { background: "#1d4ed8" }
  }).showToast();

  setTimeout(function() {
    window.location.href = "home.html";
  }, 1200);
});