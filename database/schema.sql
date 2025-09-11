-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS etc_vallenas;
USE etc_vallenas;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'cliente', 'empleado') NOT NULL,
    telefono VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de maquinarias
CREATE TABLE IF NOT EXISTS maquinarias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo ENUM('excavadora', 'cargador', 'volquete', 'rodillo') NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    descripcion TEXT,
    especificaciones TEXT,
    precio_hora DECIMAL(10,2),
    estado ENUM('disponible', 'mantenimiento', 'alquilada') NOT NULL,
    imagen_principal VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de cotizaciones
CREATE TABLE IF NOT EXISTS cotizaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT,
    maquinaria_id INT,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    horas_estimadas INT,
    precio_total DECIMAL(10,2),
    estado ENUM('pendiente', 'aprobada', 'rechazada') DEFAULT 'pendiente',
    mensaje TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES usuarios(id),
    FOREIGN KEY (maquinaria_id) REFERENCES maquinarias(id)
);

-- Tabla de proyectos
CREATE TABLE IF NOT EXISTS proyectos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    ubicacion VARCHAR(200),
    fecha_inicio DATE,
    fecha_fin DATE,
    estado ENUM('planificado', 'en_proceso', 'completado', 'cancelado') NOT NULL,
    cliente_id INT,
    imagen_principal VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES usuarios(id)
);

-- Tabla de servicios
CREATE TABLE IF NOT EXISTS servicios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio_base DECIMAL(10,2),
    duracion_estimada VARCHAR(50),
    categoria ENUM('alquiler', 'mantenimiento', 'reparacion') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de mantenimientos
CREATE TABLE IF NOT EXISTS mantenimientos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    maquinaria_id INT NOT NULL,
    tipo ENUM('preventivo', 'correctivo') NOT NULL,
    descripcion TEXT,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE,
    costo DECIMAL(10,2),
    estado ENUM('programado', 'en_proceso', 'completado') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (maquinaria_id) REFERENCES maquinarias(id)
);

-- Tabla de repuestos
CREATE TABLE IF NOT EXISTS repuestos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL,
    codigo VARCHAR(50) UNIQUE,
    categoria VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_maquinarias_estado ON maquinarias(estado);
CREATE INDEX idx_cotizaciones_estado ON cotizaciones(estado);
CREATE INDEX idx_proyectos_estado ON proyectos(estado);
CREATE INDEX idx_usuarios_email ON usuarios(email);

-- Insertar datos de prueba
INSERT INTO usuarios (nombre, email, password, rol) VALUES
('Administrador', 'admin@etcvallenas.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

INSERT INTO maquinarias (nombre, tipo, modelo, estado) VALUES
('Excavadora CAT 320', 'excavadora', 'CAT 320', 'disponible'),
('Cargador Frontal Komatsu', 'cargador', 'WA380-6', 'disponible'),
('Volquete Volvo', 'volquete', 'FMX 440', 'disponible');
