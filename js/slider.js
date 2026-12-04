/* PA4: inicializacion del plugin bxSlider despues de cargar jQuery. */
$(document).ready(function () {
  if (typeof $.fn.bxSlider !== 'function') return;
  $('.slider-brawlers').bxSlider({
    mode: 'horizontal', slideWidth: 680, minSlides: 1, maxSlides: 1,
    adaptiveHeight: true, auto: false, pager: true, controls: true,
    infiniteLoop: true, preloadImages: 'all',
    prevText: 'Anterior', nextText: 'Siguiente', ariaLive: true
  });
});
