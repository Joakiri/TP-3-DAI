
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

export {devolverProductos, agregarProducto};