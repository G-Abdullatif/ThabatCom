function sendMail() {
    console.log("Sending Email...");
    let params = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone")?.value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
    };

    emailjs.send("service_wp5ilgp", "template_uhp5yrd", params)
        .then(function(response) {
            showAlert("Email Sent!!", "success");
            console.log(response);
        }, function(error) {
            showAlert("Failed to send email. Please try again.", "error");
            console.error("EmailJS Error:", error);
        });
}

function showAlert(message, type) {
    const alertBox = document.getElementById("alert");
    alertBox.innerText = message;
    alertBox.className = "alert";

    // Change background color based on the type
    if (type === "success") {
        alertBox.style.backgroundColor = "#4caf50"; // Green for success
    } else if (type === "error") {
        alertBox.style.backgroundColor = "#f44336"; // Red for error
    }

    alertBox.style.display = "block"; // Show the alert

    // Fade out the alert after 3 seconds
    setTimeout(() => {
        alertBox.classList.add("fade-out");
        // Wait for the fade-out transition to complete, then hide the alert
        setTimeout(() => {
            alertBox.style.display = "none";
            alertBox.classList.remove("fade-out");
        }, 500); // Match this duration with the CSS transition time
    }, 3000); // Duration before starting to fade out
}
