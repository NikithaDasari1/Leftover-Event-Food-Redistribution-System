<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include 'db.php';

header('Content-Type: text/html');
$name = $_POST['eventName'];
$date = $_POST['eventDate'];
$location = $_POST['eventLocation'];
$description = $_POST['eventDescription'];
$stmt = $conn->prepare("INSERT INTO events (name, date, location, description) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $name, $date, $location, $description);
if ($stmt->execute()) {
    echo "Event details saved.";
} else {
    echo "Database error: " . $stmt->error;
}
$stmt->close();
$conn->close();
?>



