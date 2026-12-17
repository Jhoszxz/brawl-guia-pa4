$(document).ready(function () {

  // Lightbox: permite ampliar las imágenes de los Brawlers.
  lightbox.option({
    resizeDuration: 200,
    wrapAround: true,
    albumLabel: "Imagen %1 de %2"
  });

  // DataTables: permite buscar y ordenar los personajes.
  $('#tablaBrawlers').DataTable({
    paging: false,
    language: {
      search: "Buscar:",
      info: "Mostrando _TOTAL_ personajes",
      infoEmpty: "No hay personajes",
      infoFiltered: "(de _MAX_ personajes)",
      zeroRecords: "No se encontraron resultados"
    }
  });

});