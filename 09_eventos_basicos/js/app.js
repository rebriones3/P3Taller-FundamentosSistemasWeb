
document.addEventListener('DOMContentLoaded', function(){
    const mensajeInicio = document.getElementById('mensajeInicio');
    mensajeInicio.textContent = "La pagina ya esta cargada";
    mensajeInicio.className = "alert alert-success";

    configurarEventosClick();
    configurarEventosMouse();
    configurarEventoInput();
    configurarEventoChange();
    configurarEventoKeydown(); 
    configurarEventoSubmit();  
});


function configurarEventosClick(){
    const btnClick = document.getElementById("btnClick");
    const btnDobleClick = document.getElementById("btnDobleClick");
    const resultadoClick = document.getElementById("resultadoClick");

    btnClick.addEventListener("click", function(){
        resultadoClick.textContent = "El usuario dio un click";
    });

    btnDobleClick.addEventListener("dblclick", function(){
        resultadoClick.textContent = "El usuario dio doble click";
    });
}

function configurarEventosMouse(){
    const tarjetaMouse = document.getElementById("tarjetaMouse");
    
    tarjetaMouse.addEventListener("mouseover", function(){
        tarjetaMouse.textContent = "El mouse esta sobre la tarjeta"; 
        tarjetaMouse.classList.add("activa");
    });

    tarjetaMouse.addEventListener("mouseout", function(){
        tarjetaMouse.textContent = "El mouse salio de la tarjeta";  
        tarjetaMouse.classList.remove("activa");
    });
}

function configurarEventoInput(){
    const nombre = document.getElementById("nombre");
    const textoEscrito = document.getElementById("textoEscrito");

    nombre.addEventListener("input", function(){
        textoEscrito.textContent = nombre.value;
    });

}

function configurarEventoChange(){
    const carrera = document.getElementById("carrera");
    const carreraSeleccionada = document.getElementById("carreraSeleccionada");

    carrera.addEventListener("change", function(){
        carreraSeleccionada.textContent = carrera.value;
    });
}

function configurarEventoKeydown(){
    const buscador = document.getElementById("buscador");
    const teclaPresionada = document.getElementById("teclaPresionada");

    buscador.addEventListener("keydown", function(event){
        teclaPresionada.textContent = event.key;

        if(event.key === "Enter"){
            alert("Ha presionado Enter, su texto escrito es:" + buscador.value);
        }
    }
    );
}

function configurarEventoSubmit(){
    const formulario = document.getElementById("formularioDemo");
    const correo = document.getElementById("correo");
    const resultadoFormulario = document.getElementById("resultadoFormulario");

    formulario.addEventListener("submit", function(event){
        event.preventDefault();
        resultadoFormulario.textContent = "Formulario capturado con Js. Correo" + correo.value;
    });
}