let inactivityTimeout;
const irArriba = document.querySelector('.ir-arriba');

const responses = {
    "hola": "¡Hola! ¿Cómo estás?",
    "ayuda": "Claro, ¿en qué puedo ayudarte? <br>-horario <br>-productos <br>-contacto <br>-ubicación <br>-envios",
    "horario": "Nuestro horario de atención es de 9 AM a 6 PM de lunes a viernes.",
    "productos": "Ofrecemos una variedad de bebidas, incluyendo aguas, jugos, refrescos y bebidas alcohólicas.",
    "contacto": "Puedes contactarnos al 123-456-7890 o por correo a contacto@distribuidorabebidas.com.",
    "ubicacion": "Nos encontramos en la calle Principal 123, Santa Fe.",
    "ubicación": "Nos encontramos en la calle Principal 123, Santa Fe.",
    "envios": "Realizamos envíos a domicilio de lunes a viernes. Los pedidos realizados antes de las 3 PM se entregan el mismo día.",
    "default": "Lo siento, no entiendo tu mensaje.",
    // Respuestas a mensajes ofensivos
    "boludo": "¿Y qué? No me importa gato.",
    "pelotudo": "Hablás por vos",
    "forro": "Eso lo dirás vos",
    "sorete": "Eso dice mucho más de vos que de mí",
    "hijo de puta": "¿Algo más?",
    "mogólico": "Es tu opinión",
    "estúpido": "No me interesa",
    "puto": "Mirá quien habla",
};

function resetInactivityTimer() {
    clearTimeout(inactivityTimeout);
    inactivityTimeout = setTimeout(() => {
        const trigger = document.getElementById('chatbotTrigger');
        const img = trigger.querySelector('img');
        const span = trigger.querySelector('span');
        span.textContent = 'chau chau';
        img.style.display = 'none';
        span.style.display = 'none';
        document.getElementById('chatbot').style.display = 'none'; // Ocultar chatbot por inactividad
    }, 60000); // 60 segundos de inactividad
}

function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    const trigger = document.getElementById('chatbotTrigger');
    const isChatbotVisible = chatbot.style.display === 'grid';
    const ayuda = document.getElementById('ayuda');
    
    chatbot.style.display = isChatbotVisible ? 'none' : 'grid';
    trigger.style.display = isChatbotVisible ? 'grid' : 'none';
    irArriba.style.display = isChatbotVisible ? 'block' : 'none';
    ayuda.style.display = 'none';

    if (!isChatbotVisible) {
        simulateBotMessages();
        resetInactivityTimer();
    }
}

// Escuchar el evento 'keydown' en el campo de entrada
document.getElementById('chatInput').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') { // Detectar si la tecla presionada es 'Enter'
        event.preventDefault(); // Evitar el comportamiento predeterminado del Enter (como hacer un salto de línea)
        sendMessage(); // Llamar a la función para enviar el mensaje
    }
});

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim().toLowerCase(); // Convertir a minúsculas para mejorar la coincidencia
    if (message) {
        appendMessage(message, 'user-message');
        input.value = '';
        resetInactivityTimer();
        simulateBotResponse(message);
    }
}


function appendMessage(message, className) {
    const messageContainer = document.createElement('div');
    messageContainer.className = `chatbot-message ${className}`;
    messageContainer.innerHTML = `<p class="mensaje-propio">${message}</p>`;
    document.getElementById('chatbotMessages').appendChild(messageContainer);
    resetInactivityTimer();
}

let mensajesInicialesEnviados = false;

function simulateBotMessages() {
    if (!mensajesInicialesEnviados) {
        const botMessages = [
            "¿En qué puedo ayudarte hoy?, soy inteligente tengo Copilot",
            `Tengo predefinidas palabras:<br>
            <ul>
                <li>ayuda</li>
                <li>horario</li>
                <li>productos</li>
                <li>contacto</li>
                <li>ubicación</li>
                <li>envios</li>
            </ul>`
        ];

        botMessages.forEach((msg, index) => {
            setTimeout(() => {
                appendBotMessage(msg);
            }, index * 2000); // Mensajes cada 3 segundos
        });

        mensajesInicialesEnviados = true;
    }
}


function appendBotMessage(message) {
    const messageContainer = document.createElement('div');
    messageContainer.className = 'chatbot-message bot-message';
    messageContainer.innerHTML = `
        <picture>
            <source srcset="/static/img/webp/chat2.webp" type="image/webp">
            <img src="/static/img/chat2.png" alt="Mascota" />
        </picture>
        <p>${message}</p>
    `;
    document.getElementById('chatbotMessages').appendChild(messageContainer);
    resetInactivityTimer();
}


async function simulateBotResponse(userMessage) {
    const predefinedResponse = responses[userMessage];
    
    if (predefinedResponse) {
        appendBotMessage(predefinedResponse);
    } else {
        // No hay una respuesta predefinida, usar la IA de Copilot
        const url = 'https://copilot5.p.rapidapi.com/copilot';
        const options = {
            method: 'POST',
            headers: {
                'x-rapidapi-key': 'f53d169744msh2e5bdfb6c67142dp1e0018jsnaa7f79ded980',
                'x-rapidapi-host': 'copilot5.p.rapidapi.com',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: userMessage,
                conversation_id: null,
                tone: 'BALANCED',
                markdown: false,
                photo_url: null
            })
        };

        try {
            // Mostrar un mensaje de "Ya respondo" mientras se espera la respuesta de la IA
            appendBotMessage("Ya respondo...");

            const response = await fetch(url, options);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log('API response:', result); // Ver la estructura de la respuesta

            const botResponse = result.data.message || "Lo siento, no entiendo tu mensaje.";
            appendBotMessage(botResponse);
        } catch (error) {
            console.error('Error fetching bot response:', error);
            appendBotMessage("Lo siento, ocurrió un error.");
        }
    }
}

setTimeout(() => {
    document.getElementById('chatbotTrigger').style.display = 'grid';
    resetInactivityTimer();
}, 1500);

document.getElementById('chatbotTrigger').addEventListener('click', () => {
    irArriba.style.display = 'none';
    toggleChatbot();
});

// Reiniciar el temporizador de inactividad al interactuar con el chat
document.getElementById('chatbot').addEventListener('click', resetInactivityTimer);
document.getElementById('chatbotMessages').addEventListener('click', resetInactivityTimer);
document.getElementById('chatInput').addEventListener('keydown', resetInactivityTimer);
