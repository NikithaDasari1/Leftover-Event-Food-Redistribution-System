document.getElementById("business-upload").addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById("business-icon").src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById("user-upload").addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById("user-icon").src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});



document.getElementById("volunteer-upload").addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById("volunteer-icon").src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});


// Function to redirect to different pages


function redirectTo(page) {
    window.location.href = page;
}