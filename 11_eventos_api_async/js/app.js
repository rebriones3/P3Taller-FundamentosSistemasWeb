document.addEventListener("DOMContentLoaded", inicializarApp);

function inicializarApp() {
    document.getElementById("mensajeInicio").textContent = "¡Aplicación cargada exitosamente!";

    document.getElementById("btnGato").addEventListener("click", obtenerFactGato);
    document.getElementById("btnPerro").addEventListener("click", obtenerFotoPerro);
    document.getElementById("selectorApi").addEventListener("change", manejarSeleccionApi);
    document.getElementById("formBuscarUsuario").addEventListener("submit", buscarUsuarioPorId);
    document.getElementById("textoPrueba").addEventListener("keydown", mostrarTeclaPresionada);
}

async function obtenerFactGato() {
    const resultado = document.getElementById("resultadoGato");
    resultado.textContent = "Obteniendo dato curioso...";

    const respuesta = await fetch("https://catfact.ninja/fact");
    const datos = await respuesta.json();
    resultado.textContent = datos.fact;
}

async function obtenerFotoPerro() {
    const imagen = document.getElementById("imagenPerro");
    imagen.src = "";

    const respuesta = await fetch("https://dog.ceo/api/breeds/image/random");
    const datos = await respuesta.json();
    imagen.src = datos.message;
}

async function manejarSeleccionApi(evento) {
    const resultado = document.getElementById("resultadoSelector");
    const opcion = evento.target.value;

    if (opcion === "") {
        resultado.textContent = "Por favor, seleccione una opción válida.";
        return;
    }

    resultado.textContent = "Cargando información desde la API...";

    if (opcion === "gato") {
        const respuesta = await fetch("https://catfact.ninja/fact");
        const datos = await respuesta.json();
        resultado.textContent = datos.fact;
    } else if (opcion === "perro") {
        const respuesta = await fetch("https://dog.ceo/api/breeds/image/random");
        const datos = await respuesta.json();
        resultado.innerHTML = `<img src="${datos.message}" class="img-fluid rounded imagen-perro" alt="Foto de perro">`;
    }
}

async function buscarUsuarioPorId(evento) {
    evento.preventDefault();

    const idUsuario = document.getElementById("idUsuario").value;
    const tarjeta = document.getElementById("resultadoUsuario");

    if (idUsuario < 1 || idUsuario > 10 || idUsuario === "") {
        alert("Ingrese un ID de usuario válido (entre 1 y 10).");
        return;
    }

    const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${idUsuario}`);
    const usuario = await respuesta.json();

    document.getElementById("nombreUsuario").textContent = usuario.name;
    document.getElementById("correoUsuario").textContent = `Email: ${usuario.email}`;
    document.getElementById("ciudadUsuario").textContent = `Ubicación: ${usuario.address.city}`;

    tarjeta.classList.remove("d-none");
}

function mostrarTeclaPresionada(evento) {
    const estado = document.getElementById("estadoEscritura");
    estado.textContent = `Tecla presionada: ${evento.key}`;
}
