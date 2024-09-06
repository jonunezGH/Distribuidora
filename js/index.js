// Abrir y cerrar el menú hamburguesa
const menuButton = document.getElementById('menu');
const sidebarMenu = document.getElementById('sidebarMenu');
const closeMenu = document.getElementById('closeMenu');
const usuario = document.getElementById('usuario');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');
const main = document.getElementById('main');
const loginBtn = document.getElementById('loginBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error-message');
const passMessage = document.getElementById('pass-message');
const forgotPassword = document.getElementById('forgotPassword');
const forgotEmailInput = document.getElementById('forgotemail');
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
const direccionInput = document.getElementById('direccion');
const ciudadInput = document.getElementById('ciudad');
const registerErrorMessage = document.getElementById('register-error-message');
const registerBtn = document.getElementById('registerBtn');
const backToLogin = document.getElementById('backToLogin');
const signin = document.getElementById('signin');
const carritoProductos = document.getElementById('carritoProductos');
const carritoBtn = document.getElementById('carrito');
const productosLista = document.querySelector('.productos-lista');
const totalCantidad = document.getElementById('totalCantidad');
const totalPrecio = document.getElementById('totalPrecio');
const productoUnidad = document.getElementById('productos');

forgotPasswordSection.style.display = 'none';
registerSection.style.display = 'none';
carritoProductos.style.display = 'none';

// Verificar si hay una sesión guardada
window.addEventListener('load', () => {
    const savedSession = JSON.parse(localStorage.getItem('session'));
    if (savedSession) {
        handleLoginSuccess(savedSession);
    }
});

usuario.addEventListener('click', () => {
    popup.style.display = 'flex';
    main.classList.add('blur');
    errorMessage.textContent = '';
});

closePopup.addEventListener('click', () => {
    popup.style.display = 'none';
    main.classList.remove('blur');
});

loginBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!validateEmail(email)) {
        errorMessage.textContent = 'Por favor ingresa un email válido.';
        setTimeout(() => {
            errorMessage.textContent = '';
        }, 2000);
        return;
    }

    if (password.length < 6) {
        errorMessage.textContent = 'La contraseña debe tener al menos 6 caracteres.';
        setTimeout(() => {
            errorMessage.textContent = '';
        }, 2000);
        return;
    }

    // Aquí puedes añadir la lógica para enviar los datos al servidor
    errorMessage.textContent = '';

    try {
        let response = await fetch('http://localhost:3000/usuario-login', {
            method: 'POST',
            body: JSON.stringify({
                email,
                password
            }),
            headers: {
                'Content-Type': 'application/json',
            }
        })
        if (!response.ok) {
            throw new Error('Error al cargar los datos de usuarios');
        }

        const usuario = await response.json();

        if (usuario) {
            // Guardar la sesión en localStorage
            localStorage.setItem('session', JSON.stringify(usuario));
            handleLoginSuccess(usuario);
        } else {
            errorMessage.textContent = 'Correo o contraseña incorrectos.';
            setTimeout(() => {
                errorMessage.textContent = '';
            }, 2000);
        }
    } catch (error) {
        console.error('Error:', error);
        errorMessage.textContent = 'Error al verificar las credenciales. Intente nuevamente.';
        setTimeout(() => {
            errorMessage.textContent = '';
        }, 2000);
    }
});

