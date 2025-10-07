<?php
// Allow cross-origin requests
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Check for POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(["error" => "Method Not Allowed"]);
    exit;
}

// Capture form data safely
$FIRSTNAME = $_POST['NAME'] ?? '';
$EMAIL = $_POST['EMAIL'] ?? '';
$PHONE = $_POST['PHONE'] ?? '';
$DOCTOR_NAME = $_POST['DOCTOR-NAME'] ?? '';
$REASON = $_POST['REASON'] ?? '';
$DATE = $_POST['DATE'] ?? '';
$TIME = $_POST['TIME'] ?? '';
$VISITED = $_POST['VISITED'] ?? 'no';

// Convert "yes"/"no" to integer
$VISITED = ($VISITED === 'yes') ? 1 : 0;

// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "appointment";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

$stmt = $conn->prepare("INSERT INTO appointment_history (name, email, phone, doctor_name, reason, date, time, visited) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssssi", $FIRSTNAME, $EMAIL, $PHONE, $DOCTOR_NAME, $REASON, $DATE, $TIME, $VISITED);

if ($stmt->execute()) {
    echo json_encode(["message" => "Registration successful"]);
} else {
    echo json_encode(["error" => "Database error: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
