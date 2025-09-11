<?php
// Configuración de la base de datos
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'etc_vallenas');

// Configuración del sitio
define('SITE_URL', 'http://localhost/ETC-Vallenas');
define('SITE_NAME', 'ETC Vallenas');
define('ADMIN_EMAIL', 'admin@etcvallenas.com');

// Conexión a la base de datos
function connectDB() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_error) {
        die("Error de conexión: " . $conn->connect_error);
    }
    return $conn;
}

// Funciones de seguridad
function sanitizeInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Manejo de sesiones
session_start();

// Funciones de autenticación
function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

function requireLogin() {
    if (!isLoggedIn()) {
        header('Location: ' . SITE_URL . '/auth/login.php');
        exit();
    }
}

// Funciones para manejar cotizaciones
function saveCotizacion($datos) {
    $conn = connectDB();
    
    $sql = "INSERT INTO cotizaciones (nombre, email, telefono, tipo_maquina, fecha_inicio, fecha_fin, mensaje) 
            VALUES (?, ?, ?, ?, ?, ?, ?)";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssssss", 
        $datos['nombre'],
        $datos['email'],
        $datos['telefono'],
        $datos['tipo_maquina'],
        $datos['fecha_inicio'],
        $datos['fecha_fin'],
        $datos['mensaje']
    );
    
    $result = $stmt->execute();
    $stmt->close();
    $conn->close();
    
    return $result;
}

// Función para enviar emails
function sendEmail($to, $subject, $message) {
    $headers = "From: " . SITE_NAME . " <" . ADMIN_EMAIL . ">\r\n";
    $headers .= "Reply-To: " . ADMIN_EMAIL . "\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    return mail($to, $subject, $message, $headers);
}

// Funciones para manejar archivos
function uploadFile($file, $destination) {
    $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
    $maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!in_array($file['type'], $allowedTypes)) {
        return ['success' => false, 'message' => 'Tipo de archivo no permitido'];
    }
    
    if ($file['size'] > $maxSize) {
        return ['success' => false, 'message' => 'El archivo es demasiado grande'];
    }
    
    $filename = uniqid() . '_' . basename($file['name']);
    $targetPath = $destination . $filename;
    
    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        return ['success' => true, 'filename' => $filename];
    } else {
        return ['success' => false, 'message' => 'Error al subir el archivo'];
    }
}

// Funciones de utilidad
function formatDate($date) {
    return date('d/m/Y', strtotime($date));
}

function formatCurrency($amount) {
    return 'S/ ' . number_format($amount, 2);
}

// Manejo de errores personalizado
function customErrorHandler($errno, $errstr, $errfile, $errline) {
    $message = date('Y-m-d H:i:s') . ": [$errno] $errstr in $errfile on line $errline\n";
    error_log($message, 3, __DIR__ . '/error.log');
    
    if (defined('ENVIRONMENT') && ENVIRONMENT === 'development') {
        echo "<div style='border:1px solid red;padding:10px;margin:10px;'>";
        echo "<h3>Error:</h3>";
        echo "<p>$errstr</p>";
        echo "<p>File: $errfile</p>";
        echo "<p>Line: $errline</p>";
        echo "</div>";
    } else {
        echo "Ha ocurrido un error. Por favor, inténtelo más tarde.";
    }
}

set_error_handler('customErrorHandler');
