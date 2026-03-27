
import fs from 'fs';
const RUTA = './productos.json';
function devolverProductos(filePath = RUTA) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        const productos = JSON.parse(data);
        return productos;
    } catch (err) {
        console.error('Error leyendo productos:', err.message);
        return [];
    }
}
function agregarProducto(nombre, precio) {
    const productos = devolverProductos();
    const nuevoProducto = { nombre, precio };
    productos.push(nuevoProducto);

    fs.writeFileSync(RUTA, JSON.stringify(productos, null, 2), 'utf-8');
         
    console.log(`Producto "${nombre}" agregado correctamente.`);
}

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

function buscarProducto(nombre) {
    const productos = devolverProductos();
    const producto = productos.find(p => p.nombre === nombre);
    if (producto) {
        console.log('Producto encontrado');
        console.log(`Nombre: ${producto.nombre}`);
        console.log(`Precio: ${producto.precio}`);
    } else {
        console.log('Producto no encontrado');
    }
}

function generarCSV(rutaSalida = './productos.csv') {
    try {
        const productos = devolverProductos();
        const lineas = ['nombre,precio', ...productos.map(p => `${p.nombre},${p.precio}`)];
        fs.writeFileSync(rutaSalida, lineas.join('\n'), 'utf8');
        console.log(`Archivo CSV creado en ${rutaSalida}`);
    } catch (err) {
        console.error('Error generando CSV:', err.message);
    }
}


function temporizador() {
 
    setTimeout(() => {
        let contador = 1;
        const intervalId = setInterval(() => {
            console.log(contador);
            if (contador >= 10) {
                console.log('Fin del contador');
                clearInterval(intervalId);
            }
            contador++;
        }, 1000);
    }, 0);
}

function analizarTexto(texto) {
    const palabras = texto.split(' ').filter(p => p.length > 0);
    const caracteres = texto.replace(/\s/g, '');
    const vocales = texto.match(/[aeiouAEIOU]/g) || [];
    const consonantes = texto.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g) || [];
    console.log(`Número de palabras: ${palabras.length}`);
    console.log(`Número de caracteres: ${caracteres.length}`);
    console.log(`Número de vocales: ${vocales.length}`);
    console.log(`Número de consonantes: ${consonantes.length}`);
}

function validarPassword(password)

{
    const longitudValida = password.length >= 8;
    const mayusculaValida = /[A-Z]/.test(password);
    const numeroValido = /[0-9]/.test(password);
    if (longitudValida && mayusculaValida && numeroValido) {
        console.log('Contraseña válida');
    } else if (!longitudValida) {
        
        console.log('La contraseña debe tener al menos 8 caracteres');
    }

        else if (!mayusculaValida) 
            {         console.log('La contraseña debe tener al menos una mayuscula');

            }
    else if (!numeroValido) {
        console.log('La contraseña debe tener al menos un número');
    }
}

export {devolverProductos, agregarProducto, buscarProducto, generarCSV, temporizador, analizarTexto, validarPassword, obtenerDatosPais, mostrarFechaYHora};