function handleLoginSuccess(usuario) {
    passMessage.textContent = `Inicio de sesión exitoso`;
    setTimeout(() => {
        passMessage.textContent = '';
    }, 2000);

    setTimeout(() => {
        loginSection.style.display = 'none';
        forgotPasswordSection.style.display = 'none';
        registerSection.style.display = 'none';
        logoutSection.style.display = 'grid';
        popup.style.display = 'none';
        main.classList.remove('blur');

        const logoutmessage = document.getElementById('logout-message');
        logoutmessage.textContent = ''; // Limpiar el contenido anterior
        const datosUsuario = [usuario.email, usuario.direccion, usuario.ciudad].filter(Boolean);
        logoutmessage.innerHTML = datosUsuario.map(dato => `<div style="margin: 5px auto;">${dato}</div>`).join('');

        if (usuario.rol === 'gestor') {
            passMessage.textContent = `Inicio de sesión exitoso gestor`;
            setTimeout(() => {
                passMessage.textContent = '';
            }, 2000);

            const banner = document.getElementById('banner');
            const videos = document.querySelectorAll('.video');
            const seccionGestor = document.getElementById('gestor');
            const contenedorFiltros = document.getElementById('contenedorFiltros');
            const menuGestor = document.getElementById('menuGestor');
            const seccionDinamica = document.getElementById('seccionDinamica');

            if (banner) {
                banner.style.display = 'none';
            }
            videos.forEach(video => {
                video.style.display = 'none';
            });
            productoUnidad.style.display = 'none';
            carritoBtn.style.display = 'none';
            contenedorFiltros.style.display = 'none';
            seccionGestor.style.display = 'flex';
            document.querySelector('.ir-arriba').addEventListener('click', function () {
                document.getElementById('gestor').scrollIntoView({ behavior: 'smooth' });
            });

            document.querySelector('.logo').addEventListener('click', function (event) {
                event.preventDefault();
                document.getElementById('gestor').scrollIntoView({ behavior: 'smooth' });
            });

            // Remplazar el href cuando se es gestor
            document.querySelector('.logo').href = '#gestor';
            // Función para mostrar contenido en la sección dinámica y ocultar el menú
            function mostrarSeccion(contenido) {
                menuGestor.style.display = 'none'; // Ocultar el menú
                seccionDinamica.innerHTML = contenido;
            }

            // Función para volver al menú
            function volverAlMenu() {
                seccionDinamica.innerHTML = ''; // Limpiar la sección dinámica
                menuGestor.style.display = 'grid'; // Mostrar el menú
            }


            // Maneja el evento click de cada botón
            document.getElementById('stockButton').addEventListener('click', function () {
                fetch('http://localhost:3000/productos')
                    .then(response => response.json())
                    .then(data => {
                        mostrarSeccion(`
                <button id="volverButton">
                    <picture>
                        <source srcset="/static/img/webp/Salida.webp" type="image/webp">
                        <img src="/static/img/Salida.png" width="50" alt="Salir" loading="lazy">
                    </picture>
                </button>
                <h2 class="gestorStock">Gestión de Stock</h2>
                <button id="agregarProducto" class="producto producto-gestor agregar-producto">
                <picture>
                <source srcset="/static/img/webp/plus.webp" type="image/webp">
                <img src="/static/img/plus.png" loading="lazy" alt="Agregar Producto" class="producto-imagen-gestor">
                </picture>

                    <h3>Agregar</h3>
                </button>
                <div id="formularioAgregarProducto" style="display: none;">
                    <form id="formAgregarProducto" class="editaProducto">
                        <label>Nombre: <input type="text" id="nombre" name="nombre" required></label>
                        <label>Descripción: <textarea id="descripcion" name="descripcion" required></textarea></label>
                        <label>Precio: <input type="number" id="precio" name="precio" step="0.01" required></label>
                        <label>Categoría: <input type="text" id="categoria" name="categoria" required></label>
                        <label>Stock: <input type="number" id="stock" name="stock" required></label>
                        <label>Imagen: <input type="text" id="imagen" name="imagen" required></label>
                        <div class="editarbtn">
                            <button type="submit" class="btn-clear-filter" id="saveChanges">Agregar</button>
                            <button type="button" class="btn-clear-filter" id="cancelar">Cancelar</button>
                        </div>
                    </form>
                </div>
                <div class="productos-section productos-section-gestor">
                    ${data.map(producto => `
                        <div class="producto producto-gestor">
                            <img src="${producto.imagen}" loading="lazy" alt="${producto.nombre}" class="producto-imagen-gestor">
                            <div class="producto-info">
                                <h3 class="producto-nombre">${producto.nombre}</h3>
                                <button class="btn-editar btn-clear-filter" data-id="${producto.id}">Editar</button>
                                <p class="producto-descripcion-gestor">${producto.descripcion}</p>
                                <p class="producto-precio">Precio: $<span class="precio">${producto.precio}</span></p>
                            <button class="btn-borrar" data-id="${producto.id}">
                                <picture>
                                    <source srcset="/static/img/webp/basura.webp" type="image/webp">
                                    <img src="/static/img/basura.png" width="40" alt="Borrar" loading="lazy">
                                </picture>
                            </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `);

                        document.getElementById('volverButton').addEventListener('click', volverAlMenu);

                        document.getElementById('agregarProducto').addEventListener('click', function () {
                            document.getElementById('formularioAgregarProducto').style.display = 'block';
                        });

                        document.getElementById('cancelar').addEventListener('click', function () {
                            // Ocultar el formulario y limpiar los campos
                            document.getElementById('formularioAgregarProducto').style.display = 'none';
                            document.getElementById('formAgregarProducto').reset();
                        });

                        document.getElementById('formAgregarProducto').addEventListener('submit', function (event) {
                            event.preventDefault(); // Prevenir el comportamiento por defecto del formulario

                            const formData = new FormData(event.target);

                            const nombre = formData.get('nombre');
                            const descripcion = formData.get('descripcion');
                            const precio = formData.get('precio');
                            const categoria = formData.get('categoria');
                            const stock = formData.get('stock');
                            const imagen = formData.get('imagen');

                            fetch('http://localhost:3000/agregar-producto', {
                                method: 'POST',
                                body: JSON.stringify({
                                    nombre,
                                    descripcion,
                                    precio,
                                    categoria,
                                    stock,
                                    imagen,
                                    cantidad: 0  // O el valor que desees
                                }),
                                headers: {
                                    'Content-Type': 'application/json'
                                }
                            })
                                .then(response => {
                                    if (!response.ok) {
                                        throw new Error('Error al agregar producto: ' + response.statusText);
                                    }
                                    return response.json();
                                })
                                .then(data => {
                                    console.log('Producto agregado con éxito:', data);

                                    // Ocultar el formulario y limpiar los campos
                                    document.getElementById('formularioAgregarProducto').style.display = 'none';
                                    document.getElementById('formAgregarProducto').reset();

                                    // Actualizar la galería de productos
                                    actualizarGaleria();
                                    window.location.reload();
                                })
                                .catch(error => {
                                    console.error('Error al agregar producto:', error);
                                });
                        });

                        document.querySelectorAll('.btn-borrar').forEach(btn => {
                            btn.addEventListener('click', (e) => {
                                const productoId = e.target.closest('.btn-borrar').dataset.id;
                                const confirmacion = confirm('¿Desea borrar el producto?');
                                if (confirmacion) {
                                    fetch(`http://localhost:3000/borrar-producto`, {
                                        method: 'DELETE',
                                        headers: {
                                            'Content-Type': 'application/json'
                                        },
                                        body: JSON.stringify({ id: productoId })
                                    })
                                        .then(response => {
                                            if (!response.ok) {
                                                throw new Error(`Error al borrar producto: ${response.statusText}`);
                                            }
                                            return response.json();
                                        })
                                        .then(data => {
                                            console.log('Producto borrado con éxito:', data);
                                            // Actualizar la galería de productos
                                            actualizarGaleria();
                                            window.location.reload();
                                        })
                                        .catch(error => {
                                            console.error('Error al borrar producto:', error);
                                        });
                                }
                            });
                        });



                        let isEditing = false; // Controla si está en modo edición

                        document.querySelectorAll('.btn-editar').forEach(btn => {
                            btn.addEventListener('click', (e) => {
                                if (!isEditing) { // Solo permite editar si no hay otro formulario abierto
                                    isEditing = true; // Activa el modo edición

                                    const productoId = e.target.dataset.id;
                                    console.log("Producto ID al hacer click:", productoId);

                                    const producto = data.find(p => p.id == productoId);
                                    console.log("Producto encontrado:", producto);

                                    if (!producto) {
                                        console.error("Producto no encontrado en data");
                                        isEditing = false;
                                        return;
                                    }

                                    // Crear interfaz gráfica para editar
                                    const editForm = document.createElement('div');
                                    editForm.classList.add('editaProducto');
                                    editForm.dataset.id = productoId;
                                    editForm.innerHTML = `
                                        <h3>Editar Producto</h3>
                                        <label>Nombre: <input type="text" id="editNombre" value="${producto.nombre}"></label>
                                        <label>Descripción: <textarea id="editDescripcion">${producto.descripcion}</textarea></label>
                                        <label>Precio: <input type="number" id="editPrecio" value="${producto.precio}" step="0.01"></label>
                                        <label>Stock: <input type="number" id="editStock" value="${producto.stock}" step="1.00"></label>
                                        <div class="editarbtn">
                                            <button class="btn-clear-filter saveChanges">Guardar Cambios</button>
                                            <button class="btn-clear-filter cancelEdit">Cancelar</button>
                                        </div>
                                    `;
                                    e.target.closest('.producto').insertAdjacentElement('afterend', editForm);

                                    // Guardar productoId en una variable dentro de la función para garantizar su acceso
                                    let currentProductId = productoId;

                                    // Delegación de eventos para los botones dentro del formulario
                                    editForm.addEventListener('click', (event) => {
                                        if (event.target.classList.contains('saveChanges')) {
                                            console.log("Guardando cambios");

                                            // Utilizar la variable local en lugar del dataset
                                            const producto = data.find(p => p.id == currentProductId);
                                            console.log("Producto encontrado al guardar:", producto);

                                            if (!producto) {
                                                console.error("Producto no encontrado en data");
                                                return;
                                            }

                                            // Obtener los valores del formulario
                                            const updatedProducto = {
                                                nombre: document.getElementById('editNombre').value,
                                                descripcion: document.getElementById('editDescripcion').value,
                                                precio: parseFloat(document.getElementById('editPrecio').value),
                                                stock: parseInt(document.getElementById('editStock').value),
                                                id: currentProductId
                                            };

                                            // Enviar la petición PUT al servidor
                                            fetch('http://localhost:3000/editar-producto', {
                                                method: 'PUT',
                                                headers: {
                                                    'Content-Type': 'application/json'
                                                },
                                                body: JSON.stringify(updatedProducto)
                                            })
                                                .then(response => response.json())
                                                .then(data => {
                                                    console.log("Respuesta del servidor:", data);
                                                    // Aquí puedes actualizar la interfaz de usuario si es necesario
                                                })
                                                .catch(error => {
                                                    console.error("Error al actualizar el producto:", error);
                                                });

                                            // Remover el formulario de edición
                                            editForm.remove();
                                            isEditing = false;
                                        }

                                        if (event.target.classList.contains('cancelEdit')) {
                                            editForm.remove(); // Eliminar el formulario de edición
                                            isEditing = false; // Desactivar el modo edición
                                        }
                                    });
                                }
                            });
                        });



                    })
                    .catch(error => {
                        console.error('Error:', error);
                    });
            });

            document.getElementById('pedidosButton').addEventListener('click', function () {
                fetch('data/pedido.json')
                    .then(response => response.json())
                    .then(data => {
                        // Obtener la fecha actual
                        const today = new Date().toISOString().split('T')[0];

                        // Filtrar los pedidos que corresponden a la fecha de hoy
                        const pedidosHoy = data.filter(pedido => {
                            const fechaPedido = new Date(pedido.fecha).toISOString().split('T')[0];
                            return fechaPedido === today;
                        });

                        // Mostrar solo los pedidos del día
                        mostrarSeccion(`
                            <button id="volverButton" class="volver-btn">
                                <picture>
                                    <source srcset="/static/img/webp/Salida.webp" type="image/webp">
                                    <img src="/static/img/Salida.png" width="50" alt="Salir" loading="lazy">
                                </picture>
                            </button>
                            <h2 class="gestorStock" style="padding: 10px;">Gestión de Pedidos</h2>
                            <div class="productos-section productos-section-gestor">
                                ${pedidosHoy.length > 0 ? pedidosHoy.map(pedido => `
                                    <div class="info-pedido-gestor">
                                        <div class="producto pedidos-producto-gestor">
                                            <div class="producto-info-pedido">
                                                <h3 class="producto-nombre-pedido">Pedido #${pedido.numero}</h3>
                                                <p class="producto-descripcion-gestor">Fecha: ${new Date(pedido.fecha).toLocaleDateString('es-AR')}</p>
                                                <p class="producto-descripcion-gestor">Dirección de Envío: ${pedido.direccionEnvio}</p>
                                                <p class="producto-descripcion-gestor">Correo: ${pedido.correo}</p>
                                                <p class="producto-descripcion-gestor">Método de Pago: ${pedido.metodoDePago}</p>
                                                <div class="carrito-detalle-pedido">
                                                    <h4>Detalles del Carrito:</h4>
                                                    ${pedido.carrito.map(item => `
                                                        <p class="carrito-item-pedido">${item.producto}: $${item.precio} x ${item.cantidad}</p>
                                                    `).join('')}
                                                    <p class="producto-precio-pedido">Total: $${pedido.total}</p>
                                                </div>
                                            </div>
                                            <div class="pedido-actions">
                                                <button class=" btn-aceptar">
                                                    <picture>
                                                        <source srcset="/static/img/webp/Aceptar.webp" type="image/webp">
                                                        <img width="30" src="/static/img/Aceptar.png" alt="Aceptar" loading="lazy">
                                                    </picture>
                                                </button>
                                                <button class=" btn-cancelar">
                                                    <picture>
                                                        <source srcset="/static/img/webp/Cancelar.webp" type="image/webp">
                                                        <img width="30" src="/static/img/Cancelar.png" alt="Cancelar" loading="lazy">
                                                    </picture>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                `).join('') : '<p style="text-align: center; color: white; padding: 20px;">No hay pedidos para hoy.</p>'}
                            </div>
                        `);

                        // Eventos para volver al menú y manejar acciones de los pedidos
                        document.getElementById('volverButton').addEventListener('click', volverAlMenu);
                        document.querySelectorAll('.btn-aceptar').forEach(button => {
                            button.addEventListener('click', function () {
                                // Lógica para aceptar el pedido
                            });
                        });
                        document.querySelectorAll('.btn-cancelar').forEach(button => {
                            button.addEventListener('click', function () {
                                // Lógica para cancelar el pedido
                            });
                        });
                    })
                    .catch(error => {
                        console.error('Error:', error);
                    });
            });



            document.getElementById('preferenciasButton').addEventListener('click', function () {
                mostrarSeccion(`
                    <button id="volverButton">
                    <picture>
                    <source srcset="/static/img/webp/Salida.webp" type="image/webp">
                    <img src="/static/img/Salida.png" width="50" alt="Salir" loading="lazy">
                    </picture>
                    </button>
                    <h2>Preferencias</h2>
                    <label>Notificaciones: <input type="checkbox"></label>
                    <label>Idioma: 
                        <select>
                            <option>Español</option>
                            <option>Inglés</option>
                        </select>
                    </label>
                    
                `);
                document.getElementById('volverButton').addEventListener('click', volverAlMenu);
            });
            document.getElementById('historialButton').addEventListener('click', function () {
                mostrarSeccion(`
                    <button id="volverButton" class="volver-btn">
                        <picture>
                            <source srcset="/static/img/webp/Salida.webp" type="image/webp">
                            <img src="/static/img/Salida.png" width="50" alt="Salir" loading="lazy">
                        </picture>
                    </button>
                    <h2 class="gestorStock">Historial de Pedidos</h2>
                    <div id="pedidos-lista" class="productos-section productos-section-gestor"></div>
                `);
            
                document.getElementById('volverButton').addEventListener('click', volverAlMenu);
            
                fetch('http://localhost:3000/orden-producto')
                    .then(response => response.json())
                    .then(pedidos => {
                        console.log('Datos de pedidos recibidos:', pedidos); // Verificar estructura
            
                        // Ordenar los pedidos por número de pedido de más nuevo a más viejo
                        pedidos.sort((a, b) => b.orden_id - a.orden_id);
            
                        // Crear un mapa para almacenar los detalles de cada orden
                        const ordenesMap = new Map();
            
                        // Procesar los datos de las órdenes y productos
                        pedidos.forEach(pedido => {
                            const { orden_id, producto_id, cantidad } = pedido;
                            
                            // Inicializar el objeto de la orden si no existe
                            if (!ordenesMap.has(orden_id)) {
                                ordenesMap.set(orden_id, {
                                    id: orden_id,
                                    carrito: []
                                });
                            }
            
                            // Añadir el producto al carrito de la orden correspondiente
                            ordenesMap.get(orden_id).carrito.push({ producto_id, cantidad });
                        });
            
                        // Convertir el mapa a un array para procesar
                        const ordenesArray = Array.from(ordenesMap.values());
            
                        // Crear promesas para obtener detalles de las órdenes
                        const ordenesPromises = ordenesArray.map(async orden => {
                            try {
                                const response = await fetch('http://localhost:3000/orden-id', {
                                    method: 'POST',
                                    body: JSON.stringify({ id: orden.id }),
                                    headers: {
                                        'Content-Type': 'application/json',
                                    }
                                });
                                const data = await response.json();
                                // Devolver datos si existe y retornar el primer elemento
                                return Array.isArray(data) && data.length > 0 ? { ...data[0], carrito: orden.carrito } : null;
                            } catch (error) {
                                console.error('Error fetching orden:', error);
                                return null;
                            }
                        });
            
                        // Esperar a que todas las promesas se resuelvan
                        Promise.all(ordenesPromises)
                            .then(async ordenes => {
                                // Filtrar resultados nulos y generar HTML
                                const pedidosHtml = await Promise.all(ordenes.filter(orden => orden !== null).map(async orden => {
                                    // Obtener los detalles de cada producto en el carrito
                                    const carritoHtml = await Promise.all(orden.carrito.map(async (producto) => {
                                        try {
                                            const response = await fetch('http://localhost:3000/producto-id', {
                                                method: 'POST',
                                                body: JSON.stringify({ id: producto.producto_id }),
                                                headers: {
                                                    'Content-Type': 'application/json',
                                                }
                                            });
                                            const productoData = await response.json();
                                            const productoInfo = productoData[0] || {};
                                            return `<li class="carrito-item-pedido">${productoInfo.nombre || 'Producto no disponible'} x ${producto.cantidad}: $${productoInfo.precio || 0}</li>`;
                                        } catch (error) {
                                            console.error('Error fetching producto:', error);
                                            return '<li>Producto no disponible</li>';
                                        }
                                    })).then(items => items.join(''));
            
                                    return `
                                        <div class="info-pedido-gestor">
                                            <div class="producto pedidos-producto-gestor">
                                                <div class="producto-info-pedido">
                                                    <h3 class="producto-nombre-pedido">Pedido #${orden.id}</h3>
                                                    <p class="producto-descripcion-gestor">Fecha: ${new Date(orden.fecha).toLocaleDateString('es-AR')}</p>
                                                    <p class="producto-descripcion-gestor">Dirección de Envío: ${orden.direccion_envio || 'Dirección no disponible'}</p>
                                                    <p class="producto-descripcion-gestor">Correo: ${orden.correo || 'Correo no disponible'}</p>
                                                    <p class="producto-descripcion-gestor">Método de Pago: ${orden.metodo_pago || 'Método no disponible'}</p>
                                                    <div class="carrito-detalle-pedido">
                                                        <h4>Detalles del Carrito:</h4>
                                                        <ul>
                                                            ${carritoHtml || '<li>No hay productos en el carrito</li>'}
                                                        </ul>
                                                        <p class="producto-precio-pedido">Total: $${orden.total || 0}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    `;
                                }));
            
                                // Inyectar el HTML en el contenedor correspondiente
                                document.getElementById('pedidos-lista').innerHTML = pedidosHtml.join('');
                            })
                            .catch(error => {
                                console.error('Error processing ordenes:', error);
                            });
                    })
                    .catch(error => {
                        console.error('Error fetching pedidos:', error);
                    });
            });
            



            // fetch('/data/pedido.json')
            //     .then(response => response.json())
            //     .then(pedidos => {
            //         // Ordenar los pedidos por número de pedido de más nuevo a más viejo
            //         const pedidosHtml = pedidos.map(pedido => `
            //             <div class="info-pedido-gestor">
            //                 <div class="producto pedidos-producto-gestor">
            //                     <div class="producto-info-pedido">
            //                         <h3 class="producto-nombre-pedido">Pedido #${pedido.numero}</h3>
            //                         <p class="producto-descripcion-gestor">Fecha: ${new Date(pedido.fecha).toLocaleDateString('es-AR')}</p>
            //                         <p class="producto-descripcion-gestor">Dirección de Envío: ${pedido.direccionEnvio}</p>
            //                         <p class="producto-descripcion-gestor">Correo: ${pedido.correo}</p>
            //                         <p class="producto-descripcion-gestor">Método de Pago: ${pedido.metodoDePago}</p>
            //                         <div class="carrito-detalle-pedido">
            //                             <h4>Detalles del Carrito:</h4>
            //                             <ul>
            //                                 ${pedido.carrito.map(producto => `
            //                                     <li class="carrito-item-pedido">${producto.producto} x ${producto.cantidad ? producto.cantidad : 1}: $${producto.precio}</li>
            //                                 `).join('')}
            //                             </ul>
            //                             <p class="producto-precio-pedido">Total: $${pedido.total}</p>
            //                         </div>
            //                     </div>
            //                 </div>
            //             </div>
            //         `).join('');

            //         document.getElementById('pedidos-lista').innerHTML = pedidosHtml;

            //     })
            //     .catch(error => {
            //         console.error('Error:', error);
            //     });


        }


    }, 1000);
}

