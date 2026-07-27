// PASO 4
// JSON más anidado. Rutas largas y cálculo sencillo.

const datos = {
  institucion: {
    nombre: "Universidad de práctica",
    estudiantes: [
      {
        nombre: "Ana Torres",
        materias: [
          {
            nombre: "Aplicaciones Web",
            notas: [18, 17, 19]
          }
        ]
      },
      {
        nombre: "Luis Mora",
        materias: [
          {
            nombre: "Aplicaciones Web",
            notas: [14, 13, 15]
          }
        ]
      }
    ]
  }
};

const boton = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

boton.addEventListener('click', mostrarEstudianteLuis);

function mostrarEstudianteLuis() {
  const nombre = datos.institucion.estudiantes[1].nombre;
  const promedio = calcularPromedioLuis();

  resultado.innerHTML = `
    <table>
        <tr>
            <th>Nombre</th>
            <td>${nombre}</td>
        </tr>
        <tr>
            <th>Promedio</th>
            <td>${promedio}</td>
        </tr>
    </table>
  `;
}

function calcularPromedioLuis() {
  let suma = 0;
  for (let i = 0; i < datos.institucion.estudiantes[1].materias[0].notas.length; i++) {
    suma += datos.institucion.estudiantes[1].materias[0].notas[i];
  }
  const promedio = suma / datos.institucion.estudiantes[1].materias[0].notas.length;
  return promedio;
}