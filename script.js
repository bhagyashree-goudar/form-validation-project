function validate() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    // Empty check
    if (name === "" || email === "" || phone === "") {
        alert("All fields are required");
        return false;
    }

    // Email check
    if (!email.includes("@")) {
        alert("Enter valid email");
        return false;
    }

    // Phone check
    if (phone.length !== 10 || isNaN(phone)) {
        alert("Enter valid 10-digit phone number");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}