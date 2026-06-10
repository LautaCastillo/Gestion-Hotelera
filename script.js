// script.js - Módulo principal

document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos todos los elementos que llevan a las secciones
    const adminLinks = document.querySelectorAll('[data-section="admin"]');
    const recepcionLinks = document.querySelectorAll('[data-section="recepcion"]');
    const gerenteLinks = document.querySelectorAll('[data-section="gerente"]');

    // Función para redirigir (cuando las páginas existan)
    function redirectTo(section) {
        switch(section) {
            case 'admin':
                window.location.href = 'admin.html';   // más adelante crearemos este archivo
                break;
            case 'recepcion':
                window.location.href = 'recepcion.html';
                break;
            case 'gerente':
                window.location.href = 'gerente.html';
                break;
            default:
                console.warn('Sección no definida');
        }
    }

    // Agregar eventos a los enlaces del menú
    adminLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            redirectTo('admin');
        });
    });
    recepcionLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            redirectTo('recepcion');
        });
    });
    gerenteLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            redirectTo('gerente');
        });
    });

    // Pequeño efecto de bienvenida (opcional)
    console.log('Sistema Gestión Hotel Six Seven - listo');
});