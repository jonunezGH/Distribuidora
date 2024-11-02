CREATE DATABASE Produccion_Distribuidora;

USE DATABASE Produccion_Distribuidora;

CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    categoria VARCHAR(100),
    stock INT NOT NULL,
    imagen VARCHAR(255),
    cantidad INT DEFAULT 0
);


CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    direccion VARCHAR(255),
    ciudad VARCHAR(100),
    rol ENUM('gestor', 'usuario') NOT NULL
);




    INSERT INTO usuarios (email, password, direccion, ciudad, rol)
    VALUES
        ('admin@gmail.com', 'admin1234', NULL, NULL, 'gestor'),
        ('franciscosule@gmail.com', '1q2w@@', 'Vera 3614', 'Santa Fe', 'usuario');

INSERT INTO productos (nombre, descripcion, precio, categoria, stock, imagen, cantidad)
VALUES
    ('Cerveza Patagonia', 'Cerveza Patagonia 440cc IPA Estelar', 1200, 'Cerveza', 20, '/static/img/productos/Cerveza Patagonia 440cc IPA Estelar.jpg', 0),
    ('Cerveza Budweiser', 'Cerveza Budweiser 355cc', 950, 'Cerveza', 15, '/static/img/productos/bud.jpeg', 0),
    ('Cerveza Quilmes Cristal', 'Cerveza Quilmes Cristal 1L', 800, 'Cerveza', 30, '/static/img/productos/Cerveza Quilmes Cristal 1L.jpg', 0),
    ('Cerveza Imperial Golden', 'Cerveza Imperial Golden 1L', 900, 'Cerveza', 25, '/static/img/productos/Cerveza Imperial Golden 1L.jpg', 0),
    ('Cerveza Stella Artois', 'Cerveza Stella Artois 330cc', 850, 'Cerveza', 20, 'https://www.lacoopeencasa.coop/media/lcec/publico/articulos/4/e/9/4e93227c2acf2be02dc204c370d20816', 0),
    ('Cerveza Schneider', 'Cerveza Schneider 500cc', 1000, 'Cerveza', 18, 'https://dcdn.mitiendanube.com/stores/001/714/239/products/chaban-1-141-0674b1e0206c89b0cb16226673727370-1024-1024.png', 0),
    ('Cerveza Brahma', 'Cerveza Brahma 1L', 950, 'Cerveza', 22, 'https://masonlineprod.vtexassets.com/arquivos/ids/311666-800-auto?v=638400009689500000&width=800&height=auto&aspect=true', 0),
    ('Cerveza Corona', 'Cerveza Corona 330cc', 1050, 'Cerveza', 15, 'https://masonlineprod.vtexassets.com/arquivos/ids/184480/Cerveza-Rubia-Corona-330-Cc-1-462778.jpg?v=637841630114030000', 0),
    ('Cerveza Patagonia Amber', 'Cerveza Patagonia Amber 440cc', 1100, 'Cerveza', 10, 'https://beermarket.com.ar/wp-content/uploads/2023/07/amberx1.png', 0),
    ('Whisky Jack Daniel\'s', 'Whisky Jack Daniel\'s 750ml', 3000, 'Whisky', 12, 'https://dcdn.mitiendanube.com/stores/503/976/products/jac-daniels-regular-old-nro7-transparente1-6e5dc12cd05e02046116474489306999-480-0.png', 0),
    ('Whisky Johnnie Walker Red Label', 'Whisky Jack Daniel\s 750ml', 2500, 'Whisky', 15, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCBxCRbBOzrWTxFHra0_MRCLwQ0mSyzNdYHw&s', 0),
    ('Whisky Chivas Regal 12', 'Whisky Chivas Regal 12 años 750ml', 3200, 'Whisky', 8, 'https://acdn.mitiendanube.com/stores/968/403/products/chivas-500ml1-017385c908d2bd86ef16218188620624-640-0.png', 0),
    ('Whisky Ballantine\'s', 'Whisky Ballantine\'s 700ml', 2700, 'Whisky', 14, 'https://acdn.mitiendanube.com/stores/798/865/products/119497880-20b8dd2f732e8ad9b716974410161700-480-0.jpg', 0),
    ('Whisky Glenfiddich 12', 'Whisky Glenfiddich 12 años 700ml', 3500, 'Whisky', 10, 'https://m.media-amazon.com/images/I/81aZPDbUwXL._AC_SL1500_.jpg', 0),
    ('Vino Malbec Bodega Catena Zapata', 'Vino Malbec Catena Zapata 750ml', 3500, 'Vinos', 20, 'https://www.espaciovino.com.ar/media/default/0001/53/thumb_52813_default_big.jpeg', 0),
    ('Vino Cabernet Sauvignon Bodega Norton', 'Vino Cabernet Sauvignon Norton 750ml', 3300, 'Vinos', 25, 'https://shop.norton.com.ar/cdn/shop/files/Select-Cabernet_1000x1000_3c326158-9a01-4c78-a0c1-fbfb7ac0a093_1200x1200.png?v=1692878125', 0),
    ('Vino Torrontés Bodega El Esteco', 'Vino Torrontés El Esteco 750ml', 2900, 'Vinos', 15, 'https://www.espaciovino.com.ar/media/default/0001/70/thumb_69029_default_medium.jpeg', 0),
    ('Vino Merlot Bodega Trapiche', 'Vino Merlot Trapiche 750ml', 3000, 'Vinos', 18, 'https://www.espaciovino.com.ar/media/default/0001/55/thumb_54094_default_big.jpeg', 0),
    ('Tequila José Cuervo Especial', 'Tequila José Cuervo Especial 700ml', 3000, 'Tequila', 12, 'https://http2.mlstatic.com/D_NQ_NP_748148-MLA44792229369_022021-O.webp', 0),
    ('Tequila Don Julio Blanco', 'Tequila Don Julio Blanco 700ml', 3500, 'Tequila', 10, 'https://latavernaclub.com/wp-content/uploads/2024/04/don-julio-blanco.png', 0),
    ('Tequila Espolón Reposado', 'Tequila Espolón Reposado 700ml', 3200, 'Tequila', 8, 'https://crownwineandspirits.com/cdn/shop/products/espolon-tequila-espolon-anejo-tequila-750ml-31515668512861.jpg?v=1664302588&width=900', 0),
    ('Ginebra Beefeater', 'Ginebra Beefeater 700ml', 2800, 'Ginebra', 10, 'https://www.espaciovino.com.ar/media/default/0001/59/thumb_58420_default_medium.jpeg', 0),
    ('Ginebra Tanqueray', 'Ginebra Tanqueray 700ml', 2900, 'Ginebra', 12, 'https://jumboargentina.vtexassets.com/arquivos/ids/791071/Gin-Tanqueray-Dry-700-Ml-1-875755.jpg?v=638283369906400000', 0),
    ('Ginebra Bombay Sapphire', 'Ginebra Bombay Sapphire 700ml', 3200, 'Ginebra', 8, 'https://media.revistagq.com/photos/61b21d99d4e84b8285df941c/1:1/w_769,h_769,c_limit/Bombay%20Sapphire.jpg', 0),
    ('Aperol', 'Aperol 700ml', 2200, 'Aperitivos', 15, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdWhJL9HzBXKgxJ8YMf9jlhvBmdoMTji1uOQ&s', 0),
    ('Campari', 'Campari 700ml', 2300, 'Aperitivos', 20, 'https://beermarket.com.ar/wp-content/uploads/2020/11/750-ml.png', 0),
    ('Amaretto Disaronno', 'Amaretto Disaronno 700ml', 2500, 'Aperitivos', 10, 'https://http2.mlstatic.com/D_NQ_NP_892349-MLA42665817678_072020-O.webp', 0),
    ('Licor Baileys', 'Licor Baileys 700ml', 2700, 'Licores', 12, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBPlZBH5QqyRjCqLdb-IoJpUj923W7hjPXNQ&s', 0),
    ('Fernet Branca', 'Fernet Branca 750ml', 2700, 'Aperitivos', 12, 'https://beermarket.com.ar/wp-content/uploads/2020/11/750ml.png', 0);

CREATE TABLE orden (
    id INT AUTO_INCREMENT PRIMARY KEY,
	fecha DATE DEFAULT CURRENT_TIMESTAMP, 
    total DECIMAL(10, 2) NOT NULL,
    direccion_envio VARCHAR(255),
    correo VARCHAR(255),
    metodo_pago SET('Tarjeta de crédito/débito','Mercado Pago','Transferencia bancaria')
);

CREATE TABLE orden_producto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    orden_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT DEFAULT 1,
    FOREIGN KEY (orden_id) REFERENCES orden(id),
	FOREIGN KEY (producto_id) REFERENCES productos(id)
);


ALTER TABLE orden ADD COLUMN estado VARCHAR(20) DEFAULT 'pendiente';