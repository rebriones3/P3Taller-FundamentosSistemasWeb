let alumnos = [
    { nombre: "María González", carrera: "Marketing Digital", notas: [15, 14, 16, 17] },
    { nombre: "Carlos Ramírez", carrera: "Diseño UX/UI", notas: [18, 19, 17, 20] },
    { nombre: "Laura Sánchez", carrera: "Programación Backend", notas: [13, 12, 14, 15] },
    { nombre: "Roberto Méndez", carrera: "Análisis de Datos", notas: [16, 17, 15, 18] },
    { nombre: "Ana Torres", carrera: "Ciberseguridad", notas: [14, 13, 15, 16] }
];

let mostrarPromedios = false; 

const tablaCuerpo = document.getElementById("cuerpoTabla");
const alerta = document.getElementById("mensaje");
const buscadorNombre = document.getElementById("buscador");
const filtroEspecialidad = document.getElementById("filtroCarrera");
const formularioAlumno = document.getElementById("formEstudiante");

document.getElementById("btnMostrar").addEventListener("click", () => {
    mostrarPromedios = false;
    actualizarTabla();
    alerta.textContent = `Mostrando ${obtenerAlumnosFiltrados().length} alumno(s).`;
});

document.getElementById("btnPromedios").addEventListener("click", () => {
    mostrarPromedios = true;
    actualizarTabla();
    alerta.textContent = "Promedios calculados exitosamente.";
});

document.getElementById("btnLimpiar").addEventListener("click", () => {
    tablaCuerpo.innerHTML = "";
    alerta.textContent = "Tabla vacía. Presione un botón para volver a cargar.";
});

buscadorNombre.addEventListener("input", actualizarTabla);
filtroEspecialidad.addEventListener("change", actualizarTabla);

formularioAlumno.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombreAlumno = document.getElementById("nuevoNombre").value.trim();
    const especialidad = document.getElementById("nuevaCarrera").value;
    const calificacion = Number(document.getElementById("nuevaNota").value);

    if (nombreAlumno === "" || especialidad === "" || isNaN(calificacion)) {
        alerta.textContent = "Por favor, complete todos los campos con datos válidos.";
        return;
    }

    alumnos.push({ nombre: nombreAlumno, carrera: especialidad, notas: [calificacion] });

    formularioAlumno.reset();
    actualizarTabla();
    alerta.textContent = `¡Alumno "${nombreAlumno}" agregado correctamente!`;
});

function obtenerAlumnosFiltrados() {
    const textoBusqueda = buscadorNombre.value.trim().toLowerCase();
    const especialidadSeleccionada = filtroEspecialidad.value;

    return alumnos.filter(function (alumno) {
        const coincideNombre = alumno.nombre.toLowerCase().includes(textoBusqueda);
        const coincideEspecialidad = especialidadSeleccionada === "" || alumno.carrera === especialidadSeleccionada;
        return coincideNombre && coincideEspecialidad;
    });
}

function calcularMedia(notas) {
    let total = 0;
    for (const nota of notas) {
        total = total + nota;
    }
    return total / notas.length;
}

function actualizarTabla() {
    const listaFiltrada = obtenerAlumnosFiltrados();
    tablaCuerpo.innerHTML = "";

    listaFiltrada.forEach(function (alumno, indice) {
        const fila = document.createElement("tr");

        let celdaMedia = "-";
        let claseCalificacion = "";

        if (mostrarPromedios) {
            const media = calcularMedia(alumno.notas);
            celdaMedia = media.toFixed(2);
            if (media >= 16) {
                claseCalificacion = "nota-alta";
            }
        }

        fila.innerHTML = `
            <td>${indice + 1}</td>
            <td>${alumno.nombre}</td>
            <td>${alumno.carrera}</td>
            <td>${alumno.notas.join(", ")}</td>
            <td class="${claseCalificacion}">${celdaMedia}</td>
        `;

        tablaCuerpo.appendChild(fila);
    });

    if (listaFiltrada.length === 0) {
        alerta.textContent = "No se encontraron alumnos con los criterios de búsqueda.";
    }
}
