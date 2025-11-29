CREATE DATABASE inventariodb;
USE inventariodb;

CREATE TABLE categorias (
	id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE productos (
	id INT AUTO_INCREMENT PRIMARY KEY,
	sku VARCHAR(100) NOT NULL,
	nombre VARCHAR(100) NOT NULL,
	precio DECIMAL(10,2) NOT NULL,
	stock INT NOT NULL DEFAULT 0,
	categoria_id INT NOT NULL,
	FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

CREATE TABLE movimientos (
	id INT AUTO_INCREMENT PRIMARY KEY,
	producto_id INT NOT NULL,
	tipo ENUM('entrada', 'salida') NOT NULL,
	cantidad INT NOT NULL,
	fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
);