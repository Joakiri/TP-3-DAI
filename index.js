import * as archivos from './archivos.js';

const productos = archivos.devolverProductos();
console.log('Productos leídos:', productos);
archivos.agregarProducto('Monitor', 5000);

mostrarFechaYHora();

function mostrarFechaYHora() {
    let fecha = new Date();
    let dia = String(fecha.getDate()).padStart(2, '0');
    let mes = String(fecha.getMonth() + 1).padStart(2, '0');
    let año = fecha.getFullYear();
    let horas = String(fecha.getHours()).padStart(2, '0');
    let minutos = String(fecha.getMinutes()).padStart(2, '0');
    
    console.log(`Fecha actual: ${dia}/${mes}/${año}`);
    console.log(`Hora actual: ${horas}:${minutos}`);
}

obtenerDatosPais('Argentina');
function obtenerDatosPais(pais) {
fetch(`https://restcountries.com/v3.1/name/${pais}`)
    .then(response => response.json())
    .then(data => {
        const country = data[0];
        console.log(`País: ${country.name.common}`);
        console.log(`Capital: ${country.capital?.[0]}`);
        console.log(`Región: ${country.region}`);
        console.log(`Población: ${country.population}`);
    })
    .catch(error => console.error('Error:', error));
}