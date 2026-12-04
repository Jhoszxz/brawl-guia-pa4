
/* PA4: Inicializacion del plugin bxSlider */
$(document).ready(function () {
    if (typeof $.fn.bxSlider !== 'function') return;

    $('.slider-brawlers').bxSlider({
        mode: 'horizontal',
        slideWidth: 680,
        minSlides: 1,
        maxSlides: 1,
        adaptiveHeight: true,
        auto: false,
        pager: true,
        controls: true,
        infiniteLoop: true,
        preloadImages: 'all',

        // Mejora de navegacion y accesibilidad
        keyboardEnabled: true,
        speed: 450,
        prevText: 'Anterior',
        nextText: 'Siguiente',
        ariaLive: true
    });
});
