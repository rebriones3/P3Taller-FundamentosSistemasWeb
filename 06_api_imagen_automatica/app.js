// PASO 6
// La función se ejecuta sola cuando la página carga.
// También se reutiliza la misma función con el botón.

document.addEventListener('DOMContentLoaded', cargarImagenPerro);
const boton = document.getElementById("btnRecargar");
boton.addEventListener('click', cargarImagenPerro);

async function cargarImagenPerro() {
    const estado = document.getElementById("estado");
    const imagen = document.getElementById("imagenPerro");

    estado.textContent = 'Cargando imagen Perro desde la API...';

    const respuesta = await fetch('https://dog.ceo/api/breeds/image/random');
    const datos = await respuesta.json();

    console.log(datos);

    imagen.src = datos.message;
    estado.textContent = 'Imagen cargada correctamente desde la API.';
    
}