forgotPassword.addEventListener('click', (e) => {
    e.preventDefault();
    emailInput.value = '';
    passwordInput.value = '';
    errorMessage.textContent = '';
    loginSection.style.display = 'none';
    forgotPasswordSection.style.display = 'grid';
    forgotPasswordSection.style.marginTop = '17px';
});

resetBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    const forgotEmail = forgotEmailInput.value.trim();
    const newPassword = newPasswordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    if (!validateEmail(forgotEmail)) {
        resetErrorMessage.textContent = 'Por favor, ingrese un email válido.';
        setTimeout(() => {
            resetErrorMessage.textContent = '';
        }, 2000);
        return;
    }

    if (newPassword.length < 6) {
        resetErrorMessage.textContent = 'La nueva contraseña debe tener al menos 6 caracteres.';
        setTimeout(() => {
            resetErrorMessage.textContent = '';
        }, 2000);
        return;
    }

    if (newPassword !== confirmPassword) {
        resetErrorMessage.textContent = 'Las contraseñas no coinciden.';
        setTimeout(() => {
            resetErrorMessage.textContent = '';
        }, 2000);
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/recuperar-contrasena', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: forgotEmail, nuevaContrasena: newPassword }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error);
        }

        resetPassMessage.textContent = 'Contraseña actualizada exitosamente';
        setTimeout(() => {
            resetPassMessage.textContent = '';
            forgotPasswordSection.style.display = 'none';
            loginSection.style.display = 'grid';
        }, 2000);
    } catch (error) {
        console.error('Error:', error);
        resetErrorMessage.textContent = 'Error al verificar el email. Intente nuevamente.';
        setTimeout(() => {
            resetErrorMessage.textContent = '';
        }, 2000);
    }
});

