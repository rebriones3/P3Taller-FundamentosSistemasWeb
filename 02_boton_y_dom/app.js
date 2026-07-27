// PASO 2
// El usuario hace clic y JavaScript responde.
const boton = document.getElementById("btnMostrar");
const resultado = document.getElementById("resultado");

boton.addEventListener('click', mostrarMensaje);

function mostrarMensaje() {
    resultado.textContent = 'HOLA HAZ HECHO CLIC EN EL BOTON';
}