if (window.location.pathname.includes("domustech%20insight.html")) {
let user = prompt("Credenciales, user:");
let contraseña = "0";
if (user == "domustechuser") {
contraseña = prompt("Credenciales, contraseña:");
}
if (contraseña == "1") {
alert("Correcto");
} else {
alert("Credenciales incorrectas");
location.reload();
}
}
// Capturamos el formulario
const formulario = document.getElementById("formulario");
// Cuando el usuario envía el formulario
if (formulario) {
formulario.addEventListener("submit", function(event) {
 event.preventDefault(); // Evita que se envíe directamente
 const nombre = document.getElementById("nombre").value;
 const email = document.getElementById("email").value;
 const servicios = document.getElementById("servicios").value;
 // Validación 1: Nombre vacío
 if (nombre === "") {
 alert("Por favor, introduce tu nombre");
 return;
 }
 // Validación 2: Email (Pista: usar .includes("@"))
 if (!email.includes("@")) {
 alert("Introduce un email válido");
 return;
 }
 if (servicios ===  "") {
alert("Introduce un servicio");
return;
 }
 // Si todo está bien
 alert("Formulario enviado correctamente ✅");
});
}
// Luces
const btnLuces = document.getElementById("btn-luces");
const estadoLuces = document.getElementById("estado-luces");
let contadorluz = 0;
let contador = 0;
let lucesEncendidas = false;
btnLuces.addEventListener("click", function() {

if (contadorluz == 0) {
contadorluz = contadorluz + 1;
} else {
contadorluz = contadorluz - 1;
}
if (contadorluz == 1) {
alert("Luz encendida");
estadoLuces.innerText = "Luces encendidas"
btnLuces.innerText = "Encendidas"
btnLuces.style.backgroundColor = "yellow"
} else {
alert("Luz apagada")
estadoLuces.innerText = "Luces apagadas"
btnLuces.innerText = "Apagadas"
btnLuces.style.backgroundColor = ""
}
});
// Alarma
const btnAlarma = document.getElementById("btn-alarma");
const estadoAlarma = document.getElementById("estado-alarma");
let alarmaActiva = false;
btnAlarma.addEventListener("click", function() {
 if (contador == 0) {
 contador = contador + 1;
} else {
contador = contador - 1;
}
if (contador == 1) {
    alert("Alarma encendida")
    estadoAlarma.innerText = "Encendida"
    btnAlarma.style.backgroundColor = "red"
} else {
    alert("Alarma apagada")
    estadoAlarma.innerText = "Apagada"
     btnAlarma.style.backgroundColor = ""
}
});

