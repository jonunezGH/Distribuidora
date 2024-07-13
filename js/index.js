const usuario = document.getElementById('usuario');
const menu = document.getElementById('menu');
const carrito = document.getElementById('carrito');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');
const main = document.getElementById('main');
const loginBtn = document.getElementById('loginBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error-message');
const passMessage = document.getElementById('pass-message');

usuario.addEventListener('click', () => {
    popup.style.display = 'flex';
    main.classList.add('blur');
    errorMessage.textContent = '';
});

closePopup.addEventListener('click', () => {
    popup.style.display = 'none';
    main.classList.remove('blur');
});

loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (!validateEmail(email)) {
        errorMessage.textContent = 'Por favor ingresa un email válido.';
        return;
    }
    
    if (password.length < 6) {
        errorMessage.textContent = 'La contraseña debe tener al menos 6 caracteres.';
        return;
    }
    
     // Si ambos campos son válidos
     console.log('Email:', email);
     console.log('Password:', password);
     
     // Aquí puedes añadir la lógica para enviar los datos al servidor
     errorMessage.textContent = '';
     passMessage.textContent = 'Inicio de sesión exitoso';
     

     
     // Ocultar el pop-up después de un inicio de sesión exitoso
     setTimeout(() => {
         popup.style.display = 'none';
         main.classList.remove('blur');
     }, 1000); 
 });

function validateEmail(email) {
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return re.test(email);
}



menu.addEventListener('click', ()=> alert("Tocaste boton menu"))


carrito.addEventListener('click', ()=> alert("Tocaste boton carrito"))