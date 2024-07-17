let inactivityTimeout;

        function resetInactivityTimer() {
            clearTimeout(inactivityTimeout);
            inactivityTimeout = setTimeout(() => {
                const trigger = document.getElementById('chatbotTrigger');
                const img = trigger.querySelector('img');
                const span = trigger.querySelector('span');
                span.textContent = 'chau chau';
                img.style.display = 'none';
                span.style.display = 'none';
            }, 10000); // 10 segundos de inactividad
        }

        function toggleChatbot() {
            const chatbot = document.getElementById('chatbot');
            const trigger = document.getElementById('chatbotTrigger');
            const isChatbotVisible = chatbot.style.display === 'block';
            const ayuda = document.getElementById('ayuda');
            
            chatbot.style.display = isChatbotVisible ? 'none' : 'block';
            trigger.style.display = isChatbotVisible ? 'grid' : 'none';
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
            }
        }

        function appendMessage(message, className) {
            const messageContainer = document.createElement('div');
            messageContainer.className = `chatbot-message ${className}`;
            messageContainer.innerHTML = `<p>${message}</p>`;
            document.getElementById('chatbotMessages').appendChild(messageContainer);
            resetInactivityTimer();
        }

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
            resetInactivityTimer();
        }

        setTimeout(() => {
            document.getElementById('chatbotTrigger').style.display = 'grid';
            resetInactivityTimer();
        }, 1500);

        document.getElementById('chatbotTrigger').addEventListener('click', () => {
            toggleChatbot();
        });

        // Reiniciar el temporizador de inactividad al interactuar con el chat
        document.getElementById('chatbot').addEventListener('click', resetInactivityTimer);
        document.getElementById('chatbotMessages').addEventListener('click', resetInactivityTimer);
        document.getElementById('chatInput').addEventListener('keydown', resetInactivityTimer);
   
