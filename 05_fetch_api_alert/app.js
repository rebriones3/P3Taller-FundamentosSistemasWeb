// PASO 5
// Fetch, primero se pide la información, luego se convierte a JSON.

const botonGato = document.getElementById("btnCargar");
const resultado = document.getElementById("resultado");

botonGato.addEventListener('click', cargarDatosGato);

async function cargarDatosGato() {
    resultado.innerHTML = 'Cargando datos gatunos...';

    const respuesta = await fetch('https://catfact.ninja/fact');
    const datos = await respuesta.json();

    console.log(datos);

    resultado.textContent = datos.fact;
}