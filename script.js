const COSTO_BASE= 100;

let nombre;
let destino;
let dias;
let fecha;
let historialViajes = [];

document.getElementById("btnCalcular").addEventListener("click",calcularViaje);

function calcularViaje(){
nombre = document.getElementById("inputNombre").value;
destino = document.getElementById("selectDestino").value;
dias = parseInt(document.getElementById("inputDias").value);
fecha = document.getElementById("inputFecha").value;

// Actividad 1 - Validacion

if(nombre === "" || isNaN (dias) || fecha === ""){  
document.getElementById("divResultado").innerHTML = `
<p style="color:red;"> Completa todos los campos requeridos. </p>`;
return;
}

let costo = calcularCosto (destino, dias);
let resumen = generarResumen (nombre, destino, dias, fecha, costo)

//Actividad 3 Generar Historial Array

historialViajes.push({
   nombre: nombre,
   destino: destino,
   dias: dias, 
   fecha: fecha, 
   costo: costo
});

document.getElementById("divResultado").innerHTML = resumen;
}

function calcularCosto(destino, dias){
 let costoTotal = COSTO_BASE * dias;

 if (destino === "playa"){
    costoTotal += 50;
 }
 else if (destino === "volcan"){
    costoTotal += 30;
 }
 else{
    costoTotal += 20;
 }

 if(dias > 5){
    costoTotal *= 0.9;
 }

 //Actividad 2 - Temporada alta Descuento para Diciembre 

 let mes = new Date (fecha).getMonth(); if (mes === 11){
costoTotal += 75;
 }

 return costoTotal; 
}

function generarResumen (nombre, destino, dias, fecha, costo){
    let fechaFormateada = new Date(fecha). toLocaleDateString();

    return `
    <h3> Resumen del Viaje </h3>
    Nombre: ${nombre} <br>
    Destino: ${destino} <br>
    Dias: ${dias} <br>
    Fecha: ${fechaFormateada} <br>
    Total: Q${costo}
    `;
}

function mostrarHistorial () {
   let lista = "<h3> Historial de Viajes</h3>";

   historialViajes.forEach((viaje, index) => {
   lista += `
        <p> 
        <strong> Viaje ${index + 1}</strong><br>
        Nombre: ${viaje.nombre} <br>
        Destino: ${viaje.destino} <br>
        Dias: ${viaje.dias} <br>
        Fecha: ${viaje.fecha} <br>
        Costo: Q${viaje.costo}
        </p>
        <hr>`;
});

 document.getElementById("divResultado").innerHTML = lista;
}


