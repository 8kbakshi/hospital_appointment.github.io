document.getElementById("appointment-form").addEventListener("submit", function (event) {
    event.preventDefault(); // Stop the default form submission

    const formData = new FormData(event.target);

    fetch("http://localhost/appointment_project/content.php", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: formData
    })
    .then(response => {
        console.log("Raw response:", response);
        return response.json();
    })
    .then(data => {
        console.log("Parsed response:", data); // Log full response

        if (data.message) {
            console.log("Success! Showing thank-you message.");
            document.getElementById("appointment-form").style.display = "none";
            document.getElementById("thank-you-message").style.display = "block";
        } else {
            console.error("Error from server:", data.error);
        }
    })
    .catch(error => {
        console.error("Fetch error:", error);
    });
});
