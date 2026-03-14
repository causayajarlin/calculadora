//agregar numero o operacion
function agregar(valor){

let pantalla = document.getElementById("pantalla");

pantalla.value = pantalla.value + valor;

}

//boton borrar
function borrar(){

document.getElementById("pantalla").value = "";

}

//resultado usando addEventListener
let botonResultado = document.getElementById("resultado");

botonResultado.addEventListener("click", function(){

let pantalla = document.getElementById("pantalla");

pantalla.value = eval(pantalla.value);

});

//evento cuando pasa el mouse
function pasar(boton){

boton.style.background = "blue";
boton.style.color = "white";
boton.style.border = "none";

}

//evento cuando sale el mouse
function salir(boton){

boton.style.background = "gray";
boton.style.color = "black";

}