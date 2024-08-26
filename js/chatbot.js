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
                
                irArriba.style.bottom = '5.1rem';
            }, 10000); // 10 segundos de inactividad
        }

        function toggleChatbot() {
            const chatbot = document.getElementById('chatbot');
            const trigger = document.getElementById('chatbotTrigger');
            const isChatbotVisible = chatbot.style.display === 'block';
            const ayuda = document.getElementById('ayuda');
            
            chatbot.style.display = isChatbotVisible ? 'none' : 'block';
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
                    "¿En qué puedo ayudarte hoy?",
                    "Solo entiendo estas palabras: <br>-ayuda <br>-horario <br>-productos <br>-contacto <br>-ubicación <br>-envios",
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

        function simulateBotResponse(userMessage) {
            // Diccionario de respuestas predefinidas
            const responses = {
                "hola": "¡Hola! ¿Cómo estás?",
                "ayuda": "Claro, ¿en qué puedo ayudarte? <br>-horario <br>-productos <br>-contacto <br>-ubicación <br>-envios",
                "horario": "Nuestro horario de atención es de 9 AM a 6 PM de lunes a viernes.",
                "productos": "Ofrecemos una variedad de bebidas, incluyendo aguas, jugos, refrescos y bebidas alcohólicas.",
                "contacto": "Puedes contactarnos al 123-456-7890 o por correo a contacto@distribuidorabebidas.com.",
                "ubicacion": "Nos encontramos en la calle Principal 123, Santa Fe.",
                "ubicación": "Nos encontramos en la calle Principal 123, Santa Fe.",
                "envios": "Realizamos envíos a domicilio de lunes a viernes. Los pedidos realizados antes de las 3 PM se entregan el mismo día.",
                //anti bardo
                "boludo": "¿Y qué? No me importa gato.",
                "pelotudo": "Hablás por vos",
                "forro": "Eso lo dirás vos",
                "sorete": "Eso dice mucho más de vos que de mí",
                "hijo de puta": "¿Algo más?",
                "mogólico": "Es tu opinión",
                "estúpido": "No me interesa",
                "puto": "Mirá quien habla",
            
            };

            let botResponse = "Lo siento, no entiendo tu mensaje.";
            
            // Buscar respuesta basada en palabras clave
            for (const [key, response] of Object.entries(responses)) {
                if (userMessage.toLowerCase().includes(key)) {
                    botResponse = response;
                    break;
                }
            }

            appendBotMessage(botResponse);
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
    

        