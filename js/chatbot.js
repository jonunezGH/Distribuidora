let inactivityTimeout;
const irArriba = document.querySelector('.ir-arriba');

function resetInactivityTimer() {
    clearTimeout(inactivityTimeout);
    inactivityTimeout = setTimeout(() => {
        const trigger = document.getElementById('chatbotTrigger');
        const img = trigger.querySelector('img');
        const span = trigger.querySelector('span');
        span.textContent = 'chau chau';
        img.style.display = 'none';
        span.style.display = 'none';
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

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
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
        ];

        botMessages.forEach((msg, index) => {
            setTimeout(() => {
                appendBotMessage(msg);
            }, index * 3000); // Mensajes cada 3 segundos
        });

        mensajesInicialesEnviados = true;
    }
}

function appendBotMessage(message) {
    const messageContainer = document.createElement('div');
    messageContainer.className = 'chatbot-message bot-message';
    messageContainer.innerHTML = `
        <img src="/static/img/chat2.png" alt="Mascota">
        <p>${message}</p>
    `;
    document.getElementById('chatbotMessages').appendChild(messageContainer);
    resetInactivityTimer();
}

async function simulateBotResponse(userMessage) {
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
        // Enviar el mensaje "Ya respondo"
        appendBotMessage("Ya respondo");
        
        // Retrasar el envío de la respuesta real para dar tiempo a mostrar "Ya respondo"
        setTimeout(async () => {
            try {
                const response = await fetch(url, options);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                console.log('API response:', result); // Log para ver la estructura de la respuesta

                // Accede al mensaje de la respuesta
                const botResponse = result.data.message || "Lo siento, no entiendo tu mensaje.";
                appendBotMessage(botResponse);
            } catch (error) {
                console.error('Error fetching bot response:', error);
                appendBotMessage("Lo siento, ocurrió un error.");
            }
        }, 2000); // Retraso de 2 segundos
    } catch (error) {
        console.error('Error in simulateBotResponse:', error);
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
