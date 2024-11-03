// Manejar la navegación y limpiar la URL
document.querySelectorAll('.nav-link, .ir-arriba, .logo, .botonFiltros').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });

            // Actualizar la URL sin recargar la página
            history.pushState(null, '', `#${targetId}`);

            // Limpiar el fragmento de la URL después de la navegación

            setTimeout(() => {
                history.replaceState(null, '', ' ');
            }, 100);

        }
    });
});

document.getElementById("chatbotTrigger").addEventListener("click", function () {
    const sonido = document.getElementById("sonidoCarga");
    sonido.play().catch(error => {
        console.error("No se puede reproducir el sonido automáticamente debido a las políticas del navegador: ", error);
    });
});

const modoOscuroToggle = document.getElementById('modoOscuroToggle');
const body = document.body;

// Función para cambiar el modo
function toggleModoOscuro() {
    body.classList.toggle('modo-oscuro');
    // Guardar preferencia en localStorage
    localStorage.setItem('modoOscuro', body.classList.contains('modo-oscuro'));
    // Actualizar el texto del switch
    pswich.textContent = body.classList.contains('modo-oscuro') ? 'Modo Oscuro' : 'Modo Claro';
}


// Evento para el cambio del interruptor
modoOscuroToggle.addEventListener('change', toggleModoOscuro);
const pswich = document.getElementById('pswich');
// Comprobar preferencia guardada
if (localStorage.getItem('modoOscuro') === 'true') {
    pswich.textContent = 'Modo Oscuro';
} else {
    body.classList.remove('modo-oscuro');
    modoOscuroToggle.checked = false;
    pswich.textContent = 'Modo Claro';
}


let currentIndex = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-item');
    const totalSlides = slides.length;

    if (index >= totalSlides) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = totalSlides - 1;
    } else {
        currentIndex = index;
    }

    const offset = -currentIndex * 100;
    document.querySelector('.carousel-container').style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}
showSlide(currentIndex);

// Asegurarse de que el modo oscuro se aplique al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    if (body.classList.contains('modo-oscuro')) {
        document.querySelectorAll('*').forEach(elemento => {
            elemento.classList.add('modo-oscuro');
        });
    }
});