signin.addEventListener('click', (e) => {
    e.preventDefault();
    emailInput.value = '';
    passwordInput.value = '';
    errorMessage.textContent = '';
    loginSection.style.display = 'none';
    registerSection.style.display = 'grid';
});

registerBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    const registerEmail = registerEmailInput.value.trim();
    const registerPassword = registerPasswordInput.value.trim();
    const confirmRegisterPassword = confirmRegisterPasswordInput.value.trim();
    const direccion = direccionInput.value.trim();
    const ciudad = ciudadInput.value.trim();
    const rol = 'usuario'; // Asigna un rol por defecto o según tu lógica

    if (direccion.length < 1) {
        registerErrorMessage.textContent = 'La dirección es obligatoria.';
        setTimeout(() => {
            registerErrorMessage.textContent = '';
        }, 2000);
        return;
    }

    if (ciudad.length < 1) {
        registerErrorMessage.textContent = 'La ciudad es obligatoria.';
        setTimeout(() => {
            registerErrorMessage.textContent = '';
        }, 2000);
        return;
    }

    if (!validateEmail(registerEmail)) {
        registerErrorMessage.textContent = 'Por favor ingresa un email válido.';
        setTimeout(() => {
            registerErrorMessage.textContent = '';
        }, 2000);
        return;
    }

    if (registerPassword.length < 6) {
        registerErrorMessage.textContent = 'La contraseña debe tener al menos 6 caracteres.';
        setTimeout(() => {
            registerErrorMessage.textContent = '';
        }, 2000);
        return;
    }

    if (registerPassword !== confirmRegisterPassword) {
        registerErrorMessage.textContent = 'Las contraseñas no coinciden.';
        setTimeout(() => {
            registerErrorMessage.textContent = '';
        }, 2000);
        return;
    }
    const registerPassMessage = document.getElementById('register-pass-message');
    // Aquí puedes añadir la lógica para registrar al usuario
    try {
        const response = await fetch('http://localhost:3000/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: registerEmail, password: registerPassword, direccion, ciudad, rol }),
        });

        if (!response.ok) {
            throw new Error('Error al registrar el usuario');
        }

        const data = await response.json();
        registerPassMessage.textContent = 'Registro exitoso';
        setTimeout(() => {
            passMessage.textContent = '';
        }, 2000);

        // Volver a la pantalla de login después de registrar al usuario
        setTimeout(() => {
            registerSection.style.display = 'none';
            loginSection.style.display = 'grid';
            passMessage.textContent = '';
            location.reload(); // Recargar la página después del registro
        }, 2000);
    } catch (error) {
        console.error('Error:', error);
        registerErrorMessage.textContent = 'Error al registrar el usuario. Intente nuevamente.';
        setTimeout(() => {
            registerErrorMessage.textContent = '';
        }, 2000);
    }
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

logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    logoutSection.style.display = 'none';
    loginSection.style.display = 'grid';
    passMessage.textContent = 'Has cerrado sesión exitosamente';
    setTimeout(() => {
        passMessage.textContent = '';
        // Borrar la sesión de localStorage y recargar la página
        localStorage.removeItem('session');
        window.location.reload();
    }, 2000);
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


let productos = [];
let productosEnCarrito = [];

// Función para obtener productos desde el archivo JSON
async function obtenerProductos() {
    try {
        const response = await fetch('http://localhost:3000/productos');
        if (!response.ok) {
            throw new Error('Error al cargar los productos');
        }
        productos = await response.json();
        generarGaleriaProductos(); // Llamar a la función para generar la galería después de cargar los productos
    } catch (error) {
        console.error('Error:', error);
    }
}

function actualizarCarrito() {
    productosLista.innerHTML = ''; // Resetear el contenido del carrito

    let totalCantidadCarrito = 0;
    let totalPrecioCarrito = 0;

    productosEnCarrito.forEach((producto) => {
        const productoElement = document.createElement('div');
        productoElement.classList.add('producto');
        productoElement.innerHTML = `
            <img loading="lazy" src="${producto.imagen}" alt="Imagen del producto" class="producto-img">
            <div class="producto-info">
                <h3 class="producto-nombre">${producto.nombre}</h3>
                <p class="producto-descripcion">${producto.descripcion}</p>
            </div>
            <div class="producto-controles">
            <button class="btn-disminuir">
            <picture>
            <source srcset="/static/img/webp/menos.webp" type="image/webp">
            <img src="/static/img/menos.png" width="30" alt="menos" loading="lazy">
            </picture>
            </button>
            <span class="producto-cantidad">${producto.cantidad}</span>
            <button class="btn-aumentar">
            <picture>
            <source srcset="/static/img/webp/plus.webp" type="image/webp">
            <img src="/static/img/plus.png" width="30" alt="más" loading="lazy">
        </picture>
        </button>
        </div>

        `;

        productoElement.querySelector('.btn-disminuir').addEventListener('click', () => {
            if (producto.cantidad > 0) {
                producto.cantidad--;
                if (producto.cantidad === 0) {
                    productosEnCarrito = productosEnCarrito.filter(item => item.nombre !== producto.nombre);
                }
                actualizarCarrito();
                actualizarGaleria();
            }
        });

        productoElement.querySelector('.btn-aumentar').addEventListener('click', () => {
            if (producto.cantidad < producto.stock) {
                producto.cantidad++;
                actualizarCarrito();
                actualizarGaleria();
            }
        });

        totalCantidadCarrito += producto.cantidad;
        totalPrecioCarrito += producto.cantidad * producto.precio;

        productosLista.appendChild(productoElement);
    });

    totalCantidad.innerText = totalCantidadCarrito;
    totalPrecio.innerText = totalPrecioCarrito.toFixed(2);

    // Actualizar visibilidad del botón de comprar
    actualizarBotonComprar();
}

