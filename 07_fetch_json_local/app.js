// PASO 7
// Requiere Live Server. No abrir con doble clic (el archivo, no el botón).

const boton = document.getElementById("btnCargar");
const resultado = document.getElementById("resultado");

boton.addEventListener('click', cargarJSONLocal);

async function cargarJSONLocal() {
    resultado.textContent = 'Cargando...';

    const respuesta = await fetch('./data/academico.json');
    const datos = await respuesta.json();

    console.log(datos);

    const institucion = datos.institucion.nombre;
    const estudiantes = datos.institucion.estudiantes;

    resultado.innerHTML = `<h2>${institucion}</h2>
    <p>Estudiantes: ${estudiantes.length}</p>
    <p>Primer Estudiante: ${estudiantes[0].nombre}</p>`;
}