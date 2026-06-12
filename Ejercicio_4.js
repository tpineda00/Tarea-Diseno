/*Ejercicio 4: Procesamiento de una Lista de Productos
Descripción:
Tiene un array de objetos que representan productos en una tienda en línea. Cada
producto tiene nombre, precio y categoría. Necesita:
• Filtrar los productos que pertenecen a una categoría específica.
• Creer un array con los nombres de los productos filtrados.
• Calcular el precio total de los productos filtrados.
Instrucciones:
1. Define un array productos con al menos 5 objetos, cada uno con las
propiedades mencionadas.
2. Selecciona una categoría específica para filtrar (por ejemplo, "Electrónica").
3. Utilice filter() para obtener los productos de esa categoría.
4. Utilice map() para Creer un array de nombres de los productos filtrados.
5. Utilice reduce() para calcular el precio total de los productos filtrados.
6. Muestra los resultados en la consola.*/

const productos = [
    { nombre: "Laptop", precio: 1000, categoria: "Electrónica" },
    { nombre: "Smartphone", precio: 500, categoria: "Electrónica" },
    { nombre: "Tablet", precio: 300, categoria: "Electrónica" },
    { nombre: "Audífonos", precio: 100, categoria: "Electrónica" },
    { nombre: "Reloj", precio: 200, categoria: "Accesorios" }
];

const categoriaFiltrada = "Electrónica";

const productosFiltrados = productos.filter(producto => producto.categoria === categoriaFiltrada);

const nombresProductos = productosFiltrados.map(producto => producto.nombre);

const precioTotal = productosFiltrados.reduce((total, producto) => total + producto.precio, 0);

console.log("Productos filtrados:", nombresProductos);
console.log("Precio total:", precioTotal);  