// Función para actualizar la visibilidad del botón de comprar
function actualizarBotonComprar() {
    const botonComprar = document.getElementById('boton-comprar');
    if (productosEnCarrito.length > 0) {
        botonComprar.style.display = 'block';
    } else {
        botonComprar.style.display = 'none';
    }
}

carritoBtn.addEventListener('click', () => {
    if (carritoProductos.style.display == 'none') {
        carritoProductos.style.display = 'grid';
        actualizarCarrito();
    } else {
        carritoProductos.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const carritoButton = document.getElementById('carrito');
    const carritoSlide = document.getElementById('carritoProductos');
    const closeButton = document.querySelector('.cerrar-slide');

    carritoButton.addEventListener('click', () => {
        carritoSlide.style.width = '350px'; // Ancho del panel deslizante
        irArriba.style.display = 'none';
    });

    closeButton.addEventListener('click', () => {
        carritoSlide.classList.remove('mostrar');
        setTimeout(() => {

            carritoSlide.style.display = 'none';
            irArriba.style.display = 'block';
        }, 100); // Duración de la transición
    });

    obtenerProductos(); // Cargar productos al iniciar
});

const productosSection = document.getElementById('productos');

function generarGaleriaProductos() {
    productosSection.innerHTML = ''; // Limpiar la galería de productos

    // Agrupar productos por categoría
    const productosPorCategoria = productos.reduce((acc, producto) => {
        if (!acc[producto.categoria]) {
            acc[producto.categoria] = [];
        }
        acc[producto.categoria].push(producto);
        return acc;
    }, {});

    // Iterar sobre las categorías y productos
    Object.keys(productosPorCategoria).forEach(categoria => {
        const productosDeCategoria = productosPorCategoria[categoria];

        // Crear y agregar el encabezado de la categoría
        const categoriaElement = document.createElement('h2');
        categoriaElement.innerText = categoria;
        categoriaElement.classList.add('h2-categoria');
        categoriaElement.id = categoria.toLowerCase();
        productosSection.appendChild(categoriaElement);

        // Crear y agregar los productos de la categoría
        productosDeCategoria.forEach(producto => {
            const productoElement = document.createElement('div');
            productoElement.classList.add('producto-galeria');
            productoElement.setAttribute('data-id', producto.id); // Asignar un identificador único

            productoElement.innerHTML = `
            <div class="producto-galeria">
                <img loading="lazy" src="${producto.imagen}" alt="Imagen del producto" class="producto-img">
                <div class="producto-info">
                    <h2 class="producto-nombre">${producto.nombre}</h2>
                    <p class="producto-descripcion">${producto.descripcion}</p>
                    <p class="producto-precio">$${producto.precio}</p>
                    </div>
                    <div class="producto-controles">
                    <button class="btn-disminuir">
                    <picture>
                    <source srcset="/static/img/webp/menos.webp" type="image/webp">
                    <img src="/static/img/menos.png" width="30" alt="menos" loading="lazy">
                    </picture>
                    </button>
                    <span class="producto-cantidad">${producto.cantidad}</span>
                    <button class="btn-aumentar">
                    <picture>
                    <source srcset="/static/img/webp/plus.webp" type="image/webp">
                    <img src="/static/img/plus.png" width="30" alt="más" loading="lazy">
                    </picture>
                    </button>
                    </div>

                </div>
            </div>
            `;

            // Lógica de disminuir cantidad
            productoElement.querySelector('.btn-disminuir').addEventListener('click', () => {
                if (producto.cantidad > 0) {
                    producto.cantidad--;
                    if (producto.cantidad === 0) {
                        productosEnCarrito = productosEnCarrito.filter(item => item.id !== producto.id);
                    }
                    actualizarGaleria();
                    actualizarCarrito();
                }
            });

            // Lógica de aumentar cantidad
            productoElement.querySelector('.btn-aumentar').addEventListener('click', () => {
                if (producto.cantidad < producto.stock) {
                    producto.cantidad++;
                    const productoExistente = productosEnCarrito.find(item => item.id === producto.id);
                    if (!productoExistente) {
                        productosEnCarrito.push(producto);
                    }
                    actualizarGaleria();
                    actualizarCarrito();
                }
            });

            productosSection.appendChild(productoElement);
        });
    });
}


function actualizarGaleria() {
    const productoElements = document.querySelectorAll('.producto-galeria');

    productoElements.forEach(element => {
        const productoId = element.getAttribute('data-id');
        const producto = productos.find(p => p.id == productoId);

        if (producto) {
            const cantidadElement = element.querySelector('.producto-cantidad');
            cantidadElement.textContent = producto.cantidad;
        }
    });
}

function agregarAlCarrito(producto) {
    const productoExistente = productosEnCarrito.find(item => item.id === producto.id);

    if (productoExistente) {
        if (productoExistente.cantidad < producto.stock) {
            productoExistente.cantidad++;
        }
    } else {
        if (producto.cantidad > 0) {
            productosEnCarrito.push({ ...producto });
        }
    }

    actualizarCarrito();
}

const searchForm = document.querySelector('.search-bar');
const searchInput = document.getElementById('searchInput');
const clearFilterBtn = document.createElement('button');

clearFilterBtn.textContent = 'Borrar Filtros'; // Añadir texto al botón
clearFilterBtn.style.display = 'none'; // Inicialmente oculto
clearFilterBtn.classList.add('btn-clear-filter'); // Añadir clase para estilos

clearFilterBtn.addEventListener('click', () => {
    searchInput.value = '';
    generarGaleriaProductos(); // Regenerar la galería sin filtros
    clearFilterBtn.style.display = 'none'; // Ocultar el botón de borrar filtros
});

searchForm.appendChild(clearFilterBtn);

searchForm.addEventListener('submit', buscarProductos);

function buscarProductos(event) {
    event.preventDefault();
    const query = searchInput.value.toLowerCase();

    // Filtrar los productos que coinciden con el término de búsqueda
    const resultados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(query) ||
        producto.descripcion.toLowerCase().includes(query)
    );

    // Mostrar los resultados filtrados
    mostrarResultados(resultados);
    clearFilterBtn.style.display = 'grid'; // Mostrar el botón después de la búsqueda
}

