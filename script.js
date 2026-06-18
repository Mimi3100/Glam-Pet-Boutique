// Mostrar detalles del producto

function mostrarDetalle(detalle){

alert(detalle);

}

// Validación formulario contacto

document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email").value.trim();

const message =
document.getElementById("message").value.trim();

if(
name === "" ||
email === "" ||
message === ""
){

alert("Por favor complete todos los campos.");

e.preventDefault();

return;

}

alert("Formulario enviado correctamente.");

});

}

});