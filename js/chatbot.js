function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    const trigger = document.getElementById('chatbotTrigger');
    const ayuda = document.getElementById('ayuda');
    const isChatbotVisible = chatbot.style.display === 'block';
    
    chatbot.style.display = isChatbotVisible ? 'none' : 'block';
    trigger.style.display = isChatbotVisible ? 'flex' : 'none';
    ayuda.style.display ='none';

}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (message) {
        appendMessage(message, 'user-message');
        input.value = '';
    }
}

function appendMessage(message, className) {
    const messageContainer = document.createElement('div');
    messageContainer.className = `chatbot-message ${className}`;
    messageContainer.innerHTML = `<p>${message}</p>`;
    document.getElementById('chatbotMessages').appendChild(messageContainer);
}

// Función para simular la conversación del bot con una mascota que "habla"
function simulateBotMessages() {
    const botMessages = [
        "¡Hola! Soy tu mascota virtual.",
        "¿En qué puedo ayudarte hoy?",
        "Estoy aquí para hacer tu día mejor.",
        "¿Necesitas alguna recomendación?"
    ];
    
    botMessages.forEach((msg, index) => {
        setTimeout(() => {
            appendBotMessage(msg);
        }, index * 3000); // Mensajes cada 3 segundos
    });
}

function appendBotMessage(message) {
    const messageContainer = document.createElement('div');
    messageContainer.className = 'chatbot-message bot-message';
    messageContainer.innerHTML = `
        <img src="/static/img/chat1.png" alt="Mascota">
        <p>${message}</p>
    `;
    document.getElementById('chatbotMessages').appendChild(messageContainer);
}

// Mostrar el icono de la mascota después de 1 segundo
setTimeout(() => {
    document.getElementById('chatbotTrigger').style.display = 'grid';
}, 1000);

// Inicializar el chatbot y simular los mensajes del bot
document.getElementById('chatbotTrigger').addEventListener('click', () => {
    toggleChatbot();
    simulateBotMessages(); // Comenzar la simulación de mensajes solo cuando se abre el chatbot
});