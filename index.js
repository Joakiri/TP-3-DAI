import * as archivos from './archivos.js';

const productos = archivos.devolverProductos();
console.log('Productos leídos:', productos);
//2
archivos.agregarProducto('Monitor', 5000);
//3
archivos.mostrarFechaYHora();
//4
archivos.obtenerDatosPais('Argentina');
//5
archivos.buscarProducto('Mouse');

//6
archivos.generarCSV();
//7
archivos.temporizador();

//8
archivos.analizarTexto("Hola mundo")

//9
archivos.validarPassword("Abc12345")