function mostrarResultados(resultados) {
    productosSection.innerHTML = ''; // Limpiar la galería de productos

    // Mostrar el botón "Borrar Filtros" encima de los productos
    clearFilterBtn.style.display = 'flex';
    productosSection.appendChild(clearFilterBtn);

    resultados.forEach(producto => {
        const productoElement = document.createElement('div');
        productoElement.classList.add('producto-galeria');
        productoElement.setAttribute('data-id', producto.id); // Asignar un identificador único

        productoElement.innerHTML = `
            <div class="producto-galeria">
                <img loading="lazy" src="${producto.imagen}" alt="Imagen del producto" class="producto-img">
                <div class="producto-info">
                    <h2 class="producto-nombre">${producto.nombre}</h2>
                    <p class="producto-descripcion">${producto.descripcion}</p>
                    <p class="producto-precio">$${producto.precio}</p>
                </div>
                <div class="producto-controles">
                    <button class="btn-disminuir">
                        <picture>
                            <source srcset="/static/img/webp/menos.webp" type="image/webp">
                            <img src="/static/img/menos.png" width="30" alt="menos" loading="lazy">
                        </picture>
                    </button>
                    <span class="producto-cantidad">${producto.cantidad}</span>
                    <button class="btn-aumentar">
                        <picture>
                            <source srcset="/static/img/webp/plus.webp" type="image/webp">
                            <img src="/static/img/plus.png" width="30" alt="más" loading="lazy">
                        </picture>
                    </button>
                </div>
            </div>
        `;

        // Lógica de disminuir cantidad
        productoElement.querySelector('.btn-disminuir').addEventListener('click', () => {
            if (producto.cantidad > 0) {
                producto.cantidad--;
                if (producto.cantidad === 0) {
                    productosEnCarrito = productosEnCarrito.filter(item => item.id !== producto.id);
                }
                mostrarResultados(resultados); // Actualizar resultados con el filtro aplicado
                actualizarCarrito();
            }
        });

        // Lógica de aumentar cantidad
        productoElement.querySelector('.btn-aumentar').addEventListener('click', () => {
            if (producto.cantidad < producto.stock) {
                producto.cantidad++;
                const productoExistente = productosEnCarrito.find(item => item.id === producto.id);
                if (!productoExistente) {
                    productosEnCarrito.push(producto);
                }
                mostrarResultados(resultados); // Actualizar resultados con el filtro aplicado
                actualizarCarrito();
            }
        });

        productosSection.appendChild(productoElement);
    });
}




