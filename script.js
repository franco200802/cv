document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos todos los elementos con la clase 'fade-in'
    const elementosFade = document.querySelectorAll('.fade-in');

    // Configuramos el observador
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            // Si el elemento entra en la pantalla, le agregamos la clase 'visible'
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
                // Dejamos de observar el elemento para que la animación ocurra solo una vez
                observador.unobserve(entrada.target);
            }
        });
    }, {
        // La animación se dispara cuando el 15% del elemento es visible
        threshold: 0.15 
    });

    // Le decimos al observador que vigile cada elemento
    elementosFade.forEach(elemento => {
        observador.observe(elemento);
    });
});