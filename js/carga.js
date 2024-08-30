
document.addEventListener("DOMContentLoaded", function() {
    // Esperamos a que la página esté completamente cargada
    
      setTimeout(function () {
        const loader = document.getElementById('loader');
        if (loader) {
          
          setTimeout(function() {
            loader.style.display = 'none';
          }, 3100); // Tiempo de la transición antes de ocultar el loader
        }
      
    });
  });
  
  