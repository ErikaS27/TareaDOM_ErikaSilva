function cambiarTexto() {

    document.getElementById("mensaje").innerHTML =
    "El DOM permite modificar páginas web dinámicamente.";

}

function cambiarColor() {

    document.getElementById("fondo").style.backgroundColor =
    "lightblue";

}

function mostrarFecha() {

    document.getElementById("mensaje").innerHTML =
    new Date();

}

function ocultarImagen() {

    document.getElementById("imagen").style.display =
    "none";

}