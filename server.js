const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// Configura la conexión a la base de datos
const connection = mysql.createConnection({
    host: '208.67.222.222',
    user: 'root',
    password: '1q2w@@',
    database: 'Produccion_Distribuidora'
});

connection.connect((err) => {
    if (err) throw err;
    console.log('Conectado a la base de datos MySQL!');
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
            console.error('Error al obtener productos:', err);
            res.status(500).json({ error: 'Error al obtener productos' });
        } else {
            res.json(results);
        }
    });
});

app.post('/productos', (req, res) => {
    const { nombre, descripcion, precio, categoria, stock, imagen, cantidad } = req.body;
    const query = 'INSERT INTO productos (nombre, descripcion, precio, categoria, stock, imagen, cantidad) VALUES (?, ?, ?, ?, ?, ?, ?)';
    connection.query(query, [nombre, descripcion, precio, categoria, stock, imagen, cantidad || 0], (err, results) => {
        if (err) {
            console.error('Error al insertar producto:', err);
            res.status(500).json({ error: 'Error al insertar producto' });
        } else {
            res.json({ id: results.insertId, nombre, descripcion, precio, categoria, stock, imagen, cantidad: cantidad || 0 });
        }
    });
});

app.post('/usuarios', (req, res) => {
    const { email, password, direccion, ciudad, rol } = req.body;
    const query = 'INSERT INTO usuarios (email, password, direccion, ciudad, rol) VALUES (?, ?, ?, ?, ?)';
    connection.query(query, [email, password, direccion, ciudad, rol], (err, results) => {
        if (err) {
            console.error('Error al insertar usuario:', err);
            res.status(500).json({ error: 'Error al insertar usuario' });
        } else {
            res.json({ id: results.insertId, email, direccion, ciudad, rol });
        }
    });
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
