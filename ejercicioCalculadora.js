function agregar(valor){
    let pantalla = document.getElementById("pantalla");
    pantalla.value = pantalla.value + valor;
}
function borrar(){
    document.getElementById("pantalla").value = "";
}
let botonResultado = document.getElementById("resultado");
botonResultado.addEventListener("click", function(){
    let pantalla = document.getElementById("pantalla");
    pantalla.value = eval(pantalla.value);
});
function pasar(boton){
    boton.style.background = "blue";
    boton.style.color = "white";
    boton.style.border = "none";
}
function salir(boton){
    boton.style.background = "gray";
    boton.style.color = "black";
}
