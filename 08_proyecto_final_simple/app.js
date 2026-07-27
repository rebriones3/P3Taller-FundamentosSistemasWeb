// PASO 8
// Proyecto final simple.

document.addEventListener('DOMContentLoaded', iniciarAplicacion);

function iniciarAplicacion() {
    cargarImagenPerro();
    cargarJSONacademico();

    document.getElementById('btnOtraImagen').addEventListener('click', cargarImagenPerro);
    document.getElementById('btnPromedio').addEventListener('click', calcularPromedio);
    document.getElementById('btnDato').addEventListener('click', mostrarDato);
}

async function cargarImagenPerro() {
    const estado = document.getElementById('estadoImagen');
    const imagen = document.getElementById('imagenPerro');

    estado.textContent = 'Cargando imagen...';
    const respuesta = await fetch('https://dog.ceo/api/breeds/image/random');
    const datos = await respuesta.json();
    imagen.src = datos.message;
    estado.textContent = 'Imagen cargada';
}

let datosAcademicos = null;

async function cargarJSONacademico() {
    const respuesta = await fetch('./data/academico.json');
    datosAcademicos = await respuesta.json();
    console.log(datosAcademicos);
}

function calcularPromedio() {
    if (datosAcademicos === null) {
        console.error('No hay datos academicos disponibles.');
        alert('No hay datos academicos disponibles. Por favor, asegurarse de que el archivo JSON exista.');
        return;
    }

    const estudiantes = datosAcademicos.institucion.estudiantes;
    const luis = estudiantes[1]; // Accedemos al segundo estudiante (indice 1)
    const notas = luis.materias[0].notas; // Accedemos a las notas de la primera materia

    let suma = 0;
    for (const nota of notas) {
        suma = suma + nota;
    }

    const promedio = suma / notas.length;

    document.getElementById('resultadoPromedio').innerHTML = `
        <p>El estudiante es ${luis.nombre}<br>
        Notas: ${notas.join(', ')}<br>
        Promedio: ${promedio.toFixed(2)}</p>
    `;
}

async function mostrarDato() {
    const resultado = document.getElementById('resultadoDato');
    resultado.textContent = 'Cargando datos...';

    const respuesta = await fetch('https://catfact.ninja/fact');
    const datos = await respuesta.json();
    resultado.textContent = datos.fact;
}