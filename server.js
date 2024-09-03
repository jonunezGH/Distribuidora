const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const {hashPassword, authPassword} = require( './utils/hashpws.js');


const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Configura la conexión a la base de datos
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Cacciabue451',
    database: 'Produccion_Distribuidora'
});

connection.connect((err) => {
    if (err) throw err;
    console.log('Conectado a la base de datos MySQL!');
});


app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});

// Define las rutas
app.get('/productos', (req, res) => {
    connection.query('SELECT * FROM productos', (err, results) => {
        if (err) {
            console.error('Error al obtener productos:', err);
            res.status(500).json({ error: 'Error al obtener productos' });
        } else {
            res.json(results);
        }
    });
});

app.get('/usuarios', (req, res) => {
    connection.query('SELECT * FROM usuarios', (err, results) => {
        if (err) {
            console.error('Error al obtener usuarios:', err);
            res.status(500).json({ error: 'Error al obtener usuarios' });
        } else {
            res.json(results);
        }
    });
});

app.post('/usuario-login',(req,res)=>{
    let email = req.body.email;
    let password = req.body.password;
    if(email){
        connection.query('SELECT * FROM usuarios WHERE email = ?',[email],(err,results)=>{
            if(err){
                console.error("Error al obtener email",err);
                res.status(500),json({error: "Error al obtener email"});
            }else{
                authPassword(password,results[0].password)
                    .then(auth=>{
                        console.log(auth);
                        let user = {
                            email : results[0].email,
                            direccion : results[0].direccion,
                            ciudad : results[0].ciudad,
                            rol : results[0].rol
                        }
                        res.send(user);
                    })
                    .catch(err=>{
                        console.log(err);
                        res.send(err);
                    })
            }
        })
    }
    
})

app.post('/agregar-producto', (req, res) => {
    const { nombre, descripcion, precio, categoria, stock, imagen, cantidad } = req.body;
    console.log(nombre,descripcion,precio,cantidad);
    const query = 'INSERT INTO productos (nombre, descripcion, precio, categoria, stock, imagen, cantidad) VALUES (?, ?, ?, ?, ?, ?, ?)';
    connection.query(query, [nombre, descripcion, precio, categoria, stock, imagen, cantidad || 0], (err, results) => {
        if (err) {
            console.error('Error al insertar producto:', err);
            res.status(500).json({ error: 'Error al insertar producto' });
        } else {
            console.log("Producto agregado correctamente!");
            res.json({ id: results.insertId, nombre, descripcion, precio, categoria, stock, imagen, cantidad: cantidad || 0 });
        }
    });
});

app.post('/usuarios', (req, res) => {
    const { email, password, direccion, ciudad, rol } = req.body;
    hashPassword(password)
        .then(hash =>{
            const query = 'INSERT INTO usuarios (email, password, direccion, ciudad, rol) VALUES (?, ?, ?, ?, ?)';
            connection.query(query, [email, hash, direccion, ciudad, rol], (err, results) => {
                if (err) {
                    console.error('Error al insertar usuario:', err);
                    res.status(500).json({ error: 'Error al insertar usuario' });
                } else {
                    res.json({ id: results.insertId, email, direccion, ciudad, rol });
                    console.log("Contraseña hasehada: ",hash);
                }
            });
        })
        .catch(err=>{
            console.error("Error hasheando contraseña: ",err);
        })
});

app.post('/carrito',(req,res)=>{
    // const fecha = new Date();
    // const hoy = `${fecha.getFullYear()}-${fecha.getMonth()}-${fecha.getDate()}`;
    // console.log(hoy)
    const {total,direccion_envio,correo,metodo_pago,productos} = req.body;

    const queryOrden = 'INSERT INTO orden (total, direccion_envio, correo, metodo_pago) VALUES (?, ?, ?, ?)';
    connection.query(queryOrden, [total, direccion_envio, correo, metodo_pago], (err, results) => {
        if (err) {
            console.error('Error al crear pedido:', err);
            res.status(500).json({ error: 'Error al crear pedido' });
        }

        const idOrden = results.insertId;
        console.log("Pedido creado correctamente con ID:", idOrden);

        const query_orden_productos = 'INSERT INTO orden_producto (orden_id,producto_id) VALUES ?';

        const valores = productos.map(producto => [idOrden, producto.id]);

            console.log(valores)
        connection.query(query_orden_productos, [valores], (err, results) => {
            if (err) {
                console.error('Error al crear orden_pedido:', err);
                return res.status(500).json({ error: 'Error al crear orden_pedido' });
            }

            console.log("Orden_Pedido creado correctamente!");
            res.json({ success: true, message: 'Pedido y productos añadidos correctamente.' });
        });

    });

})

app.put('/recuperar-contrasena', (req, res) => {
    const { email, nuevaContrasena } = req.body;
    connection.query('SELECT * FROM usuarios WHERE email = ?', [email], (err, results) => {
        if (err) {
            console.error('Error al buscar usuario:', err);
            res.status(500).json({ error: 'Error al buscar usuario' });
        } else if (results.length === 0) {
            res.status(404).json({ error: 'Usuario no encontrado' });
        } else {
            hashPassword(nuevaContrasena)
            .then(hash =>{
                const query = 'UPDATE usuarios SET password = ? WHERE email = ?';
                connection.query(query, [hash, email], (err, results) => {
                    if (err) {
                        console.error('Error al modificar contraseña:', err);
                        res.status(500).json({ error: 'Error al modificar contraseña' });
                    } else {
                        res.json({ message: 'Contraseña modificada exitosamente' });
                    }
                });
            })
            .catch(err=>{
                console.error("Error hasheando contraseña: ",err);
            })
        } 
    });
});
