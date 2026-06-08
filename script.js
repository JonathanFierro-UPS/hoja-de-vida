// Aseguramos que el DOM se cargue antes de ejecutar el script
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionamos un elemento del DOM
    const nombreElemento = document.getElementById('nombre-principal');
    
    // Aplicamos manipulación del DOM mediante un evento
    nombreElemento.addEventListener('click', () => {
        if (nombreElemento.style.color === 'rgb(255, 204, 0)') {
            nombreElemento.style.color = '#ffffff'; // Vuelve a blanco
        } else {
            nombreElemento.style.color = '#ffcc00'; // Cambia a amarillo
        }
    });
    
    nombreElemento.style.cursor = 'pointer';
    console.log("DOM manipulado: El nombre ahora tiene interactividad al hacer clic.");
});