const botonComprar = document.getElementById('boton-comprar');
let estaComprando = false;

function toggleEstadoCompra() {
    estaComprando = !estaComprando;

    if (estaComprando) {
        productosLista.style.display = 'none';
        document.querySelector('.carrito-total').style.display = 'none';
        document.querySelector('.fondo-carrito').style.display = 'none';
        botonComprar.textContent = 'Volver';
        botonComprar.style.top = '0';

        // Crear elementos para el formulario de envío
        const formularioEnvio = document.createElement('form');
        formularioEnvio.id = 'formulario-envio';
        formularioEnvio.innerHTML = `
            <div class="formulario-envio">
                <h3>Datos de envío</h3>
                <input type="mail" id="email" placeholder="Email" required>
                <input type="text" id="direccion-envio" placeholder="Dirección" required>
                <input type="text" id="ciudad-envio" placeholder="Ciudad" required>
            </div>
            <div class="medios-pago">
                <h3>Medios de pago</h3>
<select id="metodo-pago" required>
    <option disabled selected value="">Seleccione un método de pago</option>
    <option value="Tarjeta de crédito/débito">Tarjeta de crédito/débito</option>
    <option value="Mercado Pago">Mercado Pago</option>
    <option value="Transferencia bancaria">Transferencia bancaria</option>
</select>

            </div>
            <button type="submit" id="finalizar-pedido">Finalizar pedido</button>
            <p id="mensaje-exito" style="display: none; color: #26ff00;">Pedido exitoso. Gracias por su compra</p>
        `;

        // Insertar el formulario después del botón de comprar
        botonComprar.parentNode.insertBefore(formularioEnvio, botonComprar.nextSibling);

        // Verificar si el usuario está registrado y tiene datos guardados
        const sesionUsuario = JSON.parse(localStorage.getItem('session'));
        if (sesionUsuario && sesionUsuario.direccion && sesionUsuario.ciudad) {
            document.getElementById('direccion-envio').value = sesionUsuario.direccion;
            document.getElementById('ciudad-envio').value = sesionUsuario.ciudad;
            document.getElementById('email').value = sesionUsuario.email;
        }

        // Agregar evento de submit al formulario
        formularioEnvio.addEventListener('submit', function (e) {
            e.preventDefault();

            // Obtén los datos del formulario
            const direccionEnvio = document.getElementById('direccion-envio').value;
            const ciudadEnvio = document.getElementById('ciudad-envio').value;
            const metodoPago = document.getElementById('metodo-pago').value;
            const email = sesionUsuario ? sesionUsuario.email : document.getElementById('email').value;

            console.log('Productos en carrito:', productosEnCarrito);

            // Calcula el total del carrito
            let totalPrecioCarrito = productosEnCarrito.reduce((total, producto) => total + (producto.precio * producto.cantidad), 0);

            // Prepara los datos para enviar
            const datos = {
                direccion_envio: direccionEnvio,
                ciudad_envio: ciudadEnvio,
                metodo_pago: metodoPago,
                productos: productosEnCarrito.map(p => `${p.nombre}: ${p.cantidad}`).join(',\n'),
                total_carrito: totalPrecioCarrito,
                email: email,
                reply_to: email
            };
            // Inicializa EmailJS con tu User ID
            emailjs.init('h15rDXye92HYOJZnl'); // Reemplaza con tu User ID

            // Función para enviar el correo
            emailjs.send('service_4jqr6gy', 'template_mt5s14w', datos)
                .then((response) => {
                    console.log('Éxito:', response);
                    document.getElementById('mensaje-exito').style.display = 'block';
                    setTimeout(() => {
                        location.reload();
                    }, 3000);
                }, (error) => {
                    console.error('Error al enviar correo:', error);
                });

            // Intentar enviar la información a /carrito en el servidor
            fetch('http://localhost:3000/carrito', {
                method: 'POST',
                body: JSON.stringify({
                    total: totalPrecioCarrito,
                    direccion_envio: direccionEnvio,
                    correo: email,
                    metodo_pago: metodoPago,
                    productos: productosEnCarrito
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Error al intentar enviar la información al carrito: ' + response.statusText);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log('Intento de envío de información al carrito con éxito:', data);
                })
                .catch(error => {
                    console.error('Error al intentar enviar la información al carrito:', error);
                });
        });



    } else {
        productosLista.style.display = 'grid';
        document.querySelector('.carrito-total').style.display = 'block';
        document.querySelector('.fondo-carrito').style.display = 'block';
        document.querySelector('#formulario-envio')?.remove();
        botonComprar.textContent = 'Comprar';
    }
}

botonComprar.addEventListener('click', toggleEstadoCompra);
