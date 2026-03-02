// 1. Definición de la clase Producto (Objetos)
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre.toUpperCase();
        this.precio = parseFloat(precio);
    }
}

// 2. Variables globales y carga desde LocalStorage
// Si hay datos guardados, los usamos; si no, empezamos con array vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// 3. Referencias al DOM (Selección de elementos)
const formulario = document.querySelector('#formulario-producto');
const contenedorProductos = document.querySelector('#lista-productos');
const precioTotalElemento = document.querySelector('#precio-total');
const btnVaciar = document.querySelector('#btn-vaciar');

// 4. Funciones principales
function agregarProducto(e) {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.querySelector('#nombre').value;
    const precio = document.querySelector('#precio').value;

    // Crear objeto e insertar en array
    const nuevoProducto = new Producto(nombre, precio);
    carrito.push(nuevoProducto);

    // Guardar en LocalStorage y actualizar interfaz
    actualizarSimulador();
    formulario.reset(); // Limpia los inputs
}

function renderizarProductos() {
    contenedorProductos.innerHTML = ''; // Limpiar antes de dibujar

    // Ciclo de iteración para crear el HTML de cada producto
    carrito.forEach((prod, index) => {
        const div = document.createElement('div');
        div.classList.add('item-carrito');
        div.innerHTML = `
            <span>${prod.nombre} - $${prod.precio}</span>
            <button onclick="eliminarProducto(${index})">Eliminar</button>
        `;
        contenedorProductos.appendChild(div);
    });
}

function calcularTotal() {
    // Uso de método de array para sumar totales
    const total = carrito.reduce((acc, prod) => acc + prod.precio, 0);
    precioTotalElemento.innerText = total.toFixed(2);
}

function actualizarSimulador() {
    renderizarProductos();
    calcularTotal();
    // Guardar estado actual en Storage
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function eliminarProducto(index) {
    carrito.splice(index, 1); // Quitar del array
    actualizarSimulador();
}

function vaciarTodo() {
    carrito = [];
    localStorage.clear();
    actualizarSimulador();
}

// 5. Eventos (Interacción del usuario)
formulario.addEventListener('submit', agregarProducto);
btnVaciar.addEventListener('click', vaciarTodo);

// 6. Ejecución inicial al cargar la página
actualizarSimulador();