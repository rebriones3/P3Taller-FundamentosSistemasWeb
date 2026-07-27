// PASO 3
// Objeto tipo JSON dentro del JS.

const estudiante = {
    nombre: 'Estefany',
    apellido: 'Briones',
    carrera: 'Ingenieria en Tecnologias de la Informacion',
    semestre: 4,
    edad: 18,
    materias: ['Programacion', 'Base de datos', ' Sistemas operativos', 'Redes de comunicaciones'],
    notas: [15,16,17,20]
};

const boton = document.getElementById("btnMostrar");

const resultado = document.getElementById("resultado");

boton.addEventListener('click', mostrarEstudiante);

function calcularPromedio(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {    
            suma = suma + notas[i];
    }       
    const promedio = suma / notas.length;
    return promedio;
}

function mostrarEstudiante() {
    resultado.innerHTML = `
    <table>
        <tr>
            <th>Nombre</th>
            <td>${estudiante.nombre}</td>
        </tr>
        <tr>
            <th>Apellido</th>
            <td>${estudiante.apellido}</td>
        </tr>
        <tr>
            <th>Carrera</th>
            <td>${estudiante.carrera}</td>
        </tr>
        <tr>
            <th>Semestre</th>
            <td>${estudiante.semestre}</td>
        </tr>
        <tr>
            <th>Edad</th>
            <td>${estudiante.edad}</td>
        </tr>
        <tr>
            <th>Materias</th>
            <td>${estudiante.materias.join(', ')}</td>
        </tr>
        <tr>
            <th>Notas</th>
            <td>${estudiante.notas.join(', ')}</td>
        </tr>
        <tr>
            <th>Promedio</th>
            <td>${calcularPromedio(estudiante.notas)}</td>
        </tr>

    </table>
    `;
}