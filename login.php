<?php
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM users WHERE email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);

    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();

    if ($user && password_verify($password, $user['password'])) {
        // Successful login: show popup and redirect
        echo "<script>
                alert('Login successful! Welcome, " . htmlspecialchars($user['email']) . "');
                window.location.href = 'profiles.html'; // change this to your destination page
              </script>";
    } else {
        // Failed login: show popup
        echo "<script>
                alert('Invalid email or password.');
                window.history.back(); // Sends the user back to the login form
              </script>";
    }

    $stmt->close();
    $conn->close();
}
?>


