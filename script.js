import { john,paul,george,ringo }  from "./thebeatles.js";


//obtener documento del dom
let enlaces = document.querySelectorAll("a");
// obtener referencias correctas a los elementos del DOM
let tituloElemento = document.getElementById("titulo");
let subtituloElemento = document.getElementById("subtitulo");
let parrafoElemento = document.getElementById("parrafo");

enlaces.forEach(function(enlace){
    enlace.addEventListener("click", function(event){
        // evitar comportamiento por defecto si se usan <a href="..."> en el futuro
        if (event && typeof event.preventDefault === 'function') event.preventDefault();
        //remover el activo
        enlaces.forEach(function(link){
            link.classList.remove("active");  
        });
    //agregar clase activo al enlace seleccionado
    enlace.classList.add("active");

    // obtener el contenido correspondiente según el enlace seleccionado
    // limpiamos texto para evitar problemas con espacios o saltos de línea
    let contenido = obtenercontenido(enlace.textContent.trim());

    //mostrar el contenido enn el doom
    // comprobación defensiva en caso de que no se encuentre contenido
    if (contenido) {
        tituloElemento.innerHTML = contenido.nombre;
        subtituloElemento.innerHTML = contenido.instrumento;
        parrafoElemento.innerHTML = contenido.resumen;
    } else {
        // opcional: limpiar o mostrar mensaje
        tituloElemento.innerHTML = "";
        subtituloElemento.innerHTML = "";
        parrafoElemento.innerHTML = "Contenido no encontrado";
        console.warn('No se encontró contenido para el enlace:', enlace.textContent);
    }

    });
});

//funcion para traer la informacio  correcta desde cuidades.js
function obtenercontenido(enlace){
    let contenido = {
        'john lennon' : john,
        'paul mccartney' : paul,
        'george harrison' : george,
        'ringo starr' : ringo
    }
    return contenido[enlace];
}
// BOTÓN MODO OSCURO
const botonModo = document.getElementById("modo-btn");

// Al hacer clic activa/desactiva la clase .dark
botonModo.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Cambia el texto del botón
    if (document.body.classList.contains("dark")) {
        botonModo.textContent = "modo claro";
    } else {
        botonModo.textContent = "modo oscuro";
    }
});
