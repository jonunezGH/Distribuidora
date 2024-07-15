// Abrir y cerrar el menú hamburguesa
const menuButton = document.getElementById('menu');
const sidebarMenu = document.getElementById('sidebarMenu');
const closeMenu = document.getElementById('closeMenu');
const usuario = document.getElementById('usuario');
const carrito = document.getElementById('carrito');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');
const main = document.getElementById('main');
const loginBtn = document.getElementById('loginBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error-message');
const passMessage = document.getElementById('pass-message');
const forgotPassword = document.getElementById('forgotPassword');
const resetBtn = document.getElementById('resetBtn');
const newPasswordInput = document.getElementById('newPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const resetErrorMessage = document.getElementById('reset-error-message');
const resetPassMessage = document.getElementById('reset-pass-message');
const loginSection = document.getElementById('loginSection');
const forgotPasswordSection = document.getElementById('forgotPasswordSection');
const registerSection = document.getElementById('registerSection');
const registerEmailInput = document.getElementById('registerEmail');
const registerPasswordInput = document.getElementById('registerPassword');
const confirmRegisterPasswordInput = document.getElementById('confirmRegisterPassword');
const registerErrorMessage = document.getElementById('register-error-message');
const registerBtn = document.getElementById('registerBtn');
const backToLogin = document.getElementById('backToLogin');
const signin = document.getElementById('signin');
const carritoProductos = document.getElementById('carritoProductos');

forgotPasswordSection.style.display = 'none';
registerSection.style.display = 'none';
carritoProductos.style.display = 'none';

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

forgotPassword.addEventListener('click', (e) => {
    e.preventDefault();
    emailInput.value = '';
    passwordInput.value = '';
    errorMessage.textContent = '';
    loginSection.style.display = 'none';
    forgotPasswordSection.style.display = 'grid';
    forgotPasswordSection.style.marginTop = '17px';
});

resetBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const newPassword = newPasswordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    if (newPassword.length < 6) {
        resetErrorMessage.textContent = 'La nueva contraseña debe tener al menos 6 caracteres.';
        return;
    }

    if (newPassword !== confirmPassword) {
        resetErrorMessage.textContent = 'Las contraseñas no coinciden.';
        return;
    }

    resetPassMessage.textContent = 'Contraseña actualizada exitosamente';

    // Volver a la pantalla de login después de enviar el email de recuperación
    setTimeout(() => {
        forgotPasswordSection.style.display = 'none';
        loginSection.style.display = 'grid';
        passMessage.textContent = '';
    }, 2000);
});

signin.addEventListener('click', (e) => {
    e.preventDefault();
    emailInput.value = '';
    passwordInput.value = '';
    errorMessage.textContent = '';
    loginSection.style.display = 'none';
    registerSection.style.display = 'grid';
});

registerBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const registerEmail = registerEmailInput.value.trim();
    const registerPassword = registerPasswordInput.value.trim();
    const confirmRegisterPassword = confirmRegisterPasswordInput.value.trim();

    if (!validateEmail(registerEmail)) {
        registerErrorMessage.textContent = 'Por favor ingresa un email válido.';
        return;
    }

    if (registerPassword.length < 6) {
        registerErrorMessage.textContent = 'La contraseña debe tener al menos 6 caracteres.';
        return;
    }

    if (registerPassword !== confirmRegisterPassword) {
        registerErrorMessage.textContent = 'Las contraseñas no coinciden.';
        return;
    }

    // Aquí puedes añadir la lógica para registrar al usuario
    registerErrorMessage.textContent = '';
    passMessage.textContent = 'Registro exitoso';

    // Volver a la pantalla de login después de registrar al usuario
    setTimeout(() => {
        registerSection.style.display = 'none';
        loginSection.style.display = 'grid';
        passMessage.textContent = '';
    }, 2000);
});

backToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerEmailInput.value = '';
    registerPasswordInput.value = '';
    confirmRegisterPasswordInput.value = '';
    registerErrorMessage.textContent = '';
    registerSection.style.display = 'none';
    loginSection.style.display = 'grid';
});

function validateEmail(email) {
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return re.test(email);
}

menuButton.addEventListener('click', () => {
    sidebarMenu.classList.add('open-menu');
});

closeMenu.addEventListener('click', () => {
    sidebarMenu.classList.remove('open-menu');
});

// Manejar la navegación y limpiar la URL
document.querySelectorAll('.nav-link').forEach(link => {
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
            }, 500); // Ajusta el tiempo según sea necesario
        }
    });
});

carrito.addEventListener('click', () => {
    carritoProductos.style.display = 'grid';

}
);